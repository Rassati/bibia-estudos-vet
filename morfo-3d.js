(function (global) {
  'use strict';

  const MODEL_KEYS = [
    'm_epitelios',
    'm_coracao',
    'm_vasos_arco',
    'm_respiratorio_sup',
    'm_pulmoes_lobos',
    'm_aves_resp',
    'm_estomago_mono',
    'm_estomago_rum',
    'm_intestino_figado',
    'm_aves_digest',
    'm_rim_especies',
    'm_nefron_bexiga',
    'm_genital_fem',
    'm_genital_masc',
    'm_olho',
    'm_orelha'
  ];

  let activeInstance = null;

  function renderFallback(container, message) {
    if (!container) return;
    container.innerHTML =
      '<div style="display:grid;place-items:center;height:100%;min-height:220px;padding:24px;text-align:center;color:#e2e8f0;background:radial-gradient(circle at top,#1e293b,#0f172a);border-radius:12px;">' +
        '<div>' +
          '<div style="font-size:1.5rem;margin-bottom:8px;" aria-hidden="true">🫀</div>' +
          '<p style="margin:0 0 6px;font-weight:700;color:#f8fafc;">Visualizador 3D indisponível neste dispositivo</p>' +
          '<p style="margin:0;font-size:0.9rem;color:#cbd5e1;">' + message + '</p>' +
        '</div>' +
      '</div>';
  }

  function dispose(targetContainer) {
    if (!activeInstance) return;
    if (targetContainer && activeInstance.container && activeInstance.container !== targetContainer) return;
    const inst = activeInstance;
    activeInstance = null;
    if (inst.raf) cancelAnimationFrame(inst.raf);
    if (inst.ro) inst.ro.disconnect();
    if (inst.cleanupEvents) inst.cleanupEvents();
    if (inst.wheelBtn && inst.wheelBtn.parentNode) {
      inst.wheelBtn.parentNode.removeChild(inst.wheelBtn);
    }
    if (inst.scene) {
      inst.scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    }
    if (inst.renderer) {
      inst.renderer.dispose();
      if (inst.renderer.domElement && inst.renderer.domElement.parentNode) {
        inst.renderer.domElement.parentNode.removeChild(inst.renderer.domElement);
      }
    }
  }

  /* -------------------------------------------------------------------------- */
  /* Helpers anatômicos Three.js r128 + registro de hotspots                    */
  /* -------------------------------------------------------------------------- */

  function makeMat(THREE, opts) {
    return new THREE.MeshStandardMaterial(Object.assign({
      roughness: 0.36,
      metalness: 0.06
    }, opts));
  }

  function makeGlassMat(THREE, opts) {
    return new THREE.MeshPhysicalMaterial(Object.assign({
      transparent: true,
      opacity: 0.32,
      roughness: 0.2,
      metalness: 0.04,
      depthWrite: false,
      side: THREE.DoubleSide
    }, opts));
  }

  function makeSphere(THREE, r, mat, x, y, z, segs) {
    const s = segs || 20;
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(r, s, s), mat);
    mesh.position.set(x || 0, y || 0, z || 0);
    return mesh;
  }

  function makeCapsule(THREE, r, len, mat) {
    if (typeof THREE.CapsuleGeometry === 'function') {
      return new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 10, 18), mat);
    }
    const g = new THREE.Group();
    g.add(
      new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 18), mat),
      makeSphere(THREE, r, mat, 0, len / 2, 0, 16),
      makeSphere(THREE, r, mat, 0, -len / 2, 0, 16)
    );
    return g;
  }

  function makeLink(THREE, p1, p2, r1, r2, mat) {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    if (len < 1e-5) return new THREE.Group();
    const topR = r2 !== undefined ? r2 : r1;
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(topR, r1, len, 14), mat);
    mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return mesh;
  }

  function makeTube(THREE, pts, r, mat, tubularSegs, radialSegs, closed) {
    const curve = new THREE.CatmullRomCurve3(pts, !!closed);
    return new THREE.Mesh(
      new THREE.TubeGeometry(curve, tubularSegs || 44, r, radialSegs || 12, !!closed),
      mat
    );
  }

  function createPartRegistry(root) {
    const parts = {};
    function register(key, obj) {
      if (!parts[key]) parts[key] = [];
      parts[key].push(obj);
      if (obj.parent !== root && !obj._noRootAdd) root.add(obj);
      return obj;
    }
    function highlight(activeKey) {
      const resetAll = !activeKey || activeKey === 'todas' || activeKey === 'all';
      const targetMeshes = new Set();
      if (!resetAll && parts[activeKey]) {
        parts[activeKey].forEach((obj) => {
          obj.traverse((ch) => {
            if (ch.isMesh) targetMeshes.add(ch);
          });
        });
      }
      const visited = new Set();
      Object.values(parts).forEach((list) => {
        list.forEach((obj) => {
          obj.traverse((ch) => {
            if (!ch.isMesh || !ch.material || visited.has(ch)) return;
            visited.add(ch);
            const mats = Array.isArray(ch.material) ? ch.material : [ch.material];
            const isTarget = resetAll || targetMeshes.has(ch);
            mats.forEach((m) => {
              if (m._origOpacity === undefined) {
                m._origOpacity = m.opacity;
                m._origTransparent = m.transparent;
                m._origEmissive = m.emissiveIntensity !== undefined ? m.emissiveIntensity : 1.0;
              }
              if (resetAll) {
                m.opacity = m._origOpacity;
                m.transparent = m._origTransparent;
                if (m.emissive) m.emissiveIntensity = m._origEmissive;
              } else if (isTarget) {
                m.opacity = Math.max(0.88, m._origOpacity);
                m.transparent = m._origOpacity < 0.88 ? true : m._origTransparent;
                if (m.emissive) m.emissiveIntensity = 1.65;
              } else {
                m.transparent = true;
                m.opacity = 0.14;
                if (m.emissive) m.emissiveIntensity = 0.25;
              }
            });
          });
        });
      });
    }
    return { parts, register, highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 1. m_epitelios: Epitélios de Revestimento Comparados                       */
  /* -------------------------------------------------------------------------- */

  function buildEpitelios(THREE, root) {
    const reg = createPartRegistry(root);
    const cytoMat = makeMat(THREE, { color: 0xf472b6, emissive: 0x831843 });
    const cubeMat = makeMat(THREE, { color: 0xfb7185, emissive: 0x881337 });
    const colMat = makeMat(THREE, { color: 0xf59e0b, emissive: 0x78350f });
    const pseudoMat = makeMat(THREE, { color: 0x38bdf8, emissive: 0x0c4a6e });
    const stratMat = makeMat(THREE, { color: 0xa78bfa, emissive: 0x4c1d95 });
    const transMat = makeMat(THREE, { color: 0x34d399, emissive: 0x064e3b });
    const nucMat = makeMat(THREE, { color: 0x312e81, emissive: 0x1e1b4b });
    const ciliaMat = makeMat(THREE, { color: 0xfef08a, emissive: 0x713f12 });
    const gobletMat = makeMat(THREE, { color: 0x22d3ee, emissive: 0x164e63 });
    const basalMat = makeMat(THREE, { color: 0x64748b, emissive: 0x1e293b });

    // Lâmina basal contínua (base para os 6 blocos em grade 3x2)
    const basalGroup = new THREE.Group();
    [-0.95, 0.95].forEach((z) => {
      [-2.1, 0, 2.1].forEach((x) => {
        const plate = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.14, 1.25), basalMat);
        plate.position.set(x, -0.52, z);
        basalGroup.add(plate);
      });
    });
    reg.register('membrana_basal', basalGroup);

    // 1. Simples Pavimentoso (x=-2.1, z=-0.95)
    const pavG = new THREE.Group();
    pavG.position.set(-2.1, -0.45, -0.95);
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j += 2) {
        const cell = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.14, 0.48), cytoMat);
        cell.position.set(i * 0.5, 0.08, j * 0.27);
        const nuc = makeSphere(THREE, 0.08, nucMat, i * 0.5, 0.12, j * 0.27, 10);
        nuc.scale.set(1.5, 0.45, 1.1);
        pavG.add(cell, nuc);
      }
    }
    reg.register('pavimentoso', pavG);

    // 2. Simples Cúbico (x=0, z=-0.95)
    const cubG = new THREE.Group();
    cubG.position.set(0, -0.45, -0.95);
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j += 2) {
        const cell = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.44, 0.44), cubeMat);
        cell.position.set(i * 0.48, 0.23, j * 0.26);
        const nuc = makeSphere(THREE, 0.11, nucMat, i * 0.48, 0.23, j * 0.26, 12);
        cubG.add(cell, nuc);
      }
    }
    reg.register('cubico', cubG);

    // 3. Simples Colunar / Prismático (x=2.1, z=-0.95)
    const colG = new THREE.Group();
    colG.position.set(2.1, -0.45, -0.95);
    for (let i = -1; i <= 1; i++) {
      for (let j = -1; j <= 1; j += 2) {
        const cell = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.88, 0.42), colMat);
        cell.position.set(i * 0.46, 0.45, j * 0.25);
        const nuc = makeSphere(THREE, 0.1, nucMat, i * 0.46, 0.22, j * 0.25, 12);
        nuc.scale.set(0.85, 1.4, 0.85);
        colG.add(cell, nuc);
      }
    }
    reg.register('colunar', colG);

    // 4. Pseudoestratificado Ciliado (x=-2.1, z=0.95)
    const pseG = new THREE.Group();
    pseG.position.set(-2.1, -0.45, 0.95);
    const heights = [0.95, 0.56, 1.0, 0.62];
    const nucYs = [0.62, 0.26, 0.44, 0.3];
    for (let i = 0; i < 4; i++) {
      const x = -0.54 + i * 0.36;
      const h = heights[i];
      const isGoblet = i === 2;
      const cell = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, h, 0.72),
        isGoblet ? gobletMat : pseudoMat
      );
      cell.position.set(x, h * 0.5, 0);
      const nuc = makeSphere(THREE, 0.085, nucMat, x, nucYs[i], 0.18, 10);
      nuc.scale.set(0.8, 1.35, 0.8);
      pseG.add(cell, nuc);
      if (h > 0.85 && !isGoblet) {
        for (let c = -1; c <= 1; c++) {
          const cil = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.24, 6), ciliaMat);
          cil.position.set(x + c * 0.09, h + 0.12, 0);
          pseG.add(cil);
        }
      }
    }
    reg.register('pseudoestratificado', pseG);

    // 5. Estratificado Pavimentoso (x=0, z=0.95)
    const estG = new THREE.Group();
    estG.position.set(0, -0.45, 0.95);
    const layerSpecs = [
      { y: 0.14, h: 0.26, w: 0.34, rows: 4, mat: stratMat, flat: false },
      { y: 0.42, h: 0.24, w: 0.38, rows: 3, mat: stratMat, flat: false },
      { y: 0.64, h: 0.16, w: 0.46, rows: 3, mat: cytoMat, flat: true },
      { y: 0.78, h: 0.11, w: 0.5, rows: 3, mat: ciliaMat, flat: true } // camada queratinizada superficial
    ];
    layerSpecs.forEach((L) => {
      for (let i = 0; i < L.rows; i++) {
        const x = (i - (L.rows - 1) / 2) * (L.w + 0.04);
        const box = new THREE.Mesh(new THREE.BoxGeometry(L.w, L.h, 0.82), L.mat);
        box.position.set(x, L.y, 0);
        estG.add(box);
        if (!L.flat || L.y < 0.7) {
          const nuc = makeSphere(THREE, 0.07, nucMat, x, L.y, 0.34, 10);
          if (L.flat) nuc.scale.set(1.4, 0.45, 0.8);
          estG.add(nuc);
        }
      }
    });
    reg.register('estratificado', estG);

    // 6. Epitélio de Transição / Urotélio (x=2.1, z=0.95)
    const trG = new THREE.Group();
    trG.position.set(2.1, -0.45, 0.95);
    for (let i = -1; i <= 1; i++) {
      const bCell = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.78), transMat);
      bCell.position.set(i * 0.46, 0.15, 0);
      const midCell = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.12, 0.34, 12), transMat);
      midCell.position.set(i * 0.46, 0.46, 0);
      trG.add(bCell, midCell, makeSphere(THREE, 0.08, nucMat, i * 0.46, 0.15, 0.25, 10));
    }
    // Células superficiais em cúpula / guarda-chuva (binucleadas)
    [-0.4, 0.4].forEach((dx) => {
      const dome = makeSphere(THREE, 0.38, makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b }), dx, 0.68, 0, 16);
      dome.scale.set(1.15, 0.62, 1.0);
      const n1 = makeSphere(THREE, 0.085, nucMat, dx - 0.12, 0.72, 0.22, 10);
      const n2 = makeSphere(THREE, 0.085, nucMat, dx + 0.12, 0.72, 0.22, 10);
      trG.add(dome, n1, n2);
    });
    reg.register('transicao', trG);

    root.position.y = 0.08;
    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 2. m_coracao: Coração, Sulcos, Valvas, Trabécula e Ligamentos              */
  /* -------------------------------------------------------------------------- */

  function buildCoracao(THREE, root) {
    const reg = createPartRegistry(root);
    const rvMat = makeGlassMat(THREE, { color: 0x60a5fa, opacity: 0.45 });
    const lvMat = makeMat(THREE, { color: 0xe11d48, emissive: 0x881337, transparent: true, opacity: 0.72 });
    const raMat = makeMat(THREE, { color: 0x3b82f6, emissive: 0x1e3a8a });
    const laMat = makeMat(THREE, { color: 0xef4444, emissive: 0x7f1d1d });
    const sulcoMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const valvaMat = makeMat(THREE, { color: 0xf8fafc, emissive: 0x475569 });
    const trabMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    const ligEstMat = makeMat(THREE, { color: 0xf97316, emissive: 0x7c2d12 });
    const ligFrenMat = makeMat(THREE, { color: 0x22d3ee, emissive: 0x164e63 });
    const periMat = makeGlassMat(THREE, { color: 0x94a3b8, opacity: 0.18 });

    // Ventrículos (VE forma o ápice cônico, VD abraça em meia-lua à direita/cranial)
    const ventGroup = new THREE.Group();
    const lv = new THREE.Mesh(new THREE.ConeGeometry(0.88, 2.15, 24), lvMat);
    lv.rotation.z = Math.PI - 0.18;
    lv.position.set(0.18, -0.35, 0);
    const rv = makeSphere(THREE, 0.78, rvMat, -0.42, -0.1, 0.18, 22);
    rv.scale.set(0.9, 1.35, 0.85);
    ventGroup.add(lv, rv);
    reg.register('ventriculos', ventGroup);

    // Átrios e aurículas
    const atrioGroup = new THREE.Group();
    const ra = makeSphere(THREE, 0.56, raMat, -0.58, 0.92, 0.14, 20);
    ra.scale.set(1.1, 0.85, 0.9);
    const aurD = makeSphere(THREE, 0.3, raMat, -0.82, 1.05, 0.46, 14);
    const la = makeSphere(THREE, 0.56, laMat, 0.45, 0.95, -0.1, 20);
    la.scale.set(1.05, 0.85, 0.9);
    const aurE = makeSphere(THREE, 0.3, laMat, 0.75, 1.04, 0.38, 14);
    atrioGroup.add(ra, aurD, la, aurE);
    reg.register('atrios', atrioGroup);

    // Sulcos coronário, paraconal (face auricular/anterior) e subsinuoso (face atrial/posterior)
    const sulcosG = new THREE.Group();
    const coronario = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.045, 10, 36), sulcoMat);
    coronario.rotation.x = Math.PI / 2 - 0.12;
    coronario.position.set(-0.04, 0.52, 0.05);
    const paraconal = makeTube(THREE, [
      new THREE.Vector3(-0.22, 0.52, 0.68),
      new THREE.Vector3(-0.14, -0.08, 0.72),
      new THREE.Vector3(0.08, -0.78, 0.38)
    ], 0.042, sulcoMat, 28, 8);
    const subsinuoso = makeTube(THREE, [
      new THREE.Vector3(-0.08, 0.52, -0.64),
      new THREE.Vector3(-0.02, -0.05, -0.62),
      new THREE.Vector3(0.18, -0.72, -0.28)
    ], 0.042, sulcoMat, 28, 8);
    sulcosG.add(coronario, paraconal, subsinuoso);
    reg.register('sulcos', sulcosG);

    // Valvas AV (tricúspide e bicúspide) + semilunares
    const valvaGroup = new THREE.Group();
    // Tricúspide (direita)
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const cusp = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.22, 8), valvaMat);
      cusp.rotation.z = Math.PI;
      cusp.position.set(-0.48 + Math.cos(ang) * 0.14, 0.42, 0.14 + Math.sin(ang) * 0.14);
      const corda = makeLink(THREE,
        new THREE.Vector3(cusp.position.x, 0.31, cusp.position.z),
        new THREE.Vector3(-0.48 + Math.cos(ang) * 0.18, -0.18, 0.14 + Math.sin(ang) * 0.18),
        0.015, 0.015, valvaMat
      );
      valvaGroup.add(cusp, corda);
    }
    // Bicúspide / Mitral (esquerda)
    [-0.14, 0.14].forEach((dx) => {
      const cusp = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.24, 8), valvaMat);
      cusp.rotation.z = Math.PI;
      cusp.position.set(0.32 + dx, 0.42, 0.02);
      const corda = makeLink(THREE,
        new THREE.Vector3(0.32 + dx, 0.3, 0.02),
        new THREE.Vector3(0.32 + dx * 1.1, -0.24, 0.02),
        0.015, 0.015, valvaMat
      );
      valvaGroup.add(cusp, corda);
    });
    // Semilunares (aórtica e pulmonar no plano valvar superior)
    [[-0.08, 0.66, 0.36], [0.16, 0.68, 0.08]].forEach(([vx, vy, vz]) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.032, 8, 20), valvaMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(vx, vy, vz);
      valvaGroup.add(ring);
    });
    reg.register('valvas', valvaGroup);

    // Trabécula septomarginal (faixa moderadora no interior do VD)
    const trab = makeTube(THREE, [
      new THREE.Vector3(-0.08, -0.18, 0.08),
      new THREE.Vector3(-0.38, -0.25, 0.26),
      new THREE.Vector3(-0.68, -0.28, 0.28)
    ], 0.055, trabMat, 18, 10);
    reg.register('trabecula', trab);

    // Pericárdio translúcido + Lig. esternopericárdico (Ru/Eq/Su) vs frenopericárdico (Car)
    const ligGroup = new THREE.Group();
    const peri = makeSphere(THREE, 1.32, periMat, -0.05, 0.1, 0.02, 22);
    peri.scale.set(0.92, 1.38, 0.85);
    const ligEst = makeLink(THREE,
      new THREE.Vector3(0.28, -1.35, 0.22),
      new THREE.Vector3(0.22, -1.85, 0.62),
      0.08, 0.14, ligEstMat
    );
    const ligFren = makeLink(THREE,
      new THREE.Vector3(0.35, -1.38, -0.05),
      new THREE.Vector3(0.68, -1.85, -0.45),
      0.08, 0.14, ligFrenMat
    );
    ligGroup.add(peri, ligEst, ligFren);
    reg.register('ligamentos', ligGroup);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 3. m_vasos_arco: Arco Aórtico, Tronco Braquiocefálico Comparado & Cavas     */
  /* -------------------------------------------------------------------------- */

  function buildVasosArco(THREE, root) {
    const reg = createPartRegistry(root);
    const aortaMat = makeMat(THREE, { color: 0xef4444, emissive: 0x7f1d1d });
    const braqMat = makeMat(THREE, { color: 0xf97316, emissive: 0x7c2d12 });
    const carMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const subMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 });
    const cavaMat = makeMat(THREE, { color: 0x2563eb, emissive: 0x1e3a8a });
    const pulmMat = makeMat(THREE, { color: 0x8b5cf6, emissive: 0x4c1d95 });
    const baseMat = makeGlassMat(THREE, { color: 0x475569, opacity: 0.25 });

    // Lado Esquerdo: Cão / Suíno (2 ramos diretos do arco: Tronco Braquiocefálico + Subclávia Esq. separada)
    // Lado Direito: Bovino / Equino (1 único Tronco Braquiocefálico comum que origina tudo cranialmente)
    const setups = [
      { xOff: -1.45, twoBranches: true },
      { xOff: 1.45, twoBranches: false }
    ];

    const arcoG = new THREE.Group();
    const braqG = new THREE.Group();
    const carG = new THREE.Group();
    const subG = new THREE.Group();
    const cavaG = new THREE.Group();
    const pulmG = new THREE.Group();

    setups.forEach((cfg) => {
      const ox = cfg.xOff;
      // Base cardíaca referência
      const heartRef = makeSphere(THREE, 0.56, baseMat, ox, -0.95, 0, 16);
      heartRef.scale.set(1.0, 1.15, 0.85);
      arcoG.add(heartRef);

      // Arco aórtico (ascendente -> arco -> descendente)
      const aorta = makeTube(THREE, [
        new THREE.Vector3(ox - 0.1, -0.55, 0.12),
        new THREE.Vector3(ox - 0.05, 0.25, 0.12),
        new THREE.Vector3(ox + 0.38, 0.42, -0.05),
        new THREE.Vector3(ox + 0.65, -0.25, -0.35),
        new THREE.Vector3(ox + 0.65, -1.45, -0.45)
      ], 0.14, aortaMat, 40, 12);
      arcoG.add(aorta);

      // Tronco Braquiocefálico
      const tbTop = new THREE.Vector3(ox - 0.08, 0.92, 0.12);
      const tb = makeLink(THREE, new THREE.Vector3(ox + 0.02, 0.34, 0.1), tbTop, 0.11, 0.1, braqMat);
      braqG.add(tb);

      // Tronco bicarotídeo -> Carótidas comuns D e E
      const carD = makeLink(THREE, tbTop, new THREE.Vector3(ox - 0.25, 1.65, 0.14), 0.055, 0.05, carMat);
      const carE = makeLink(THREE, tbTop, new THREE.Vector3(ox + 0.02, 1.65, 0.14), 0.055, 0.05, carMat);
      carG.add(carD, carE);

      // Subclávia direita sai do tronco braquiocefálico
      const subD = makeTube(THREE, [
        new THREE.Vector3(ox - 0.06, 0.72, 0.12),
        new THREE.Vector3(ox - 0.48, 0.92, 0.12),
        new THREE.Vector3(ox - 0.78, 0.76, 0.08)
      ], 0.058, subMat, 18, 10);
      subG.add(subD);

      // Subclávia esquerda: sai DIRETO do arco em Cão/Suíno, ou DO TRONCO BRAQUIOCEFÁLICO em Bovino/Equino
      const subEOrigin = cfg.twoBranches
        ? new THREE.Vector3(ox + 0.28, 0.42, 0.02)
        : new THREE.Vector3(ox - 0.06, 0.78, 0.12);
      const subE = makeTube(THREE, [
        subEOrigin,
        new THREE.Vector3(ox + 0.56, 0.96, 0.05),
        new THREE.Vector3(ox + 0.85, 0.78, 0.02)
      ], 0.058, subMat, 18, 10);
      subG.add(subE);

      // Veia cava cranial e caudal
      const vcCran = makeLink(THREE, new THREE.Vector3(ox - 0.42, -0.58, -0.18), new THREE.Vector3(ox - 0.52, 0.95, -0.18), 0.095, 0.09, cavaMat);
      const vcCaud = makeLink(THREE, new THREE.Vector3(ox - 0.4, -0.78, -0.22), new THREE.Vector3(ox - 0.45, -1.55, -0.28), 0.105, 0.105, cavaMat);
      cavaG.add(vcCran, vcCaud);

      // Tronco pulmonar + bifurcação sob o arco
      const tpMid = new THREE.Vector3(ox + 0.05, -0.05, 0.36);
      const tp = makeLink(THREE, new THREE.Vector3(ox - 0.15, -0.65, 0.32), tpMid, 0.105, 0.095, pulmMat);
      const apD = makeLink(THREE, tpMid, new THREE.Vector3(ox - 0.55, -0.08, 0.18), 0.065, 0.06, pulmMat);
      const apE = makeLink(THREE, tpMid, new THREE.Vector3(ox + 0.55, -0.06, 0.18), 0.065, 0.06, pulmMat);
      pulmG.add(tp, apD, apE);
    });

    reg.register('arco_aortico', arcoG);
    reg.register('tronco_braquiocefalico', braqG);
    reg.register('carotidas', carG);
    reg.register('subclavias', subG);
    reg.register('cavas', cavaG);
    reg.register('tronco_pulmonar', pulmG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 4. m_respiratorio_sup: Laringe, Traqueia, Brônquio Traqueal Ru/Su & Carina */
  /* -------------------------------------------------------------------------- */

  function buildRespiratorioSup(THREE, root) {
    const reg = createPartRegistry(root);
    const epiMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const tirMat = makeMat(THREE, { color: 0x38bdf8, emissive: 0x0c4a6e });
    const aritMat = makeMat(THREE, { color: 0xec4899, emissive: 0x831843 });
    const cricMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    const traqMat = makeMat(THREE, { color: 0xe2e8f0, emissive: 0x334155 });
    const membMat = makeGlassMat(THREE, { color: 0xf472b6, opacity: 0.28 });
    const bronqTrMat = makeMat(THREE, { color: 0xf97316, emissive: 0x7c2d12 });
    const carinaMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });

    // Epiglote (em forma de folha rostral/superior)
    const epi = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.65, 16), epiMat);
    epi.scale.set(1.0, 1.0, 0.25);
    epi.position.set(0, 1.48, 0.34);
    epi.rotation.x = 0.42;
    reg.register('epiglote', epi);

    // Cartilagem Tireoide (escudo ventral + lâminas laterais)
    const tirG = new THREE.Group();
    const tirBase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.5, 18, 1, true, -Math.PI * 0.72, Math.PI * 1.44), tirMat);
    tirBase.position.set(0, 1.06, 0.04);
    tirBase.rotation.y = Math.PI;
    tirG.add(tirBase);
    reg.register('tireoide', tirG);

    // Cartilagens Aritenoides pares (dorsais com processos corniculados)
    const aritG = new THREE.Group();
    [-0.17, 0.17].forEach((x) => {
      const body = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.42, 12), aritMat);
      body.position.set(x, 1.18, -0.22);
      body.rotation.x = -0.35;
      aritG.add(body);
    });
    reg.register('aritenoide', aritG);

    // Cartilagem Cricoide (anel em sinete completo)
    const cricG = new THREE.Group();
    const cricRing = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.08, 12, 26), cricMat);
    cricRing.rotation.x = Math.PI / 2;
    cricRing.position.set(0, 0.68, 0);
    const cricPlate = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 0.1), cricMat);
    cricPlate.position.set(0, 0.78, -0.32);
    cricG.add(cricRing, cricPlate);
    reg.register('cricoide', cricG);

    // Traqueia com anéis hialinos em "C" + membrana mucosa translúcida
    const traqG = new THREE.Group();
    const tubeWall = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 1.78, 20, 1, true), membMat);
    tubeWall.position.set(0, -0.28, 0);
    traqG.add(tubeWall);
    for (let i = 0; i < 11; i++) {
      const y = 0.48 - i * 0.15;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.036, 8, 22, Math.PI * 1.65), traqMat);
      ring.rotation.x = Math.PI / 2;
      ring.rotation.z = -Math.PI * 0.32;
      ring.position.set(0, y, 0);
      traqG.add(ring);
    }
    reg.register('traqueia', traqG);

    // Brônquio Traqueal (emerge à direita cranialmente à bifurcação — Ru e Su!)
    const btG = new THREE.Group();
    const bt = makeTube(THREE, [
      new THREE.Vector3(-0.24, -0.62, 0),
      new THREE.Vector3(-0.78, -0.78, 0.05),
      new THREE.Vector3(-1.22, -0.98, 0.12)
    ], 0.11, bronqTrMat, 20, 12);
    btG.add(bt);
    reg.register('bronquio_traqueal', btG);

    // Carina + Brônquios Principais D e E
    const carG = new THREE.Group();
    const septum = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 12), carinaMat);
    septum.position.set(0, -1.18, 0);
    const bronqD = makeTube(THREE, [
      new THREE.Vector3(-0.08, -1.16, 0),
      new THREE.Vector3(-0.56, -1.5, 0.02),
      new THREE.Vector3(-0.98, -1.82, 0.04)
    ], 0.15, carinaMat, 20, 12);
    const bronqE = makeTube(THREE, [
      new THREE.Vector3(0.08, -1.16, 0),
      new THREE.Vector3(0.56, -1.5, 0.02),
      new THREE.Vector3(0.98, -1.82, 0.04)
    ], 0.15, carinaMat, 20, 12);
    carG.add(septum, bronqD, bronqE);
    reg.register('carina', carG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 5. m_pulmoes_lobos: Lobação Pulmonar Comparada (Car, Bov, Eq, Sui)         */
  /* -------------------------------------------------------------------------- */

  function buildPulmoesLobos(THREE, root) {
    const reg = createPartRegistry(root);
    const cranMat = makeMat(THREE, { color: 0xf472b6, emissive: 0x831843 });
    const medMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const caudMat = makeMat(THREE, { color: 0xfb7185, emissive: 0x881337 });
    const acesMat = makeMat(THREE, { color: 0x38bdf8, emissive: 0x0c4a6e });
    const fissMat = makeMat(THREE, { color: 0x0f172a, emissive: 0x020617 });
    const traqMat = makeMat(THREE, { color: 0xcbd5e1, emissive: 0x334155 });

    // 4 conjuntos pulmonares organizados em quadrantes (vista dorsal/ventral didática)
    const species = [
      { key: 'carnivoros', pos: [-1.45, 0.95, 0], splitLeftCran: true, splitRightCran: false, hasMed: true, deepFissure: true },
      { key: 'bovino',     pos: [1.45, 0.95, 0],  splitLeftCran: true, splitRightCran: true,  hasMed: true, deepFissure: true },
      { key: 'equino',     pos: [-1.45, -0.95, 0], splitLeftCran: false, splitRightCran: false, hasMed: false, deepFissure: false },
      { key: 'suino',      pos: [1.45, -0.95, 0],  splitLeftCran: true, splitRightCran: false, hasMed: true, deepFissure: true }
    ];

    species.forEach((sp) => {
      const g = new THREE.Group();
      g.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
      g.scale.setScalar(0.82);

      // Traqueia curta central
      const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.55, 12), traqMat);
      tr.position.set(0, 0.65, 0);
      g.add(tr);

      // Pulmão Esquerdo (x > 0 na vista ventral anatômica: direita do observador)
      const gap = sp.deepFissure ? 0.08 : 0.02;
      if (sp.splitLeftCran) {
        const lCrCr = makeSphere(THREE, 0.28, cranMat, 0.42, 0.36 + gap, 0, 14);
        lCrCr.scale.set(0.95, 0.9, 0.8);
        const lCrCd = makeSphere(THREE, 0.3, cranMat, 0.48, 0.04, 0, 14);
        lCrCd.scale.set(1.0, 0.82, 0.8);
        g.add(lCrCr, lCrCd);
      } else {
        const lCr = makeSphere(THREE, 0.36, cranMat, 0.44, 0.22, 0, 16);
        lCr.scale.set(0.95, 1.25, 0.8);
        g.add(lCr);
      }
      const lCd = makeSphere(THREE, 0.44, caudMat, 0.52, -0.45 - gap, 0, 16);
      lCd.scale.set(1.05, 1.18, 0.85);
      g.add(lCd);

      // Pulmão Direito (x < 0 na vista ventral anatômica)
      if (sp.splitRightCran) {
        const rCr1 = makeSphere(THREE, 0.28, cranMat, -0.42, 0.4 + gap, 0, 14);
        rCr1.scale.set(0.95, 0.85, 0.8);
        const rCr2 = makeSphere(THREE, 0.28, cranMat, -0.48, 0.12, 0, 14);
        rCr2.scale.set(1.0, 0.78, 0.8);
        g.add(rCr1, rCr2);
      } else {
        const rCr = makeSphere(THREE, 0.35, cranMat, -0.44, 0.26, 0, 16);
        rCr.scale.set(0.95, 1.12, 0.8);
        g.add(rCr);
      }
      if (sp.hasMed) {
        const rMed = makeSphere(THREE, 0.3, medMat, -0.5, -0.14, 0.04, 14);
        rMed.scale.set(1.05, 0.72, 0.85);
        g.add(rMed);
      }
      const rCd = makeSphere(THREE, 0.44, caudMat, -0.52, -0.5 - gap, 0, 16);
      rCd.scale.set(1.05, 1.15, 0.85);
      g.add(rCd);

      // Lobo Acessório (sempre no pulmão direito, face medial ventral)
      const aces = makeSphere(THREE, 0.21, acesMat, -0.22, -0.35, -0.24, 12);
      aces._noRootAdd = true;
      g.add(aces);
      reg.register('lobo_acessorio', aces);

      // Fissuras interlobares marcadas
      if (sp.deepFissure) {
        const fL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.035, 0.45), fissMat);
        fL.position.set(0.46, -0.18, 0.05);
        fL.rotation.z = -0.25;
        const fR = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.035, 0.45), fissMat);
        fR.position.set(-0.46, -0.28, 0.05);
        fR.rotation.z = 0.25;
        fL._noRootAdd = true;
        fR._noRootAdd = true;
        g.add(fL, fR);
        reg.register('fissuras', fL);
        reg.register('fissuras', fR);
      }

      reg.register(sp.key, g);
    });

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 6. m_aves_resp: Traqueia Completa, Siringe, Pulmão Costal & 9 Sacos Aéreos */
  /* -------------------------------------------------------------------------- */

  function buildAvesResp(THREE, root) {
    const reg = createPartRegistry(root);
    const bodyMat = makeGlassMat(THREE, { color: 0x94a3b8, opacity: 0.14 });
    const traqMat = makeMat(THREE, { color: 0xe2e8f0, emissive: 0x334155 });
    const sirMat = makeMat(THREE, { color: 0xf97316, emissive: 0x7c2d12 });
    const pulMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 });
    const sacMat = makeGlassMat(THREE, { color: 0x38bdf8, opacity: 0.56 });
    const clavMat = makeGlassMat(THREE, { color: 0x22d3ee, opacity: 0.68 });
    const celMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });

    // Contorno corporal translúcido da ave (sem diafragma)
    const celoma = makeSphere(THREE, 1.38, bodyMat, 0.25, -0.15, 0, 22);
    celoma.scale.set(1.38, 0.92, 0.85);
    const noDiafRing = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.025, 8, 32), celMat);
    noDiafRing.rotation.y = Math.PI / 2;
    noDiafRing.position.set(0.2, -0.15, 0);
    const celGroup = new THREE.Group();
    celGroup.add(celoma, noDiafRing);
    reg.register('sem_diafragma', celGroup);

    // Traqueia à esquerda com anéis completos (fechados)
    const traqG = new THREE.Group();
    const trCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, 1.15, 0.16),
      new THREE.Vector3(-1.25, 0.55, 0.16),
      new THREE.Vector3(-0.78, 0.22, 0.1)
    ]);
    traqG.add(new THREE.Mesh(new THREE.TubeGeometry(trCurve, 28, 0.085, 12, false), traqMat));
    for (let i = 0; i <= 9; i++) {
      const pt = trCurve.getPoint(i / 9);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.02, 6, 16), traqMat);
      ring.position.copy(pt);
      ring.rotation.y = Math.PI / 2;
      traqG.add(ring);
    }
    reg.register('traqueia_aves', traqG);

    // Siringe na bifurcação caudal da traqueia
    const sirG = new THREE.Group();
    const sirBulb = makeSphere(THREE, 0.22, sirMat, -0.72, 0.2, 0.05, 16);
    sirBulb.scale.set(1.2, 0.95, 1.15);
    sirG.add(sirBulb);
    reg.register('siringe', sirG);

    // Pulmões dorsais rígidos (não lobulados) com sulcos costais paralelos
    const pulG = new THREE.Group();
    [-0.36, 0.36].forEach((z) => {
      const lung = makeSphere(THREE, 0.42, pulMat, -0.02, 0.46, z, 18);
      lung.scale.set(1.45, 0.56, 0.68);
      pulG.add(lung);
      for (let k = -2; k <= 2; k++) {
        const ribGroove = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.06, 0.44), makeMat(THREE, { color: 0x881337 }));
        ribGroove.position.set(-0.02 + k * 0.2, 0.66, z);
        pulG.add(ribGroove);
      }
    });
    reg.register('pulmao_ave', pulG);

    // 9 Sacos Aéreos: 1 clavicular ímpar + 4 pares (cervicais, torácicos craniais, torácicos caudais, abdominais)
    const sacsG = new THREE.Group();
    const clav = makeSphere(THREE, 0.34, clavMat, -0.68, -0.04, 0, 16);
    clav.scale.set(1.0, 0.85, 1.1);
    sacsG.add(clav);

    const pairSpecs = [
      { x: -0.58, y: 0.54, z: 0.26, r: 0.16, sx: 1.1, sy: 0.7, sz: 0.7 }, // cervicais (2)
      { x: -0.22, y: -0.05, z: 0.44, r: 0.24, sx: 1.0, sy: 0.85, sz: 0.75 }, // torácicos craniais (2)
      { x: 0.28, y: -0.08, z: 0.46, r: 0.26, sx: 1.05, sy: 0.85, sz: 0.75 }, // torácicos caudais (2)
      { x: 0.92, y: -0.18, z: 0.38, r: 0.42, sx: 1.35, sy: 0.95, sz: 0.8 }  // abdominais (2)
    ];
    pairSpecs.forEach((p) => {
      [-1, 1].forEach((side) => {
        const sac = makeSphere(THREE, p.r, sacMat, p.x, p.y, side * p.z, 16);
        sac.scale.set(p.sx, p.sy, p.sz);
        sacsG.add(sac);
      });
    });
    reg.register('sacos_aereos', sacsG);

    const updater = (t) => {
      const pulse = 1 + Math.sin(t * 2.2) * 0.045;
      sacsG.scale.setScalar(pulse);
    };

    return { root, updater, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 7. m_estomago_mono: Estômago Monogástrico & Margo Plicatus                 */
  /* -------------------------------------------------------------------------- */

  function buildEstomagoMono(THREE, root) {
    const reg = createPartRegistry(root);
    const wallMat = makeGlassMat(THREE, { color: 0xfda4af, opacity: 0.38 });
    const aglandMat = makeMat(THREE, { color: 0xfef3c7, emissive: 0x78350f });
    const margoMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const fundoMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 });
    const corpoMat = makeMat(THREE, { color: 0xe11d48, emissive: 0x4c0519 });
    const piloroMat = makeMat(THREE, { color: 0xf97316, emissive: 0x7c2d12 });
    const cardiaMat = makeMat(THREE, { color: 0x38bdf8, emissive: 0x0c4a6e });

    // Estômago principal (padrão equino com margo plicatus bem definido) + mini-comparativos Suíno e Cão
    const esof = makeLink(THREE, new THREE.Vector3(-0.35, 1.55, 0), new THREE.Vector3(-0.35, 0.85, 0), 0.15, 0.16, cardiaMat);
    const cardiaRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.045, 10, 24), cardiaMat);
    cardiaRing.rotation.x = Math.PI / 2;
    cardiaRing.position.set(-0.35, 0.82, 0);
    const cardiaG = new THREE.Group();
    cardiaG.add(esof, cardiaRing);
    reg.register('cardia', cardiaG);

    // Fundo gástrico (saco cego esquerdo, mucosa aglandular no equino)
    const fundoG = new THREE.Group();
    const fundoShell = makeSphere(THREE, 0.72, wallMat, -0.78, 0.65, 0, 22);
    fundoShell.scale.set(1.05, 1.15, 0.88);
    const aglandCore = makeSphere(THREE, 0.6, aglandMat, -0.74, 0.62, 0.04, 18);
    aglandCore.scale.set(0.95, 1.05, 0.75);
    fundoG.add(fundoShell, aglandCore);
    reg.register('fundo', fundoG);

    // Margo Plicatus (crista denteada separando mucosa aglandular esbranquiçada da glandular)
    const margoG = new THREE.Group();
    const margoRing = new THREE.Mesh(new THREE.TorusGeometry(0.62, 0.065, 12, 32), margoMat);
    margoRing.position.set(-0.46, 0.25, 0.06);
    margoRing.rotation.set(0.95, 0.35, -0.45);
    margoG.add(margoRing);
    reg.register('margo_plicatus', margoG);

    // Corpo gástrico (região fúndica / glândulas gástricas propriamente ditas)
    const corpoG = new THREE.Group();
    const corpo = makeSphere(THREE, 0.82, corpoMat, -0.15, -0.25, 0, 22);
    corpo.scale.set(1.22, 0.95, 0.85);
    corpoG.add(corpo);
    reg.register('corpo', corpoG);

    // Antro pilórico + canal pilórico + esfíncter pilórico rumo ao duodeno
    const pilG = new THREE.Group();
    const pilCurve = makeTube(THREE, [
      new THREE.Vector3(0.48, -0.52, 0),
      new THREE.Vector3(0.98, -0.12, 0),
      new THREE.Vector3(1.18, 0.45, 0)
    ], 0.3, piloroMat, 24, 14);
    const pilSph = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.055, 10, 24), margoMat);
    pilSph.position.set(1.18, 0.45, 0);
    pilSph.rotation.x = Math.PI / 2 - 0.3;
    pilG.add(pilCurve, pilSph);
    reg.register('piloro', pilG);

    // Miniaturas comparativas inferiores: Suíno (pequena zona aglandular na cárdia) e Cão (100% glandular)
    const compGroup = new THREE.Group();
    // Suíno (esq inferior)
    const suiBody = makeSphere(THREE, 0.38, corpoMat, -1.35, -1.28, 0, 16);
    suiBody.scale.set(1.25, 0.88, 0.78);
    const suiAgland = makeSphere(THREE, 0.16, aglandMat, -1.48, -1.04, 0.14, 12);
    // Cão (dir inferior)
    const caoBody = makeSphere(THREE, 0.38, fundoMat, 1.35, -1.28, 0, 16);
    caoBody.scale.set(1.28, 0.85, 0.78);
    compGroup.add(suiBody, suiAgland, caoBody);
    reg.register('margo_plicatus', compGroup);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 8. m_estomago_rum: Rúmen 80%, Retículo 5%, Omaso 8%, Abomaso 7% & Goteira  */
  /* -------------------------------------------------------------------------- */

  function buildEstomagoRum(THREE, root) {
    const reg = createPartRegistry(root);
    const rumenMat = makeGlassMat(THREE, { color: 0x10b981, opacity: 0.46 });
    const pilarMat = makeMat(THREE, { color: 0x059669, emissive: 0x064e3b });
    const papilaMat = makeMat(THREE, { color: 0x84cc16, emissive: 0x365314 });
    const retMat = makeMat(THREE, { color: 0xf97316, emissive: 0x7c2d12 });
    const omaMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    const aboMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 });
    const gotMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });

    // Rúmen (80% — lado esquerdo, sacos dorsal/ventral/caudodorsal/caudoventral + pilares + papilas)
    const rumG = new THREE.Group();
    const sacoDorsal = makeSphere(THREE, 0.96, rumenMat, -0.35, 0.42, -0.1, 22);
    sacoDorsal.scale.set(1.38, 0.82, 0.95);
    const sacoVentral = makeSphere(THREE, 0.88, rumenMat, -0.22, -0.48, -0.05, 22);
    sacoVentral.scale.set(1.28, 0.78, 0.92);
    const sacoCaudD = makeSphere(THREE, 0.44, rumenMat, -1.42, 0.45, -0.08, 16);
    const sacoCaudV = makeSphere(THREE, 0.42, rumenMat, -1.35, -0.45, -0.06, 16);
    // Pilar longitudinal dividindo dorsal e ventral
    const pilar = makeTube(THREE, [
      new THREE.Vector3(0.55, 0.02, 0.25),
      new THREE.Vector3(-0.35, 0.0, 0.35),
      new THREE.Vector3(-1.2, 0.02, 0.18)
    ], 0.09, pilarMat, 22, 10);
    // Papilas ruminais internas visíveis
    for (let i = 0; i < 14; i++) {
      const px = -1.0 + (i % 7) * 0.24;
      const py = i < 7 ? -0.35 : 0.35;
      const pap = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.14, 6), papilaMat);
      pap.position.set(px, py, 0.25);
      rumG.add(pap);
    }
    rumG.add(sacoDorsal, sacoVentral, sacoCaudD, sacoCaudV, pilar);
    reg.register('rumen', rumG);

    // Retículo (5% — cranial, mucosa em favos de mel)
    const retG = new THREE.Group();
    const retBody = makeSphere(THREE, 0.54, retMat, 1.05, 0.25, 0.18, 20);
    retBody.scale.set(0.95, 1.05, 0.9);
    retG.add(retBody);
    // Cristas em favo salientes na face frontal
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const hex = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 6, 6), gotMat);
      hex.position.set(1.05 + Math.cos(ang) * 0.2, 0.25 + Math.sin(ang) * 0.22, 0.62);
      retG.add(hex);
    }
    reg.register('reticulo', retG);

    // Omaso (8% — folhoso à direita com lâminas internas)
    const omaG = new THREE.Group();
    const omaBody = makeSphere(THREE, 0.58, omaMat, 0.72, 0.38, -0.56, 20);
    omaG.add(omaBody);
    for (let l = -2; l <= 2; l++) {
      const leaf = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.025, 16), makeMat(THREE, { color: 0xe9d5ff }));
      leaf.position.set(0.72, 0.38 + l * 0.12, -0.56);
      omaG.add(leaf);
    }
    reg.register('omaso', omaG);

    // Abomaso (7% — estômago glandular verdadeiro ventral/caudal com pregas espirais)
    const aboG = new THREE.Group();
    const aboTube = makeTube(THREE, [
      new THREE.Vector3(0.76, -0.15, -0.45),
      new THREE.Vector3(0.88, -0.78, -0.1),
      new THREE.Vector3(0.25, -1.08, 0.35),
      new THREE.Vector3(-0.35, -0.95, 0.48)
    ], 0.34, aboMat, 28, 14);
    aboG.add(aboTube);
    reg.register('abomaso', aboG);

    // Goteira Esofágica (sulco reticular da cárdia ao óstio reticulomasal)
    const got = makeTube(THREE, [
      new THREE.Vector3(0.65, 1.15, 0.05),
      new THREE.Vector3(0.95, 0.55, 0.22),
      new THREE.Vector3(0.82, 0.32, -0.25)
    ], 0.085, gotMat, 24, 10);
    reg.register('goteira_esofagica', got);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 9. m_intestino_figado: Delgado, Ceco Equino, Cólon Espiral Bovino & Fígado */
  /* -------------------------------------------------------------------------- */

  function buildIntestinoFigado(THREE, root) {
    const reg = createPartRegistry(root);
    const figMat = makeMat(THREE, { color: 0x9f1239, emissive: 0x4c0519 });
    const vesicMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    const portaMat = makeMat(THREE, { color: 0x6366f1, emissive: 0x312e81 });
    const delgMat = makeMat(THREE, { color: 0xfda4af, emissive: 0x881337 });
    const cecoMat = makeMat(THREE, { color: 0xf59e0b, emissive: 0x78350f });
    const teniaMat = makeMat(THREE, { color: 0xfef08a, emissive: 0x713f12 });
    const espiralMat = makeMat(THREE, { color: 0x38bdf8, emissive: 0x0c4a6e });

    // Fígado lobado (topo) + vesícula biliar
    const figG = new THREE.Group();
    const lobos = [
      { x: -0.75, y: 1.05, z: 0, sx: 0.55, sy: 0.42, sz: 0.32 }, // LLE
      { x: -0.28, y: 1.12, z: 0.08, sx: 0.42, sy: 0.46, sz: 0.32 }, // LME
      { x: 0.16, y: 1.02, z: 0.12, sx: 0.35, sy: 0.38, sz: 0.28 },  // Quadrado
      { x: 0.62, y: 1.08, z: 0.04, sx: 0.54, sy: 0.46, sz: 0.34 },  // Direito
      { x: 0.45, y: 0.72, z: -0.28, sx: 0.36, sy: 0.32, sz: 0.26 }  // Caudado
    ];
    lobos.forEach((l) => {
      const m = makeSphere(THREE, 1.0, figMat, l.x, l.y, l.z, 16);
      m.scale.set(l.sx, l.sy, l.sz);
      figG.add(m);
    });
    const vesic = makeSphere(THREE, 0.18, vesicMat, 0.38, 0.78, 0.28, 14);
    vesic.scale.set(0.85, 1.35, 0.85);
    figG.add(vesic);
    reg.register('figado', figG);

    // Veia Porta entrando no hilo hepático (mesentérica cranial + caudal + esplênica)
    const portaG = new THREE.Group();
    const troncoPorta = makeLink(THREE, new THREE.Vector3(0.15, 0.05, -0.05), new THREE.Vector3(0.22, 0.85, -0.08), 0.085, 0.095, portaMat);
    const vMesCran = makeLink(THREE, new THREE.Vector3(-0.35, -0.55, 0.05), new THREE.Vector3(0.15, 0.05, -0.05), 0.055, 0.065, portaMat);
    const vMesCaud = makeLink(THREE, new THREE.Vector3(0.55, -0.55, -0.05), new THREE.Vector3(0.15, 0.05, -0.05), 0.05, 0.06, portaMat);
    const vEspl = makeLink(THREE, new THREE.Vector3(-0.68, 0.28, -0.15), new THREE.Vector3(0.18, 0.32, -0.06), 0.048, 0.055, portaMat);
    portaG.add(troncoPorta, vMesCran, vMesCaud, vEspl);
    reg.register('veia_porta', portaG);

    // Intestino Delgado (Duodeno em U + alças do Jejuno + Íleo)
    const delgG = new THREE.Group();
    const pts = [];
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      pts.push(new THREE.Vector3(
        -0.85 + t * 1.7,
        -0.38 + Math.sin(t * Math.PI * 6) * 0.28,
        0.48 + Math.cos(t * Math.PI * 5) * 0.16
      ));
    }
    delgG.add(makeTube(THREE, pts, 0.095, delgMat, 64, 10));
    reg.register('delgado', delgG);

    // Ceco em vírgula do Equino (base, corpo, ápice + tênias longitudinais) — à esquerda
    const cecoG = new THREE.Group();
    const cecoCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, 0.32, -0.1),
      new THREE.Vector3(-1.72, -0.25, 0.05),
      new THREE.Vector3(-1.35, -0.95, 0.25),
      new THREE.Vector3(-0.82, -1.25, 0.35)
    ]);
    cecoG.add(new THREE.Mesh(new THREE.TubeGeometry(cecoCurve, 28, 0.28, 16, false), cecoMat));
    // Tênia visível ao longo da curvatura
    const teniaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.45, 0.32, 0.18),
      new THREE.Vector3(-1.72, -0.25, 0.33),
      new THREE.Vector3(-1.35, -0.95, 0.53),
      new THREE.Vector3(-0.82, -1.25, 0.62)
    ]);
    cecoG.add(new THREE.Mesh(new THREE.TubeGeometry(teniaCurve, 24, 0.032, 8, false), teniaMat));
    reg.register('ceco_equino', cecoG);

    // Alças em Espiral do Cólon Ascendente do Bovino (giros centrípetos + flexura central + centrífugos) — à direita
    const espG = new THREE.Group();
    const espPts = [];
    for (let i = 0; i <= 72; i++) {
      const t = i / 72;
      const ang = t * Math.PI * 6.5;
      const r = 0.72 * (1 - t * 0.75);
      espPts.push(new THREE.Vector3(
        1.28 + Math.cos(ang) * r,
        -0.55 + Math.sin(ang) * r,
        0.05 + (t - 0.5) * 0.24
      ));
    }
    espG.add(makeTube(THREE, espPts, 0.09, espiralMat, 80, 10));
    reg.register('colon_espiral', espG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 10. m_aves_digest: Bico, Inglúvio, Proventrículo, Moela, 2 Cecos & Cloaca  */
  /* -------------------------------------------------------------------------- */

  function buildAvesDigest(THREE, root) {
    const reg = createPartRegistry(root);
    const bicoMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const esofMat = makeMat(THREE, { color: 0xfda4af, emissive: 0x881337 });
    const ingMat = makeMat(THREE, { color: 0xfb923c, emissive: 0x7c2d12 });
    const provMat = makeMat(THREE, { color: 0x38bdf8, emissive: 0x0c4a6e });
    const moelaMat = makeMat(THREE, { color: 0xe11d48, emissive: 0x4c0519 });
    const coilMat = makeMat(THREE, { color: 0xfef08a, emissive: 0x713f12 });
    const cecoMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    const cloCopMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    const cloUroMat = makeMat(THREE, { color: 0x22d3ee, emissive: 0x164e63 });
    const cloProMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 });

    // Bico / Ranfoteca
    const bicoG = new THREE.Group();
    const maxila = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.58, 12), bicoMat);
    maxila.rotation.z = Math.PI / 2 + 0.15;
    maxila.position.set(-1.72, 1.28, 0);
    const mandib = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.48, 12), bicoMat);
    mandib.rotation.z = Math.PI / 2 - 0.1;
    mandib.position.set(-1.66, 1.12, 0);
    bicoG.add(maxila, mandib);
    reg.register('bico', bicoG);

    // Esôfago com desvio para o lado direito + Inglúvio (papo)
    const ingG = new THREE.Group();
    const esofTube = makeTube(THREE, [
      new THREE.Vector3(-1.4, 1.18, 0),
      new THREE.Vector3(-1.05, 0.82, -0.25), // desvio direito
      new THREE.Vector3(-0.75, 0.35, -0.28),
      new THREE.Vector3(-0.35, 0.05, -0.08)
    ], 0.09, esofMat, 28, 10);
    const papo = makeSphere(THREE, 0.36, ingMat, -0.82, 0.42, -0.34, 18);
    papo.scale.set(1.05, 1.2, 0.95);
    ingG.add(esofTube, papo);
    reg.register('esofago_ingluvio', ingG);

    // Proventrículo (estômago glandular cranial)
    const prov = makeSphere(THREE, 0.28, provMat, -0.22, -0.15, 0, 16);
    prov.scale.set(1.45, 0.85, 0.85);
    prov.rotation.z = -0.35;
    reg.register('proventriculo', prov);

    // Ventrículo / Moela (estômago muscular caudal biconvexo + centro tendíneo + coilina)
    const moelaG = new THREE.Group();
    const moelaBody = makeSphere(THREE, 0.46, moelaMat, 0.36, -0.45, 0, 20);
    moelaBody.scale.set(1.15, 1.05, 0.65);
    const centroTend = makeSphere(THREE, 0.22, coilMat, 0.36, -0.45, 0.22, 14);
    centroTend.scale.set(1.0, 1.0, 0.4);
    moelaG.add(moelaBody, centroTend);
    reg.register('moela', moelaG);

    // Alça duodenal + Intestino + 2 Cecos simétricos
    const cecosG = new THREE.Group();
    const intLoop = makeTube(THREE, [
      new THREE.Vector3(0.55, -0.58, 0),
      new THREE.Vector3(0.95, -0.95, 0.15),
      new THREE.Vector3(1.15, -0.35, 0.1),
      new THREE.Vector3(1.28, -0.15, 0)
    ], 0.075, esofMat, 28, 10);
    cecosG.add(intLoop);
    [-0.24, 0.24].forEach((dz) => {
      const ceco = makeTube(THREE, [
        new THREE.Vector3(1.22, -0.18, 0),
        new THREE.Vector3(0.98, 0.18, dz),
        new THREE.Vector3(0.75, 0.48, dz * 1.1)
      ], 0.072, cecoMat, 18, 10);
      cecosG.add(ceco);
    });
    reg.register('cecos', cecosG);

    // Cloaca tricameral: Coprodeu -> Urodeu -> Proctodeu
    const cloG = new THREE.Group();
    const cop = makeSphere(THREE, 0.18, cloCopMat, 1.38, -0.18, 0, 14);
    const uro = makeSphere(THREE, 0.19, cloUroMat, 1.62, -0.22, 0, 14);
    const pro = makeSphere(THREE, 0.18, cloProMat, 1.85, -0.26, 0, 14);
    cloG.add(cop, uro, pro);
    reg.register('cloaca', cloG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 11. m_rim_especies: Cão/Gato, Suíno, Equino e Bovino                       */
  /* -------------------------------------------------------------------------- */

  function buildRimEspecies(THREE, root) {
    const reg = createPartRegistry(root);
    const cortexMat = makeGlassMat(THREE, { color: 0xb91c1c, opacity: 0.44 });
    const medulaMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 });
    const pelveMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const caliceMat = makeMat(THREE, { color: 0x38bdf8, emissive: 0x0c4a6e });
    const ureterMat = makeMat(THREE, { color: 0xfbbf24, emissive: 0x78350f });

    // 1. Cão / Gato: Feijão liso, unipiramidal, crista renal única, pelve simples (Top-Left)
    const caoG = new THREE.Group();
    caoG.position.set(-1.45, 0.95, 0);
    const caoCort = makeSphere(THREE, 0.65, cortexMat, 0, 0, 0, 20);
    caoCort.scale.set(0.75, 1.25, 0.65);
    const caoMed = makeSphere(THREE, 0.44, medulaMat, 0.06, 0, 0, 18);
    caoMed.scale.set(0.65, 1.05, 0.45);
    const caoPelve = makeSphere(THREE, 0.18, pelveMat, 0.25, 0, 0.02, 14);
    caoPelve.scale.set(1.2, 0.9, 0.7);
    const caoUret = makeLink(THREE, new THREE.Vector3(0.32, 0, 0), new THREE.Vector3(0.62, -0.52, 0), 0.055, 0.05, ureterMat);
    caoG.add(caoCort, caoMed, caoPelve, caoUret);
    reg.register('cao_gato', caoG);

    // 2. Suíno: Liso e achatado, multipiramidal COM pelve renal e cálices (Top-Right)
    const suiG = new THREE.Group();
    suiG.position.set(1.45, 0.95, 0);
    const suiCort = makeSphere(THREE, 0.72, cortexMat, 0, 0, 0, 20);
    suiCort.scale.set(0.82, 1.32, 0.42); // achatado dorsoventralmente
    suiG.add(suiCort);
    for (let i = -2; i <= 2; i++) {
      const pyr = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.34, 10), medulaMat);
      pyr.rotation.z = -Math.PI / 2;
      pyr.position.set(-0.18, i * 0.28, 0);
      const cal = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.08, 0.16, 10), caliceMat);
      cal.rotation.z = -Math.PI / 2;
      cal.position.set(0.05, i * 0.22, 0);
      suiG.add(pyr, cal);
    }
    const suiPelve = makeSphere(THREE, 0.22, pelveMat, 0.22, 0, 0, 14);
    suiPelve.scale.set(0.95, 1.25, 0.55);
    const suiUret = makeLink(THREE, new THREE.Vector3(0.32, 0, 0), new THREE.Vector3(0.65, -0.52, 0), 0.055, 0.05, ureterMat);
    suiG.add(suiPelve, suiUret);
    reg.register('suino', suiG);

    // 3. Equino: Formato de coração, unipiramidal com 2 grandes recessos terminais (Bottom-Left)
    const eqG = new THREE.Group();
    eqG.position.set(-1.45, -0.95, 0);
    // Dois lobos arredondados formando o coração
    const eqTop = makeSphere(THREE, 0.52, cortexMat, -0.18, 0.22, 0, 18);
    const eqBot = makeSphere(THREE, 0.48, cortexMat, 0.22, -0.18, 0, 18);
    const eqTip = new THREE.Mesh(new THREE.ConeGeometry(0.54, 0.78, 18), cortexMat);
    eqTip.rotation.z = 2.35;
    eqTip.position.set(-0.22, -0.22, 0);
    const eqPelve = makeSphere(THREE, 0.2, pelveMat, 0.18, 0.06, 0.05, 14);
    const rec1 = makeLink(THREE, new THREE.Vector3(0.18, 0.06, 0.05), new THREE.Vector3(-0.12, 0.46, 0.05), 0.065, 0.04, pelveMat);
    const rec2 = makeLink(THREE, new THREE.Vector3(0.18, 0.06, 0.05), new THREE.Vector3(-0.18, -0.38, 0.05), 0.065, 0.04, pelveMat);
    const eqUret = makeLink(THREE, new THREE.Vector3(0.28, 0.06, 0.05), new THREE.Vector3(0.62, -0.48, 0.05), 0.055, 0.05, ureterMat);
    eqG.add(eqTop, eqBot, eqTip, eqPelve, rec1, rec2, eqUret);
    reg.register('equino', eqG);

    // 4. Bovino: Superfície lobulada (cacho de uva), multipiramidal SEM pelve (Bottom-Right)
    const bovG = new THREE.Group();
    bovG.position.set(1.45, -0.95, 0);
    const lobeCoords = [
      [-0.25, 0.55, 0.08], [0.12, 0.58, -0.06], [-0.42, 0.25, -0.05], [-0.05, 0.26, 0.16],
      [0.32, 0.24, 0.04], [-0.42, -0.12, 0.08], [-0.04, -0.1, -0.14], [0.3, -0.14, 0.08],
      [-0.24, -0.48, -0.04], [0.14, -0.5, 0.06]
    ];
    lobeCoords.forEach(([lx, ly, lz]) => {
      bovG.add(makeSphere(THREE, 0.22, cortexMat, lx, ly, lz, 12));
      const cal = makeLink(THREE, new THREE.Vector3(lx, ly, lz), new THREE.Vector3(0.45, -0.05, 0), 0.04, 0.035, caliceMat);
      bovG.add(cal);
    });
    // Ramos do ureter convergem direto sem pelve renal dilatada
    const bovUret = makeLink(THREE, new THREE.Vector3(0.42, -0.05, 0), new THREE.Vector3(0.74, -0.55, 0), 0.06, 0.055, ureterMat);
    bovG.add(bovUret);
    reg.register('bovino', bovG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 12. m_nefron_bexiga: Corpúsculo, Podócitos, Túbulos, AJG, Ureter & Bexiga  */
  /* -------------------------------------------------------------------------- */

  function buildNefronBexiga(THREE, root) {
    const reg = createPartRegistry(root);
    const bowmanMat = makeGlassMat(THREE, { color: 0x38bdf8, opacity: 0.36 });
    const glomMat = makeMat(THREE, { color: 0xef4444, emissive: 0x7f1d1d });
    const podoMat = makeMat(THREE, { color: 0xfef08a, emissive: 0x713f12 });
    const tcpMat = makeMat(THREE, { color: 0xf97316, emissive: 0x7c2d12 });
    const henleMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const tcdMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    const ajgMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    const bexMat = makeGlassMat(THREE, { color: 0xfb7185, opacity: 0.42 });
    const trigMat = makeMat(THREE, { color: 0x22d3ee, emissive: 0x164e63 });

    // 1. Corpúsculo Renal + Glomérulo + Podócitos (esquerda superior)
    const corpG = new THREE.Group();
    const bowman = makeSphere(THREE, 0.56, bowmanMat, -1.35, 0.72, 0, 20);
    const glom = makeTube(THREE, [
      new THREE.Vector3(-1.55, 0.75, 0.05),
      new THREE.Vector3(-1.35, 0.92, 0.2),
      new THREE.Vector3(-1.18, 0.65, -0.15),
      new THREE.Vector3(-1.42, 0.55, 0.18),
      new THREE.Vector3(-1.25, 0.82, -0.1)
    ], 0.075, glomMat, 36, 10, true);
    // Podócitos abraçando capilares
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      corpG.add(makeSphere(THREE, 0.08, podoMat, -1.35 + Math.cos(ang) * 0.28, 0.72 + Math.sin(ang) * 0.24, 0.16, 10));
    }
    const artAf = makeLink(THREE, new THREE.Vector3(-2.15, 1.05, 0), new THREE.Vector3(-1.62, 0.82, 0), 0.075, 0.075, glomMat);
    const artEf = makeLink(THREE, new THREE.Vector3(-1.62, 0.62, 0), new THREE.Vector3(-2.1, 0.42, 0), 0.045, 0.045, glomMat);
    corpG.add(bowman, glom, artAf, artEf);
    reg.register('corpusculo', corpG);

    // 2. TCP -> Alça de Henle -> TCD -> Ducto Coletor
    const tubG = new THREE.Group();
    const tcp = makeTube(THREE, [
      new THREE.Vector3(-0.82, 0.72, 0),
      new THREE.Vector3(-0.48, 0.95, 0.16),
      new THREE.Vector3(-0.28, 0.58, -0.14),
      new THREE.Vector3(-0.52, 0.25, 0.12)
    ], 0.08, tcpMat, 28, 10);
    const henle = makeTube(THREE, [
      new THREE.Vector3(-0.52, 0.25, 0.12),
      new THREE.Vector3(-0.58, -1.15, 0.1),
      new THREE.Vector3(-0.42, -1.28, 0),
      new THREE.Vector3(-0.28, -1.12, -0.05),
      new THREE.Vector3(-0.25, 0.45, -0.05)
    ], 0.045, henleMat, 36, 10);
    const tcd = makeTube(THREE, [
      new THREE.Vector3(-0.25, 0.45, -0.05),
      new THREE.Vector3(-0.95, 0.88, -0.18), // passa próximo ao polo vascular (mácula densa)
      new THREE.Vector3(0.05, 0.78, -0.12),
      new THREE.Vector3(0.28, 0.75, -0.1)
    ], 0.068, tcdMat, 28, 10);
    const coletor = makeLink(THREE, new THREE.Vector3(0.28, 0.92, -0.1), new THREE.Vector3(0.28, -1.25, -0.1), 0.085, 0.1, tcdMat);
    tubG.add(tcp, henle, tcd, coletor);
    reg.register('tubulos', tubG);

    // 3. Aparelho Justaglomerular (Mácula Densa + Células Justaglomerulares)
    const ajgG = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      ajgG.add(makeSphere(THREE, 0.065, ajgMat, -1.68 + i * 0.08, 0.86, 0.08, 10));
    }
    reg.register('ajg', ajgG);

    // 4. Ureter com entrada oblíqua intramural na bexiga (direita)
    const urG = new THREE.Group();
    [-1, 1].forEach((side) => {
      const ur = makeTube(THREE, [
        new THREE.Vector3(1.25 + side * 0.48, 1.15, -0.15),
        new THREE.Vector3(1.25 + side * 0.42, 0.25, -0.24),
        new THREE.Vector3(1.25 + side * 0.26, -0.18, -0.12), // entrada oblíqua intramural
        new THREE.Vector3(1.25 + side * 0.18, -0.35, 0.05)
      ], 0.048, henleMat, 26, 10);
      urG.add(ur);
    });
    reg.register('ureter_intramural', urG);

    // 5. Bexiga Urinária (m. detrusor, ápice, corpo, colo, trígono vesical)
    const bexG = new THREE.Group();
    const bexBody = makeSphere(THREE, 0.68, bexMat, 1.25, -0.38, 0, 22);
    bexBody.scale.set(0.95, 1.22, 0.88);
    // Trígono vesical interno (entre os 2 óstios ureterais e óstio uretral interno)
    const triGeo = new THREE.BufferGeometry();
    const verts = new Float32Array([
      1.07, -0.35, 0.08,
      1.43, -0.35, 0.08,
      1.25, -0.92, 0.08
    ]);
    triGeo.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    triGeo.computeVertexNormals();
    const trigono = new THREE.Mesh(triGeo, makeMat(THREE, { color: 0x22d3ee, emissive: 0x164e63, side: THREE.DoubleSide }));
    const uretra = makeLink(THREE, new THREE.Vector3(1.25, -1.02, 0), new THREE.Vector3(1.25, -1.55, 0), 0.075, 0.07, trigMat);
    bexG.add(bexBody, trigono, uretra);
    reg.register('bexiga', bexG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 13. m_genital_fem: Ovário (Fossa vs Folículos/CL), Tuba, Útero, Carúnculas */
  /* -------------------------------------------------------------------------- */

  function buildGenitalFem(THREE, root) {
    const reg = createPartRegistry(root);
    const ovMat = makeMat(THREE, { color: 0xfda4af, emissive: 0x881337 });
    const folMat = makeGlassMat(THREE, { color: 0x38bdf8, opacity: 0.72 });
    const clMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const tubaMat = makeMat(THREE, { color: 0xf472b6, emissive: 0x831843 });
    const uteroMat = makeMat(THREE, { color: 0xe11d48, emissive: 0x4c0519, transparent: true, opacity: 0.78 });
    const carMat = makeMat(THREE, { color: 0xfb923c, emissive: 0x7c2d12 });
    const cervMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    const ligMat = makeGlassMat(THREE, { color: 0xfde047, opacity: 0.24 });

    // Ovário Esquerdo (modelo Égua: forma de rim/feijão com fossa ovariana côncava)
    const ovEguaG = new THREE.Group();
    const bean = makeSphere(THREE, 0.34, ovMat, -1.52, 0.78, 0.1, 18);
    bean.scale.set(1.32, 0.85, 0.82);
    const fossa = makeSphere(THREE, 0.16, makeMat(THREE, { color: 0x4c0519 }), -1.52, 0.56, 0.14, 14);
    fossa.scale.set(1.3, 0.5, 0.8);
    ovEguaG.add(bean, fossa);
    reg.register('ovario_egua', ovEguaG);

    // Ovário Direito (modelo Vaca/Porca: ovoide com folículos translúcidos e Corpo Lúteo amarelo)
    const ovVacaG = new THREE.Group();
    const ovOval = makeSphere(THREE, 0.32, ovMat, 1.52, 0.78, 0.1, 18);
    ovOval.scale.set(1.22, 0.88, 0.82);
    const fol1 = makeSphere(THREE, 0.13, folMat, 1.44, 0.96, 0.24, 12);
    const fol2 = makeSphere(THREE, 0.09, folMat, 1.66, 0.9, 0.22, 12);
    const cl = makeSphere(THREE, 0.17, clMat, 1.68, 0.68, 0.24, 14);
    ovVacaG.add(ovOval, fol1, fol2, cl);
    reg.register('ovario_vaca', ovVacaG);

    // Tubas Uterinas bilaterais: Infundíbulo com fímbrias -> Ampola -> Istmo
    const tubaG = new THREE.Group();
    [-1, 1].forEach((side) => {
      const tube = makeTube(THREE, [
        new THREE.Vector3(side * 1.48, 0.52, 0.14),
        new THREE.Vector3(side * 1.65, 0.36, -0.06),
        new THREE.Vector3(side * 1.28, 0.22, 0.06),
        new THREE.Vector3(side * 0.98, 0.35, 0.1)
      ], 0.055, tubaMat, 24, 10);
      const infund = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.22, 10, 1, true), tubaMat);
      infund.position.set(side * 1.48, 0.54, 0.14);
      tubaG.add(tube, infund);
    });
    reg.register('tuba', tubaG);

    // Útero Bicorno (Cornos em espiral + Corpo + Carúnculas endometriais)
    const uteroG = new THREE.Group();
    [-1, 1].forEach((side) => {
      const corno = makeTube(THREE, [
        new THREE.Vector3(side * 0.98, 0.35, 0.1),
        new THREE.Vector3(side * 0.78, 0.65, 0.12),
        new THREE.Vector3(side * 0.42, 0.38, 0.08),
        new THREE.Vector3(side * 0.18, -0.08, 0.02)
      ], 0.17, uteroMat, 28, 12);
      uteroG.add(corno);
    });
    const corpo = makeLink(THREE, new THREE.Vector3(0, -0.02, 0), new THREE.Vector3(0, -0.52, 0), 0.24, 0.26, uteroMat);
    uteroG.add(corpo);

    // Carúnculas uterinas (botões internos do endométrio em ruminantes)
    const carG = new THREE.Group();
    [[-0.68, 0.54, 0.18], [-0.45, 0.38, 0.16], [0.68, 0.54, 0.18], [0.45, 0.38, 0.16]].forEach(([cx, cy, cz]) => {
      const c = makeSphere(THREE, 0.075, carMat, cx, cy, cz, 10);
      c._noRootAdd = true;
      uteroG.add(c);
      carG.add(c);
    });
    reg.register('utero', uteroG);
    reg.register('carunculas', carG);

    // Cérvix (anéis cervicais) + Vagina
    const cervG = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.055, 10, 22), cervMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, -0.62 - i * 0.13, 0);
      cervG.add(ring);
    }
    const vag = makeLink(THREE, new THREE.Vector3(0, -1.08, 0), new THREE.Vector3(0, -1.62, 0), 0.2, 0.22, ovMat);
    cervG.add(vag);
    reg.register('cervix', cervG);

    // Ligamento Largo (mesovário, mesossalpinge, mesométrio)
    const ligG = new THREE.Group();
    [-1, 1].forEach((side) => {
      const sheet = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.95, 0.03), ligMat);
      sheet.position.set(side * 0.78, 0.02, -0.14);
      sheet.rotation.y = side * 0.18;
      ligG.add(sheet);
    });
    reg.register('lig_largo', ligG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 14. m_genital_masc: Testículo, Epidídimo, Funículo, Pênis & Glândulas      */
  /* -------------------------------------------------------------------------- */

  function buildGenitalMasc(THREE, root) {
    const reg = createPartRegistry(root);
    const albMat = makeGlassMat(THREE, { color: 0xf8fafc, opacity: 0.36 });
    const parMat = makeMat(THREE, { color: 0xfda4af, emissive: 0x881337 });
    const septMat = makeMat(THREE, { color: 0xfef08a, emissive: 0x713f12 });
    const epiMat = makeMat(THREE, { color: 0xf97316, emissive: 0x7c2d12 });
    const plexMat = makeMat(THREE, { color: 0x3b82f6, emissive: 0x1e3a8a });
    const artMat = makeMat(THREE, { color: 0xef4444, emissive: 0x7f1d1d });
    const penFibMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    const penCavMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 });
    const glandMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });

    // 1. Testículo + Septos + Mediastino (esquerda)
    const testG = new THREE.Group();
    const testBody = makeSphere(THREE, 0.56, albMat, -1.25, -0.42, 0, 20);
    testBody.scale.set(0.75, 1.32, 0.75);
    const parCore = makeSphere(THREE, 0.45, parMat, -1.25, -0.42, 0, 18);
    parCore.scale.set(0.68, 1.18, 0.68);
    const mediastino = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.05, 10), septMat);
    mediastino.position.set(-1.25, -0.42, 0.05);
    testG.add(testBody, parCore, mediastino);
    for (let i = -2; i <= 2; i++) {
      const sep = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.02, 0.35), septMat);
      sep.position.set(-1.25, -0.42 + i * 0.22, 0.05);
      testG.add(sep);
    }
    reg.register('testiculo', testG);

    // 2. Epidídimo (Cabeça superior, Corpo lateral, Cauda inferior)
    const epiG = new THREE.Group();
    const cab = makeSphere(THREE, 0.2, epiMat, -1.05, 0.32, 0.22, 14);
    cab.scale.set(1.25, 0.85, 0.85);
    const corpoEp = makeTube(THREE, [
      new THREE.Vector3(-0.92, 0.28, 0.2),
      new THREE.Vector3(-0.82, -0.38, 0.2),
      new THREE.Vector3(-0.98, -1.05, 0.16)
    ], 0.085, epiMat, 20, 10);
    const cauda = makeSphere(THREE, 0.21, epiMat, -1.1, -1.12, 0.16, 14);
    epiG.add(cab, corpoEp, cauda);
    reg.register('epididimo', epiG);

    // 3. Funículo Espermático + Plexo Pampiniforme + Ducto Deferente
    const funG = new THREE.Group();
    const artTest = makeLink(THREE, new THREE.Vector3(-1.22, 0.35, 0), new THREE.Vector3(-1.22, 1.48, 0), 0.045, 0.045, artMat);
    const plexPts = [];
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const ang = t * Math.PI * 10;
      plexPts.push(new THREE.Vector3(
        -1.22 + Math.cos(ang) * 0.12,
        0.38 + t * 1.08,
        Math.sin(ang) * 0.12
      ));
    }
    const plexo = makeTube(THREE, plexPts, 0.032, plexMat, 48, 8);
    const dd = makeTube(THREE, [
      new THREE.Vector3(-1.1, -1.05, 0.16),
      new THREE.Vector3(-0.95, 0.45, -0.1),
      new THREE.Vector3(-0.95, 1.38, -0.1),
      new THREE.Vector3(0.45, 1.25, -0.1)
    ], 0.042, septMat, 32, 8);
    funG.add(artTest, plexo, dd);
    reg.register('funiculo', funG);

    // 4. Glândulas Acessórias (Ampola, Vesicular, Próstata, Bulbouretral)
    const glG = new THREE.Group();
    const ampola = makeSphere(THREE, 0.11, glandMat, 0.45, 1.22, -0.05, 12);
    ampola.scale.set(1.5, 0.85, 0.85);
    const vesicD = makeSphere(THREE, 0.22, glandMat, 0.58, 1.35, 0.24, 14);
    const vesicE = makeSphere(THREE, 0.22, glandMat, 0.58, 1.35, -0.28, 14);
    const prost = makeSphere(THREE, 0.25, artMat, 0.82, 1.05, 0, 14);
    const bulbo = makeSphere(THREE, 0.13, glandMat, 1.05, 0.72, 0.15, 12);
    glG.add(ampola, vesicD, vesicE, prost, bulbo);
    reg.register('glandulas_acessorias', glG);

    // 5. Pênis Comparado: Fibroelástico (flexura sigmoide) vs Musculocavernoso
    const penG = new THREE.Group();
    // Fibroelástico (Touro/Suíno) com flexura sigmoide em S
    const fib = makeTube(THREE, [
      new THREE.Vector3(0.85, 0.88, 0.18),
      new THREE.Vector3(0.62, 0.28, 0.18),
      new THREE.Vector3(1.18, 0.05, 0.18),
      new THREE.Vector3(0.55, -0.35, 0.18),
      new THREE.Vector3(0.95, -0.95, 0.18),
      new THREE.Vector3(1.12, -1.38, 0.18)
    ], 0.082, penFibMat, 36, 12);
    // Musculocavernoso (Garanhão/Cão) robusto ao lado
    const cav = makeLink(THREE, new THREE.Vector3(1.48, 0.65, -0.25), new THREE.Vector3(1.58, -1.25, -0.25), 0.16, 0.14, penCavMat);
    const glande = makeSphere(THREE, 0.2, penCavMat, 1.58, -1.32, -0.25, 14);
    penG.add(fib, cav, glande);
    reg.register('penis_comparado', penG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 15. m_olho: 3 Túnicas, Tapete Lúcido, Cristalino, Câmaras, 3ª Pálp & Mm.   */
  /* -------------------------------------------------------------------------- */

  function buildOlho(THREE, root) {
    const reg = createPartRegistry(root);
    const scleraMat = makeGlassMat(THREE, { color: 0xf8fafc, opacity: 0.34 });
    const corneaMat = makeGlassMat(THREE, { color: 0x38bdf8, opacity: 0.45 });
    const coroidMat = makeMat(THREE, { color: 0x7f1d1d, emissive: 0x450a0a });
    const tapeteMat = makeMat(THREE, { color: 0x10b981, emissive: 0x047857, metalness: 0.45, roughness: 0.18 });
    const irisMat = makeMat(THREE, { color: 0xf59e0b, emissive: 0x78350f });
    const retMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const lensMat = makeGlassMat(THREE, { color: 0xbae6fd, opacity: 0.72 });
    const palp3Mat = makeMat(THREE, { color: 0xf472b6, emissive: 0x831843 });
    const muscMat = makeMat(THREE, { color: 0xe11d48, emissive: 0x4c0519 });

    // 1. Túnica Fibrosa: Esclera + Córnea anterior
    const fibG = new THREE.Group();
    const sclera = makeSphere(THREE, 1.05, scleraMat, 0, 0, 0, 24);
    const cornea = makeSphere(THREE, 0.56, corneaMat, 0.78, 0, 0, 20);
    cornea.scale.set(0.65, 1.0, 1.0);
    fibG.add(sclera, cornea);
    reg.register('tunica_fibrosa', fibG);

    // 2. Túnica Vasculosa (Úvea): Coroide + Tapete Lúcido iridescente dorsal + Corpo Ciliar + Íris
    const uveaG = new THREE.Group();
    const coroide = new THREE.Mesh(
      new THREE.SphereGeometry(0.96, 22, 22, Math.PI * 0.4, Math.PI * 1.2, 0.25, Math.PI - 0.5),
      coroidMat
    );
    coroide.material.side = THREE.DoubleSide;
    const tapete = new THREE.Mesh(
      new THREE.SphereGeometry(0.93, 18, 14, Math.PI * 0.65, Math.PI * 0.7, 0.35, Math.PI * 0.42),
      tapeteMat
    );
    tapete.material.side = THREE.DoubleSide;
    const iris = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.12, 10, 28), irisMat);
    iris.rotation.y = Math.PI / 2;
    iris.position.set(0.66, 0, 0);
    const ciliar = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.08, 10, 26), coroidMat);
    ciliar.rotation.y = Math.PI / 2;
    ciliar.position.set(0.56, 0, 0);
    uveaG.add(coroide, tapete, iris, ciliar);
    reg.register('uvea', uveaG);

    // 3. Túnica Interna (Retina + Disco/Nervo Óptico)
    const retG = new THREE.Group();
    const retina = new THREE.Mesh(
      new THREE.SphereGeometry(0.86, 20, 20, Math.PI * 0.55, Math.PI * 0.9, 0.35, Math.PI - 0.7),
      retMat
    );
    retina.material.side = THREE.DoubleSide;
    const nervo = makeLink(THREE, new THREE.Vector3(-0.85, -0.08, 0), new THREE.Vector3(-1.85, -0.15, 0), 0.16, 0.14, retMat);
    retG.add(retina, nervo);
    reg.register('retina', retG);

    // 4. Cristalino biconvexo + Câmaras (anterior, posterior e vítrea)
    const lensG = new THREE.Group();
    const lens = makeSphere(THREE, 0.32, lensMat, 0.42, 0, 0, 18);
    lens.scale.set(0.55, 1.05, 1.05);
    const vitreo = makeSphere(THREE, 0.72, makeGlassMat(THREE, { color: 0x7dd3fc, opacity: 0.2 }), -0.16, 0, 0, 18);
    lensG.add(lens, vitreo);
    reg.register('cristalino_camaras', lensG);

    // 5. Terceira Pálpebra (membrana nictitante com cartilagem em T no canto medial)
    const p3G = new THREE.Group();
    const nict = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.55, 12), palp3Mat);
    nict.rotation.z = -0.55;
    nict.scale.set(0.35, 1.0, 0.85);
    nict.position.set(0.88, -0.25, 0.52);
    p3G.add(nict);
    reg.register('terceira_palpebra', p3G);

    // 6. Músculos Extrínsecos: 4 Retos + 2 Oblíquos + Retrator do Bulbo
    const muscG = new THREE.Group();
    // 4 retos (dorsal, ventral, medial, lateral)
    [[0, 0.92, 0], [0, -0.92, 0], [0, 0, 0.92], [0, 0, -0.92]].forEach(([my, mz, mx]) => {
      const m = makeLink(THREE, new THREE.Vector3(0.18, mz, mx), new THREE.Vector3(-1.7, mz * 0.32, mx * 0.32), 0.08, 0.06, muscMat);
      muscG.add(m);
    });
    // Retrator do bulbo envolvendo o nervo óptico
    const retrator = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.22, 0.85, 16, 1, true), makeGlassMat(THREE, { color: 0xf43f5e, opacity: 0.55 }));
    retrator.rotation.z = Math.PI / 2;
    retrator.position.set(-1.25, -0.06, 0);
    muscG.add(retrator);
    reg.register('musculos', muscG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* 16. m_orelha: Orelha Externa, Média (Ossículos + Gutural) & Interna        */
  /* -------------------------------------------------------------------------- */

  function buildOrelha(THREE, root) {
    const reg = createPartRegistry(root);
    const extMat = makeMat(THREE, { color: 0xfda4af, emissive: 0x881337 });
    const timpMat = makeGlassMat(THREE, { color: 0xfef08a, opacity: 0.68 });
    const ossMat = makeMat(THREE, { color: 0xf8fafc, emissive: 0x475569 });
    const gutMat = makeGlassMat(THREE, { color: 0x38bdf8, opacity: 0.45 });
    const tubaMat = makeMat(THREE, { color: 0x22d3ee, emissive: 0x164e63 });
    const cocMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    const semiMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });

    // 1. Orelha Externa: Pavilhão (pinna), Meato acústico em L e Tímpano
    const extG = new THREE.Group();
    const pinna = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.35, 16, 1, true), extMat);
    pinna.position.set(-1.55, 0.65, 0);
    pinna.rotation.z = 0.25;
    pinna.scale.set(0.7, 1.0, 1.15);
    const meato = makeTube(THREE, [
      new THREE.Vector3(-1.48, 0.15, 0),
      new THREE.Vector3(-1.32, -0.22, 0),
      new THREE.Vector3(-0.62, -0.25, 0)
    ], 0.16, extMat, 22, 12);
    const timpano = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.035, 20), timpMat);
    timpano.rotation.z = Math.PI / 2 - 0.35;
    timpano.position.set(-0.56, -0.24, 0);
    extG.add(pinna, meato, timpano);
    reg.register('orelha_externa', extG);

    // 2. Orelha Média: Ossículos (Martelo, Bigorna, Estribo) + Bula Timpânica translúcida
    const ossG = new THREE.Group();
    const bula = makeSphere(THREE, 0.48, makeGlassMat(THREE, { color: 0x94a3b8, opacity: 0.2 }), -0.18, -0.32, 0, 18);
    const martelo = makeLink(THREE, new THREE.Vector3(-0.52, -0.24, 0), new THREE.Vector3(-0.34, 0.04, 0), 0.04, 0.06, ossMat);
    const bigorna = makeLink(THREE, new THREE.Vector3(-0.34, 0.04, 0), new THREE.Vector3(-0.08, -0.05, 0), 0.055, 0.045, ossMat);
    const estribo = makeLink(THREE, new THREE.Vector3(-0.08, -0.05, 0), new THREE.Vector3(0.22, -0.1, 0), 0.035, 0.07, ossMat);
    ossG.add(bula, martelo, bigorna, estribo);
    reg.register('ossiculos', ossG);

    // 3. Tuba Auditiva + Bolsas Guturais (divertículos exclusivos dos equinos)
    const gutG = new THREE.Group();
    const tuba = makeTube(THREE, [
      new THREE.Vector3(-0.22, -0.45, 0),
      new THREE.Vector3(-0.45, -1.05, 0.15),
      new THREE.Vector3(-0.68, -1.45, 0.22)
    ], 0.065, tubaMat, 18, 10);
    const bolsaMed = makeSphere(THREE, 0.38, gutMat, -0.35, -1.02, -0.16, 16);
    bolsaMed.scale.set(1.25, 0.95, 0.85);
    const bolsaLat = makeSphere(THREE, 0.28, gutMat, -0.68, -0.95, 0.16, 14);
    gutG.add(tuba, bolsaMed, bolsaLat);
    reg.register('tuba_gutural', gutG);

    // 4. Orelha Interna: Cóclea em espiral (labirinto coclear / audição)
    const cocG = new THREE.Group();
    const cocPts = [];
    for (let i = 0; i <= 75; i++) {
      const t = i / 75;
      const ang = t * Math.PI * 5.2;
      const r = 0.42 * (1 - t * 0.72);
      cocPts.push(new THREE.Vector3(
        0.95 + Math.cos(ang) * r,
        -0.25 + t * 0.48,
        Math.sin(ang) * r
      ));
    }
    cocG.add(makeTube(THREE, cocPts, 0.065, cocMat, 75, 10));
    reg.register('coclea', cocG);

    // 5. Vestíbulo + 3 Canais Semicirculares ortogonais (equilíbrio)
    const semiG = new THREE.Group();
    const vestib = makeSphere(THREE, 0.24, semiMat, 0.48, -0.05, 0, 14);
    const c1 = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 10, 24, Math.PI * 1.45), semiMat);
    c1.position.set(0.45, 0.26, 0);
    const c2 = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.045, 10, 24, Math.PI * 1.45), semiMat);
    c2.rotation.y = Math.PI / 2;
    c2.position.set(0.48, 0.22, 0.18);
    const c3 = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.045, 10, 24, Math.PI * 1.45), semiMat);
    c3.rotation.x = Math.PI / 2;
    c3.position.set(0.54, -0.04, 0.18);
    semiG.add(vestib, c1, c2, c3);
    reg.register('canais_semicirculares', semiG);

    return { root, partHighlighter: reg.highlight };
  }

  /* -------------------------------------------------------------------------- */
  /* Mapa dos 16 modelos + Ciclo de vida mount() / dispose()                    */
  /* -------------------------------------------------------------------------- */

  const MODEL_BUILDERS = {
    m_epitelios: buildEpitelios,
    m_coracao: buildCoracao,
    m_vasos_arco: buildVasosArco,
    m_respiratorio_sup: buildRespiratorioSup,
    m_pulmoes_lobos: buildPulmoesLobos,
    m_aves_resp: buildAvesResp,
    m_estomago_mono: buildEstomagoMono,
    m_estomago_rum: buildEstomagoRum,
    m_intestino_figado: buildIntestinoFigado,
    m_aves_digest: buildAvesDigest,
    m_rim_especies: buildRimEspecies,
    m_nefron_bexiga: buildNefronBexiga,
    m_genital_fem: buildGenitalFem,
    m_genital_masc: buildGenitalMasc,
    m_olho: buildOlho,
    m_orelha: buildOrelha
  };

  function buildSceneContent(THREE, key) {
    const root = new THREE.Group();
    const builder = MODEL_BUILDERS[key];
    if (!builder) return { root };
    return builder(THREE, root) || { root };
  }

  function mount(container, modelKey, opts) {
    dispose();
    if (!container) return null;
    const options = opts || {};

    if (!global.THREE) {
      renderFallback(container, 'Three.js não carregou offline — use os botões e cartões comparativos ao lado.');
      return null;
    }
    const THREE = global.THREE;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
      if (!renderer || (typeof renderer.getContext === 'function' && !renderer.getContext())) {
        throw new Error('Sem contexto WebGL');
      }
    } catch (err) {
      renderFallback(container, 'Seu navegador está sem aceleração WebGL ativa no momento.');
      return null;
    }

    container.innerHTML = '';
    if (global.getComputedStyle && global.getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }

    let lastW = Math.max(container.clientWidth || 0, 320);
    let lastH = Math.max(container.clientHeight || 0, 260);
    renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
    renderer.setSize(lastW, lastH, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.touchAction = 'none';
    renderer.domElement.style.cursor = 'grab';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b162b);

    const camera = new THREE.PerspectiveCamera(42, lastW / lastH, 0.1, 100);
    const defaultDist = options.distance || 5.8;
    let camDist = defaultDist;
    camera.position.set(0, 0.55, camDist);
    camera.lookAt(0, 0, 0);

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.68);
    const amb = new THREE.AmbientLight(0xdbeafe, 0.5);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
    keyLight.position.set(4.5, 6.5, 5.5);
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.6);
    fillLight.position.set(-5.0, 2.0, 4.0);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.85);
    rimLight.position.set(-4.5, -2.5, -5.0);
    scene.add(hemi, amb, keyLight, fillLight, rimLight);

    const grid = new THREE.GridHelper(10, 12, 0x25446b, 0x162a47);
    grid.position.y = -2.05;
    scene.add(grid);

    const built = buildSceneContent(THREE, modelKey);
    scene.add(built.root);
    if (options.mode && built.modeSetter) built.modeSetter(options.mode);
    if (options.highlight && built.partHighlighter) built.partHighlighter(options.highlight);

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let autoSpin = !(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let wheelZoomEnabled = !!options.captureWheel;
    const dom = renderer.domElement;

    const wheelBtn = document.createElement('button');
    wheelBtn.type = 'button';
    wheelBtn.setAttribute('aria-pressed', wheelZoomEnabled ? 'true' : 'false');
    wheelBtn.title = 'Ativar ou desativar zoom com a roda do mouse sobre o modelo 3D';
    wheelBtn.style.cssText = 'position:absolute;top:8px;right:8px;z-index:3;padding:4px 9px;border-radius:999px;border:1px solid rgba(148,163,184,0.45);background:rgba(15,23,42,0.82);color:#e2e8f0;font:600 11px/1.2 system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(4px);';
    const syncWheelBtn = () => {
      wheelBtn.textContent = wheelZoomEnabled ? 'Zoom Scroll: ON' : 'Zoom Scroll: OFF';
      wheelBtn.setAttribute('aria-pressed', wheelZoomEnabled ? 'true' : 'false');
      wheelBtn.style.borderColor = wheelZoomEnabled ? 'rgba(56,189,248,0.85)' : 'rgba(148,163,184,0.45)';
    };
    syncWheelBtn();
    const onWheelBtnClick = () => {
      wheelZoomEnabled = !wheelZoomEnabled;
      syncWheelBtn();
    };
    wheelBtn.addEventListener('click', onWheelBtnClick);
    container.appendChild(wheelBtn);

    const onDown = (e) => {
      dragging = true;
      autoSpin = false;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.style.cursor = 'grabbing';
      if (dom.setPointerCapture) {
        try { dom.setPointerCapture(e.pointerId); } catch (_) {}
      }
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      built.root.rotation.y += dx * 0.01;
      built.root.rotation.x = Math.max(-1.2, Math.min(1.2, built.root.rotation.x + dy * 0.01));
    };
    const onUp = () => {
      dragging = false;
      dom.style.cursor = 'grab';
    };
    const onWheel = (e) => {
      if (!wheelZoomEnabled && !e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      camDist = Math.max(3.0, Math.min(10.5, camDist + (e.deltaY > 0 ? 0.35 : -0.35)));
      camera.position.z = camDist;
    };
    const onContextLost = (e) => {
      e.preventDefault();
      dispose(container);
      renderFallback(container, 'O contexto WebGL foi interrompido. Recarregue a aba para reativar o 3D.');
    };

    dom.addEventListener('pointerdown', onDown);
    dom.addEventListener('pointermove', onMove);
    dom.addEventListener('pointerup', onUp);
    dom.addEventListener('pointercancel', onUp);
    dom.addEventListener('wheel', onWheel, { passive: false });
    dom.addEventListener('webglcontextlost', onContextLost);

    const syncSize = () => {
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      if (!nw || !nh) return;
      if (nw === lastW && nh === lastH) return;
      lastW = nw;
      lastH = nh;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    };

    const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(syncSize) : null;
    if (ro) ro.observe(container);
    global.addEventListener('resize', syncSize);
    syncSize();

    const t0 = performance.now();
    const inst = {
      container,
      scene,
      renderer,
      ro,
      wheelBtn,
      raf: null,
      cleanupEvents: () => {
        wheelBtn.removeEventListener('click', onWheelBtnClick);
        dom.removeEventListener('pointerdown', onDown);
        dom.removeEventListener('pointermove', onMove);
        dom.removeEventListener('pointerup', onUp);
        dom.removeEventListener('pointercancel', onUp);
        dom.removeEventListener('wheel', onWheel);
        dom.removeEventListener('webglcontextlost', onContextLost);
        global.removeEventListener('resize', syncSize);
      },
      highlightPart: (partKey) => {
        if (built.partHighlighter) built.partHighlighter(partKey);
      },
      highlight: (partKey) => {
        if (built.partHighlighter) built.partHighlighter(partKey);
      },
      setWheelZoom: (enabled) => {
        wheelZoomEnabled = !!enabled;
        syncWheelBtn();
      },
      setMode: (mode) => {
        if (built.modeSetter) built.modeSetter(mode);
      },
      zoom: (delta) => {
        camDist = Math.max(3.0, Math.min(10.5, camDist + delta));
        camera.position.z = camDist;
      },
      resetView: () => {
        built.root.rotation.set(0, 0, 0);
        camDist = defaultDist;
        camera.position.z = camDist;
        autoSpin = !(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
      }
    };
    activeInstance = inst;

    function animate(now) {
      if (activeInstance !== inst) return;
      if (container.clientWidth > 0 && container.clientHeight > 0 &&
          (container.clientWidth !== lastW || container.clientHeight !== lastH)) {
        syncSize();
      }
      const sec = (now - t0) / 1000;
      if (autoSpin) built.root.rotation.y += 0.007;
      if (built.updater) built.updater(sec);
      renderer.render(scene, camera);
      inst.raf = requestAnimationFrame(animate);
    }
    inst.raf = requestAnimationFrame(animate);

    return inst;
  }

  global.Morfo3D = { MODEL_KEYS, mount, dispose };
})(typeof window !== 'undefined' ? window : globalThis);
