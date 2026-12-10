(function (global) {
  'use strict';

  const MODEL_KEYS = [
    'linfonodo',
    'baco',
    'fagocito_opson',
    'mac_poro',
    'mhc1_cd8',
    'mhc2_cd4',
    'celula_nk',
    'igg',
    'igm',
    'iga',
    'ige',
    'igd',
    'vacina_vvm',
    'vacina_subunidade',
    'vacina_vetor'
  ];

  let activeInstance = null;

  function renderFallback(container, message) {
    if (!container) return;
    container.innerHTML =
      '<div style="display:grid;place-items:center;height:100%;min-height:220px;padding:24px;text-align:center;color:#e2e8f0;background:radial-gradient(circle at top,#1e293b,#0f172a);border-radius:12px;">' +
        '<div>' +
          '<div style="font-size:1.5rem;margin-bottom:8px;" aria-hidden="true">🛡️</div>' +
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
  /* Helpers compartilhados de geometria, materiais e registro de partes        */
  /* -------------------------------------------------------------------------- */

  function makeMat(THREE, opts) {
    return new THREE.MeshStandardMaterial(Object.assign({
      roughness: 0.34,
      metalness: 0.08
    }, opts));
  }

  function makeGlassMat(THREE, opts) {
    return new THREE.MeshPhysicalMaterial(Object.assign({
      transparent: true,
      opacity: 0.3,
      roughness: 0.22,
      metalness: 0.04,
      depthWrite: false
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

  function makeLink(THREE, p1, p2, r, mat) {
    const dir = new THREE.Vector3().subVectors(p2, p1);
    const len = dir.length();
    if (len < 1e-5) return new THREE.Group();
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 12), mat);
    mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    return mesh;
  }

  function makeTube(THREE, pts, r, mat, tubularSegs, radialSegs, closed) {
    const curve = new THREE.CatmullRomCurve3(pts, !!closed);
    return new THREE.Mesh(
      new THREE.TubeGeometry(curve, tubularSegs || 40, r, radialSegs || 10, !!closed),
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
                m.opacity = Math.max(0.84, m._origOpacity);
                m.transparent = m._origOpacity < 0.84 ? true : m._origTransparent;
                if (m.emissive) m.emissiveIntensity = 1.65;
              } else {
                m.transparent = true;
                m.opacity = 0.13;
                if (m.emissive) m.emissiveIntensity = 0.25;
              }
            });
          });
        });
      });
    }
    return { parts, register, highlight };
  }

  function makeSpikeCluster(THREE, count, baseRadius, stemLen, headR, stemMat, headMat, targetGroup) {
    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const dir = new THREE.Vector3(
        Math.sin(phi) * Math.cos(theta),
        Math.cos(phi),
        Math.sin(phi) * Math.sin(theta)
      );
      const g = new THREE.Group();
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(headR * 0.36, headR * 0.44, stemLen, 8), stemMat);
      stem.position.y = baseRadius + stemLen * 0.5;
      const head = makeSphere(THREE, headR, headMat, 0, baseRadius + stemLen + headR * 0.45, 0, 12);
      g.add(stem, head);
      g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      targetGroup.add(g);
    }
  }

  /**
   * Constrói um anticorpo em formato de Y anatomicamente fiel (Fab, Fc, cadeias pesadas/leves e pontes dissulfeto).
   */
  function makeAntibodyY(THREE, opts) {
    const cfg = Object.assign({
      heavyColor: 0x3b82f6,
      heavyEmissive: 0x1e3a8a,
      lightColor: 0x22d3ee,
      lightEmissive: 0x164e63,
      bondColor: 0xfacc15,
      longFc: false,
      scale: 1,
      partReg: null
    }, opts);

    const group = new THREE.Group();
    const fcMat = makeMat(THREE, { color: cfg.heavyColor, emissive: cfg.heavyEmissive });
    const fabHeavyMat = makeMat(THREE, { color: cfg.heavyColor, emissive: cfg.heavyEmissive });
    const lightMat = makeMat(THREE, { color: cfg.lightColor, emissive: cfg.lightEmissive });
    const bondMat = makeMat(THREE, { color: cfg.bondColor, emissive: 0x854d0e, metalness: 0.35, roughness: 0.25 });

    const fcGroup = new THREE.Group();
    const fabGroup = new THREE.Group();
    const heavyGroup = new THREE.Group();
    const lightGroup = new THREE.Group();
    const bondGroup = new THREE.Group();

    const fcBottom = cfg.longFc ? -1.18 : -0.92;
    const hingeY = 0.02;

    // Cadeias pesadas na região Fc (duas hastes paralelas)
    [-0.1, 0.1].forEach((x) => {
      const stem = makeLink(
        THREE,
        new THREE.Vector3(x, fcBottom, 0),
        new THREE.Vector3(x, hingeY, 0),
        0.075,
        fcMat
      );
      fcGroup.add(stem);
      // Domínios globulares visíveis na haste Fc
      const nDom = cfg.longFc ? 3 : 2;
      for (let d = 0; d < nDom; d++) {
        const dy = fcBottom + 0.16 + d * ((hingeY - fcBottom - 0.28) / Math.max(1, nDom - 1));
        fcGroup.add(makeSphere(THREE, 0.095, fcMat, x, dy, 0, 14));
      }
    });

    // Pontes dissulfeto da dobradiça (entre cadeias pesadas)
    [hingeY - 0.04, hingeY - 0.18].forEach((y) => {
      bondGroup.add(makeLink(THREE, new THREE.Vector3(-0.1, y, 0), new THREE.Vector3(0.1, y, 0), 0.032, bondMat));
    });

    // Braços Fab esquerdo e direito
    [-1, 1].forEach((side) => {
      const baseH = new THREE.Vector3(side * 0.1, hingeY, 0);
      const midH = new THREE.Vector3(side * 0.44, 0.42, 0);
      const tipH = new THREE.Vector3(side * 0.78, 0.84, 0);

      const hArm = makeLink(THREE, baseH, tipH, 0.072, fabHeavyMat);
      const hDom1 = makeSphere(THREE, 0.09, fabHeavyMat, midH.x, midH.y, 0, 14);
      const hDom2 = makeSphere(THREE, 0.095, fabHeavyMat, tipH.x, tipH.y, 0, 14);
      fabGroup.add(hArm, hDom1, hDom2);

      // Cadeia leve paralela externa (CL + VL)
      const baseL = new THREE.Vector3(side * 0.48, 0.22, 0);
      const midL = new THREE.Vector3(side * 0.68, 0.48, 0);
      const tipL = new THREE.Vector3(side * 0.94, 0.76, 0);
      const lArm = makeLink(THREE, baseL, tipL, 0.064, lightMat);
      const lDom1 = makeSphere(THREE, 0.084, lightMat, baseL.x, baseL.y, 0, 14);
      const lDom2 = makeSphere(THREE, 0.088, lightMat, tipL.x, tipL.y, 0, 14);
      lightGroup.add(lArm, lDom1, lDom2);

      // Ponte dissulfeto pesada-leve
      bondGroup.add(makeLink(THREE, midH, midL, 0.028, bondMat));
      // Pequeno entalhe/parátopo luminoso na ponta Fab
      const paratope = makeSphere(THREE, 0.06, lightMat, (tipH.x + tipL.x) * 0.5, (tipH.y + tipL.y) * 0.5 + 0.04, 0, 12);
      fabGroup.add(paratope);
    });

    heavyGroup.add(fcGroup, fabGroup);
    group.add(heavyGroup, lightGroup, bondGroup);
    group.scale.setScalar(cfg.scale);

    if (cfg.partReg) {
      fcGroup._noRootAdd = true;
      fabGroup._noRootAdd = true;
      lightGroup._noRootAdd = true;
      bondGroup._noRootAdd = true;
      cfg.partReg.register('fc', fcGroup);
      cfg.partReg.register('fab', fabGroup);
      cfg.partReg.register('cadeia_pesada', fcGroup);
      cfg.partReg.register('cadeia_pesada', fabGroup);
      cfg.partReg.register('cadeia_leve', lightGroup);
      cfg.partReg.register('dissulfeto', bondGroup);
    }

    return group;
  }

  /**
   * Constrói um disco ou faixa de bicamada fosfolipídica (cabeças polares + caudas hidrofóbicas).
   */
  function makeBilayerRing(THREE, opts) {
    const cfg = Object.assign({
      innerR: 0.85,
      outerR: 2.1,
      halfThick: 0.42,
      headColor: 0xf59e0b,
      tailColor: 0xfef08a,
      radialSteps: 4,
      yOffset: 0
    }, opts);

    const group = new THREE.Group();
    const headMat = makeMat(THREE, { color: cfg.headColor, emissive: 0x78350f });
    const tailMat = makeMat(THREE, { color: cfg.tailColor, roughness: 0.55 });
    const headGeo = new THREE.SphereGeometry(0.095, 12, 12);
    const tailGeo = new THREE.CylinderGeometry(0.022, 0.022, cfg.halfThick * 0.82, 6);

    for (let s = 0; s < cfg.radialSteps; s++) {
      const r = cfg.innerR + ((s + 0.35) / cfg.radialSteps) * (cfg.outerR - cfg.innerR);
      const count = Math.max(12, Math.round((2 * Math.PI * r) / 0.25));
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + s * 0.22;
        const x = Math.cos(ang) * r;
        const z = Math.sin(ang) * r;
        const tx = -Math.sin(ang) * 0.032;
        const tz = Math.cos(ang) * 0.032;

        [-1, 1].forEach((leaflet) => {
          const head = new THREE.Mesh(headGeo, headMat);
          head.position.set(x, cfg.yOffset + leaflet * cfg.halfThick, z);
          group.add(head);

          [-1, 1].forEach((t) => {
            const tail = new THREE.Mesh(tailGeo, tailMat);
            tail.position.set(
              x + t * tx,
              cfg.yOffset + leaflet * (cfg.halfThick * 0.48),
              z + t * tz
            );
            group.add(tail);
          });
        });
      }
    }
    return group;
  }

  function makeBilayerStrip(THREE, width, depth, halfThick, yOffset) {
    const group = new THREE.Group();
    const headMat = makeMat(THREE, { color: 0xf59e0b, emissive: 0x78350f });
    const tailMat = makeMat(THREE, { color: 0xfef08a, roughness: 0.55 });
    const headGeo = new THREE.SphereGeometry(0.095, 12, 12);
    const tailGeo = new THREE.CylinderGeometry(0.022, 0.022, halfThick * 0.84, 6);

    const nx = Math.round(width / 0.26);
    const nz = Math.round(depth / 0.26);
    for (let ix = 0; ix <= nx; ix++) {
      const x = (ix / nx - 0.5) * width;
      for (let iz = 0; iz <= nz; iz++) {
        const z = (iz / nz - 0.5) * depth;
        // Pequena abertura no centro para a âncora transmembrana
        if (Math.hypot(x, z) < 0.24) continue;
        [-1, 1].forEach((leaflet) => {
          const h = new THREE.Mesh(headGeo, headMat);
          h.position.set(x, yOffset + leaflet * halfThick, z);
          group.add(h);
          [-0.03, 0.03].forEach((dx) => {
            const tail = new THREE.Mesh(tailGeo, tailMat);
            tail.position.set(x + dx, yOffset + leaflet * halfThick * 0.48, z);
            group.add(tail);
          });
        });
      }
    }
    return group;
  }

  /* -------------------------------------------------------------------------- */
  /* Construtores individuais dos 15 modelos de Imunologia                      */
  /* -------------------------------------------------------------------------- */

  function buildLinfonodo(THREE, root) {
    const reg = createPartRegistry(root);

    // Forma de feijão/rim em corte 3D
    const beanShape = new THREE.Shape();
    beanShape.moveTo(-1.42, -0.1);
    beanShape.bezierCurveTo(-1.62, 1.0, -0.68, 1.42, 0.0, 1.32);
    beanShape.bezierCurveTo(0.68, 1.42, 1.62, 1.0, 1.42, -0.1);
    beanShape.bezierCurveTo(1.25, -0.95, 0.58, -1.08, 0.26, -0.58);
    beanShape.bezierCurveTo(0.08, -0.32, -0.08, -0.32, -0.26, -0.58);
    beanShape.bezierCurveTo(-0.58, -1.08, -1.25, -0.95, -1.42, -0.1);

    // Cápsula externa translúcida + trabéculas fibrosas
    const capsulaGroup = new THREE.Group();
    const capGeo = new THREE.ExtrudeGeometry(beanShape, {
      depth: 0.56,
      bevelEnabled: true,
      bevelThickness: 0.2,
      bevelSize: 0.14,
      bevelSegments: 5
    });
    capGeo.translate(0, 0, -0.28);
    const capMat = makeGlassMat(THREE, { color: 0x38bdf8, opacity: 0.26 });
    const capMesh = new THREE.Mesh(capGeo, capMat);
    capMesh.scale.set(1.06, 1.06, 1.04);
    capsulaGroup.add(capMesh);

    const trabMat = makeMat(THREE, { color: 0x7dd3fc, transparent: true, opacity: 0.45 });
    [-0.95, -0.38, 0.38, 0.95].forEach((tx, idx) => {
      const topY = idx === 1 || idx === 2 ? 1.18 : 0.85;
      const trab = makeLink(
        THREE,
        new THREE.Vector3(tx, topY, 0.26),
        new THREE.Vector3(tx * 0.72, topY - 0.42, 0.26),
        0.025,
        trabMat
      );
      capsulaGroup.add(trab);
    });
    reg.register('capsula', capsulaGroup);

    // Base cortical + folículos com centros germinativos roxos
    const cortexGroup = new THREE.Group();
    const cortexBodyGeo = new THREE.ExtrudeGeometry(beanShape, {
      depth: 0.42,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.08,
      bevelSegments: 4
    });
    cortexBodyGeo.translate(0, 0, -0.21);
    const cortexMat = makeMat(THREE, { color: 0x6b21a8, emissive: 0x2e1065, transparent: true, opacity: 0.82 });
    cortexGroup.add(new THREE.Mesh(cortexBodyGeo, cortexMat));

    const folMat = makeMat(THREE, { color: 0x9333ea, emissive: 0x4c1d95 });
    const germMat = makeMat(THREE, { color: 0xe879f9, emissive: 0x86198f });
    const folliclePos = [
      [-1.1, 0.05], [-0.95, 0.62], [-0.45, 0.95],
      [0.0, 1.02], [0.48, 0.94], [0.96, 0.6], [1.1, 0.05]
    ];
    folliclePos.forEach(([fx, fy]) => {
      const f = makeSphere(THREE, 0.2, folMat, fx, fy, 0.28, 16);
      f.scale.set(1.0, 1.0, 0.55);
      const gc = makeSphere(THREE, 0.11, germMat, fx, fy, 0.36, 14);
      gc.scale.set(1.0, 1.0, 0.6);
      cortexGroup.add(f, gc);
    });
    reg.register('cortex', cortexGroup);

    // Paracórtex azul (zona T profunda)
    const paracortexGroup = new THREE.Group();
    const paraMat = makeMat(THREE, { color: 0x2563eb, emissive: 0x1e3a8a });
    const paraArc = [
      [-0.78, 0.0], [-0.62, 0.42], [-0.25, 0.62],
      [0.25, 0.62], [0.62, 0.42], [0.78, 0.0]
    ];
    paraArc.forEach(([px, py]) => {
      const lobe = makeSphere(THREE, 0.22, paraMat, px, py, 0.31, 16);
      lobe.scale.set(1.15, 0.9, 0.45);
      paracortexGroup.add(lobe);
    });
    reg.register('paracortex', paracortexGroup);

    // Medula interna (cordões e seios medulares convergindo para o hilo)
    const medulaGroup = new THREE.Group();
    const medMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 });
    const cordTargets = [
      [-0.48, -0.35], [-0.24, -0.15], [0.0, 0.1], [0.24, -0.15], [0.48, -0.35]
    ];
    const hilumCore = new THREE.Vector3(0, -0.45, 0.33);
    medulaGroup.add(makeSphere(THREE, 0.22, medMat, hilumCore.x, hilumCore.y, hilumCore.z, 14));
    cordTargets.forEach(([mx, my]) => {
      const end = new THREE.Vector3(mx, my, 0.33);
      medulaGroup.add(makeLink(THREE, hilumCore, end, 0.07, medMat));
      medulaGroup.add(makeSphere(THREE, 0.09, medMat, mx, my, 0.33, 12));
    });
    reg.register('medula', medulaGroup);

    // Vasos linfáticos aferentes (borda convexa) e eferente + artéria/veia no hilo
    const vasosGroup = new THREE.Group();
    const lymphMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    const valveMat = makeMat(THREE, { color: 0x6ee7b7 });
    const affCoords = [
      [new THREE.Vector3(-1.85, 0.72, 0), new THREE.Vector3(-1.35, 0.55, 0)],
      [new THREE.Vector3(-0.85, 1.65, 0), new THREE.Vector3(-0.6, 1.22, 0)],
      [new THREE.Vector3(0.0, 1.82, 0), new THREE.Vector3(0.0, 1.32, 0)],
      [new THREE.Vector3(1.1, 1.55, 0), new THREE.Vector3(0.82, 1.12, 0)]
    ];
    affCoords.forEach(([pOut, pIn]) => {
      vasosGroup.add(makeLink(THREE, pOut, pIn, 0.06, lymphMat));
      const mid = new THREE.Vector3().lerpVectors(pOut, pIn, 0.45);
      vasosGroup.add(makeSphere(THREE, 0.085, valveMat, mid.x, mid.y, mid.z, 12));
    });

    // Vaso linfático eferente + artéria (vermelha) e veia (azul) no hilo
    const eff = makeTube(THREE, [
      new THREE.Vector3(0.0, -0.5, 0),
      new THREE.Vector3(0.05, -1.05, 0.05),
      new THREE.Vector3(0.12, -1.55, 0.1)
    ], 0.075, lymphMat, 20, 10);
    const art = makeTube(THREE, [
      new THREE.Vector3(-0.18, -0.5, -0.05),
      new THREE.Vector3(-0.32, -1.05, -0.08),
      new THREE.Vector3(-0.48, -1.5, -0.1)
    ], 0.055, makeMat(THREE, { color: 0xef4444, emissive: 0x7f1d1d }), 20, 10);
    const vein = makeTube(THREE, [
      new THREE.Vector3(0.18, -0.5, -0.05),
      new THREE.Vector3(0.35, -1.05, -0.08),
      new THREE.Vector3(0.5, -1.5, -0.1)
    ], 0.055, makeMat(THREE, { color: 0x3b82f6, emissive: 0x1e3a8a }), 20, 10);
    vasosGroup.add(eff, art, vein);
    reg.register('vasos', vasosGroup);

    return { root, partHighlighter: reg.highlight };
  }

  function buildBaco(THREE, root) {
    const reg = createPartRegistry(root);

    const ovalShape = new THREE.Shape();
    ovalShape.absellipse(0, 0, 1.58, 1.05, 0, Math.PI * 2, false, 0);

    // Cápsula fibrosa translúcida + trabéculas
    const capGroup = new THREE.Group();
    const capGeo = new THREE.ExtrudeGeometry(ovalShape, {
      depth: 0.62,
      bevelEnabled: true,
      bevelThickness: 0.24,
      bevelSize: 0.16,
      bevelSegments: 5
    });
    capGeo.translate(0, 0, -0.31);
    const capMesh = new THREE.Mesh(capGeo, makeGlassMat(THREE, { color: 0xcbd5e1, opacity: 0.25 }));
    capMesh.scale.set(1.06, 1.06, 1.04);
    capGroup.add(capMesh);

    const trabMat = makeMat(THREE, { color: 0xe2e8f0, transparent: true, opacity: 0.45 });
    [0.35, 1.15, 2.0, 2.85, 5.2].forEach((ang) => {
      const ox = Math.cos(ang) * 1.48;
      const oy = Math.sin(ang) * 0.98;
      capGroup.add(makeLink(
        THREE,
        new THREE.Vector3(ox, oy, 0.3),
        new THREE.Vector3(ox * 0.72, oy * 0.72, 0.3),
        0.028,
        trabMat
      ));
    });
    reg.register('capsula', capGroup);

    // Polpa vermelha (tecido vermelho-vinho rico em hemácias/sinusoides)
    const redGroup = new THREE.Group();
    const redBodyGeo = new THREE.ExtrudeGeometry(ovalShape, {
      depth: 0.5,
      bevelEnabled: true,
      bevelThickness: 0.16,
      bevelSize: 0.08,
      bevelSegments: 4
    });
    redBodyGeo.translate(0, 0, -0.25);
    const wineMat = makeMat(THREE, { color: 0x881337, emissive: 0x4c0519 });
    redGroup.add(new THREE.Mesh(redBodyGeo, wineMat));

    const rbcMat = makeMat(THREE, { color: 0xe11d48, emissive: 0x881337 });
    const rbcCoords = [
      [-1.15, 0.1], [-0.9, -0.52], [-0.35, 0.72], [0.22, -0.68],
      [0.85, 0.55], [1.18, -0.15], [0.65, -0.52], [-0.15, -0.15], [0.45, 0.18]
    ];
    rbcCoords.forEach(([rx, ry]) => {
      const rbc = makeSphere(THREE, 0.075, rbcMat, rx, ry, 0.39, 12);
      rbc.scale.set(1.1, 1.1, 0.42);
      redGroup.add(rbc);
    });
    reg.register('polpa_vermelha', redGroup);

    // Polpa branca (nódulos linfoides roxo/branco ricos em linfócitos T e B)
    const whiteGroup = new THREE.Group();
    const palsMat = makeMat(THREE, { color: 0x7c3aed, emissive: 0x3b0764 });
    const bZoneMat = makeMat(THREE, { color: 0xf8fafc, emissive: 0x475569 });
    const artDotMat = makeMat(THREE, { color: 0xef4444, emissive: 0x7f1d1d });

    const whiteNodes = [
      [-0.85, 0.42, 0.22], [-0.38, 0.22, 0.26], [0.15, 0.52, 0.24],
      [0.75, 0.18, 0.25], [-0.22, -0.45, 0.21], [0.42, -0.28, 0.22], [1.05, 0.25, 0.18]
    ];
    whiteNodes.forEach(([wx, wy, wr]) => {
      const outer = makeSphere(THREE, wr, bZoneMat, wx, wy, 0.38, 16);
      outer.scale.set(1.0, 1.0, 0.5);
      const pals = makeSphere(THREE, wr * 0.62, palsMat, wx - 0.04, wy + 0.02, 0.42, 14);
      pals.scale.set(1.0, 1.0, 0.52);
      const centralArt = makeSphere(THREE, 0.038, artDotMat, wx - 0.05, wy + 0.03, 0.46, 10);
      whiteGroup.add(outer, pals, centralArt);
    });
    reg.register('polpa_branca', whiteGroup);

    // Artéria e veia esplênica no hilo
    const vasosGroup = new THREE.Group();
    const artMat = makeMat(THREE, { color: 0xef4444, emissive: 0x7f1d1d });
    const veinMat = makeMat(THREE, { color: 0x3b82f6, emissive: 0x1e3a8a });

    const splenicArt = makeTube(THREE, [
      new THREE.Vector3(-1.35, -1.45, 0.08),
      new THREE.Vector3(-0.98, -0.95, 0.18),
      new THREE.Vector3(-0.62, -0.58, 0.34),
      new THREE.Vector3(-0.22, -0.35, 0.4)
    ], 0.068, artMat, 24, 10);
    const artBranch = makeTube(THREE, [
      new THREE.Vector3(-0.62, -0.58, 0.34),
      new THREE.Vector3(-0.38, 0.22, 0.4)
    ], 0.04, artMat, 16, 8);

    const splenicVein = makeTube(THREE, [
      new THREE.Vector3(-0.98, -1.55, -0.05),
      new THREE.Vector3(-0.68, -0.98, 0.14),
      new THREE.Vector3(-0.42, -0.52, 0.34),
      new THREE.Vector3(0.25, -0.15, 0.39)
    ], 0.076, veinMat, 24, 10);

    vasosGroup.add(splenicArt, artBranch, splenicVein);
    reg.register('vasos', vasosGroup);

    return { root, partHighlighter: reg.highlight };
  }

  function buildFagocitoOpson(THREE, root) {
    const reg = createPartRegistry(root);

    // Fagócito translúcido com pseudópodes englobando a bactéria à direita
    const cellGroup = new THREE.Group();
    const cytoMat = makeGlassMat(THREE, { color: 0x38bdf8, opacity: 0.28 });
    const body = makeSphere(THREE, 1.25, cytoMat, -0.45, 0, 0, 28);
    body.scale.set(1.12, 0.96, 0.95);
    const pseudoTop = makeCapsule(THREE, 0.38, 0.95, cytoMat);
    pseudoTop.position.set(0.62, 0.65, 0);
    pseudoTop.rotation.z = -0.78;
    const pseudoBot = makeCapsule(THREE, 0.38, 0.95, cytoMat);
    pseudoBot.position.set(0.62, -0.65, 0);
    pseudoBot.rotation.z = 0.78;
    const pseudoBack = makeSphere(THREE, 0.55, cytoMat, -1.25, 0.38, 0.15, 18);
    cellGroup.add(body, pseudoTop, pseudoBot, pseudoBack);
    reg.register('fagocito', cellGroup);

    // Núcleo multilobulado (neutrófilo / fagócito)
    const nucGroup = new THREE.Group();
    const nucMat = makeMat(THREE, { color: 0x6366f1, emissive: 0x312e81 });
    const lobes = [
      [-0.85, 0.35, 0.08, 0.34],
      [-0.95, -0.32, -0.05, 0.32],
      [-0.45, -0.45, 0.1, 0.3],
      [-0.38, 0.18, -0.1, 0.32]
    ];
    const lobeVecs = lobes.map((l) => new THREE.Vector3(l[0], l[1], l[2]));
    lobes.forEach(([x, y, z, r]) => nucGroup.add(makeSphere(THREE, r, nucMat, x, y, z, 18)));
    for (let i = 0; i < lobeVecs.length - 1; i++) {
      nucGroup.add(makeLink(THREE, lobeVecs[i], lobeVecs[i + 1], 0.065, nucMat));
    }
    reg.register('nucleo', nucGroup);

    // Receptores Fc (CD32) e CR1 (CD35) na superfície
    const recGroup = new THREE.Group();
    const fcRecGroup = new THREE.Group();
    const cr1RecGroup = new THREE.Group();
    fcRecGroup._noRootAdd = true;
    cr1RecGroup._noRootAdd = true;
    recGroup.add(fcRecGroup, cr1RecGroup);
    const fcRecMat = makeMat(THREE, { color: 0x22d3ee, emissive: 0x0e7490 });
    const cr1Mat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    const recSpecs = [
      { pos: [0.58, 0.42, 0.18], dir: [0.6, -0.5, 0], mat: fcRecMat, tipo: 'fc' },
      { pos: [0.58, -0.42, 0.18], dir: [0.6, 0.5, 0], mat: fcRecMat, tipo: 'fc' },
      { pos: [0.35, 0.12, 0.38], dir: [1, 0, -0.2], mat: cr1Mat, tipo: 'cr1' },
      { pos: [0.38, -0.15, -0.35], dir: [1, 0, 0.2], mat: cr1Mat, tipo: 'cr1' },
      { pos: [-1.15, 0.85, 0.2], dir: [-0.6, 0.8, 0], mat: fcRecMat, tipo: 'fc' },
      { pos: [-1.25, -0.65, 0.2], dir: [-0.8, -0.5, 0], mat: cr1Mat, tipo: 'cr1' }
    ];
    recSpecs.forEach((r) => {
      const rg = new THREE.Group();
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.24, 8), r.mat);
      const cup = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.025, 8, 16, Math.PI), r.mat);
      cup.position.y = 0.16;
      cup.rotation.z = Math.PI;
      rg.add(stalk, cup);
      rg.position.set(r.pos[0], r.pos[1], r.pos[2]);
      rg.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        new THREE.Vector3(r.dir[0], r.dir[1], r.dir[2]).normalize()
      );
      if (r.tipo === 'fc') fcRecGroup.add(rg);
      else cr1RecGroup.add(rg);
    });
    reg.register('receptores', recGroup);

    // Bactéria alvo revestida por IgG (Y) e esferas amarelas de C3b
    const targetGroup = new THREE.Group();
    const bactMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 });
    const bact = makeCapsule(THREE, 0.36, 0.85, bactMat);
    bact.position.set(1.22, 0, 0);
    bact.rotation.z = Math.PI / 2;
    targetGroup.add(bact);
    reg.register('bacteria', targetGroup);

    const opsonGroup = new THREE.Group();
    const iggGroup = new THREE.Group();
    const c3bGroup = new THREE.Group();
    iggGroup._noRootAdd = true;
    c3bGroup._noRootAdd = true;
    opsonGroup.add(iggGroup, c3bGroup);

    const iggConfigs = [
      { pos: [0.95, 0.48, 0.16], rot: [0, 0, 0.85] },
      { pos: [0.95, -0.48, 0.16], rot: [0, 0, 2.3] },
      { pos: [1.45, 0.45, -0.1], rot: [0, 0, -0.7] },
      { pos: [1.45, -0.45, 0.15], rot: [0, 0, -2.4] }
    ];
    iggConfigs.forEach((ic) => {
      const ab = makeAntibodyY(THREE, { scale: 0.34 });
      ab.position.set(ic.pos[0], ic.pos[1], ic.pos[2]);
      ab.rotation.set(ic.rot[0], ic.rot[1], ic.rot[2]);
      iggGroup.add(ab);
    });

    const c3bMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const c3bCoords = [
      [0.78, 0.14, 0.3], [0.82, -0.18, -0.28], [1.22, 0.35, 0.25],
      [1.22, -0.35, -0.24], [1.65, 0.15, 0.22], [1.72, -0.12, -0.18]
    ];
    c3bCoords.forEach(([cx, cy, cz]) => c3bGroup.add(makeSphere(THREE, 0.11, c3bMat, cx, cy, cz, 14)));
    reg.register('opsoninas', opsonGroup);
    reg.register('igg_cd32', iggGroup);
    reg.register('igg_cd32', fcRecGroup);
    reg.register('c3b_cd35', c3bGroup);
    reg.register('c3b_cd35', cr1RecGroup);

    const updater = (t) => {
      const pulse = 1 + Math.sin(t * 2.6) * 0.035;
      cellGroup.scale.set(pulse, 1 + Math.cos(t * 2.6) * 0.028, pulse);
      targetGroup.position.x = Math.sin(t * 2.6) * 0.04;
      opsonGroup.position.x = targetGroup.position.x;
    };

    return { root, updater, partHighlighter: reg.highlight };
  }

  function buildMacPoro(THREE, root) {
    const reg = createPartRegistry(root);

    // Bicamada fosfolipídica perfurada ao centro
    const memGroup = makeBilayerRing(THREE, { innerR: 0.94, outerR: 2.15, halfThick: 0.44, radialSteps: 4 });
    reg.register('membrana', memGroup);

    // Subunidades C5b, C6, C7, C8 formando o complexo iniciador na borda do poro
    const c58Group = new THREE.Group();
    const c5bMat = makeMat(THREE, { color: 0x8b5cf6, emissive: 0x4c1d95 });
    const c6Mat = makeMat(THREE, { color: 0xec4899, emissive: 0x831843 });
    const c7Mat = makeMat(THREE, { color: 0xf97316, emissive: 0x7c2d12 });
    const c8Mat = makeMat(THREE, { color: 0x38bdf8, emissive: 0x075985 });

    const c5b = makeSphere(THREE, 0.26, c5bMat, -0.78, 0.72, 0.22, 16);
    c5b.scale.set(1.2, 0.9, 1.0);
    const c6 = makeSphere(THREE, 0.22, c6Mat, -0.9, 0.42, -0.1, 16);
    const c7 = makeCapsule(THREE, 0.17, 0.72, c7Mat);
    c7.position.set(-0.84, 0.02, -0.35);
    const c8 = makeCapsule(THREE, 0.18, 0.98, c8Mat);
    c8.position.set(-0.76, -0.05, 0.34);
    c58Group.add(c5b, c6, c7, c8);
    reg.register('c5b_c8', c58Group);

    // Anel cilíndrico completo de poli-C9 verde
    const polyC9Group = new THREE.Group();
    const c9Count = 14;
    const c9Monomers = [];
    for (let i = 0; i < c9Count; i++) {
      const ang = (i / c9Count) * Math.PI * 2 + 0.3;
      const mat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
      const stave = makeCapsule(THREE, 0.135, 1.18, mat);
      const collar = makeSphere(THREE, 0.16, mat, 0, 0.62, 0, 14);
      const mGroup = new THREE.Group();
      mGroup.add(stave, collar);
      const r = 0.76;
      mGroup.userData = {
        ang,
        baseX: Math.cos(ang) * r,
        baseZ: Math.sin(ang) * r,
        index: i,
        mat
      };
      mGroup.position.set(mGroup.userData.baseX, 0.04, mGroup.userData.baseZ);
      c9Monomers.push(mGroup);
      polyC9Group.add(mGroup);
    }
    reg.register('poli_c9', polyC9Group);

    // Gotículas/íons atravessando o lúmen do poro
    const ionsGroup = new THREE.Group();
    const ionMat = makeMat(THREE, { color: 0x67e8f9, emissive: 0x0891b2 });
    const ions = [];
    for (let i = 0; i < 14; i++) {
      const ang = i * 1.9;
      const rad = (i % 3) * 0.15 + 0.08;
      const ion = makeSphere(THREE, 0.075, ionMat, Math.cos(ang) * rad, 0, Math.sin(ang) * rad, 12);
      ion.userData = {
        phase: i / 14,
        dir: i % 2 === 0 ? 1 : -1
      };
      ions.push(ion);
      ionsGroup.add(ion);
    }
    root.add(ionsGroup);

    let currentMode = 'lise';
    function setMode(mode) {
      currentMode = mode === 'formando' ? 'formando' : 'lise';
      c9Monomers.forEach((m, idx) => {
        if (currentMode === 'formando' && idx >= 7) {
          const spread = 1.48 + (idx - 7) * 0.1;
          m.position.set(
            Math.cos(m.userData.ang) * spread,
            0.55 + (idx - 7) * 0.08,
            Math.sin(m.userData.ang) * spread
          );
          m.rotation.z = 0.35;
          m.userData.mat.transparent = true;
          m.userData.mat.opacity = 0.72;
        } else {
          m.position.set(m.userData.baseX, 0.04, m.userData.baseZ);
          m.rotation.set(0, 0, 0);
          m.userData.mat.transparent = false;
          m.userData.mat.opacity = 1;
        }
      });
      ionsGroup.visible = currentMode === 'lise';
    }
    setMode('lise');

    const updater = (t) => {
      if (currentMode !== 'lise') return;
      ions.forEach((ion) => {
        const p = (t * 0.55 + ion.userData.phase) % 1;
        ion.position.y = ion.userData.dir * (-1.35 + p * 2.7);
      });
    };

    return { root, updater, partHighlighter: reg.highlight, modeSetter: setMode };
  }

  function buildMhc1Cd8(THREE, root) {
    const reg = createPartRegistry(root);

    // Célula nucleada alvo embaixo
    const targetGroup = new THREE.Group();
    const targetDome = makeSphere(THREE, 2.1, makeGlassMat(THREE, { color: 0x34d399, opacity: 0.34 }), 0, -2.55, 0, 28);
    targetDome.scale.set(1.2, 0.75, 1.0);
    const targetNuc = makeSphere(THREE, 0.58, makeMat(THREE, { color: 0x059669, emissive: 0x064e3b }), -0.45, -1.78, 0, 18);
    targetGroup.add(targetDome, targetNuc);
    reg.register('celula_alvo', targetGroup);

    // Molécula MHC Classe I (haste única α + β2-microglobulina)
    const mhcGroup = new THREE.Group();
    const alphaMat = makeMat(THREE, { color: 0x3b82f6, emissive: 0x1e3a8a });
    const b2mMat = makeMat(THREE, { color: 0x60a5fa, emissive: 0x1d4ed8 });
    const stalk = makeLink(THREE, new THREE.Vector3(0, -1.05, 0), new THREE.Vector3(0, -0.35, 0), 0.1, alphaMat);
    const a3 = makeSphere(THREE, 0.16, alphaMat, 0, -0.5, 0, 14);
    const b2m = makeSphere(THREE, 0.15, b2mMat, 0.24, -0.52, 0.08, 14);
    const groove = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.22, 0.28), alphaMat);
    groove.position.set(0, -0.22, 0);
    mhcGroup.add(stalk, a3, b2m, groove);
    reg.register('mhc1', mhcGroup);

    // Peptídeo intracelular vermelho na fenda do MHC-I
    const pepGroup = new THREE.Group();
    const pepMat = makeMat(THREE, { color: 0xef4444, emissive: 0x991b1b });
    [-0.16, 0, 0.16].forEach((px) => pepGroup.add(makeSphere(THREE, 0.095, pepMat, px, -0.09, 0, 12)));
    reg.register('peptideo', pepGroup);

    // Linfócito T Citotóxico em cima
    const tCellGroup = new THREE.Group();
    const tDome = makeSphere(THREE, 2.0, makeGlassMat(THREE, { color: 0x8b5cf6, opacity: 0.34 }), 0, 2.45, 0, 28);
    tDome.scale.set(1.2, 0.75, 1.0);
    tCellGroup.add(tDome);
    reg.register('linfocito_t', tCellGroup);

    // TCR (αβ) reconhecendo MHC-I + peptídeo
    const tcrGroup = new THREE.Group();
    const tcrMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    [-0.12, 0.12].forEach((tx) => {
      tcrGroup.add(makeLink(THREE, new THREE.Vector3(tx, 1.02, 0), new THREE.Vector3(tx, 0.12, 0), 0.085, tcrMat));
      tcrGroup.add(makeSphere(THREE, 0.12, tcrMat, tx, 0.12, 0, 14));
    });
    reg.register('tcr', tcrGroup);

    // Correceptor CD8+ encaixando no domínio α3 lateral do MHC-I
    const cd8Group = new THREE.Group();
    const cd8Mat = makeMat(THREE, { color: 0xf59e0b, emissive: 0x78350f });
    const cd8Curve = makeTube(THREE, [
      new THREE.Vector3(-0.62, 1.08, 0),
      new THREE.Vector3(-0.66, 0.25, 0),
      new THREE.Vector3(-0.42, -0.35, 0),
      new THREE.Vector3(-0.16, -0.48, 0)
    ], 0.068, cd8Mat, 26, 10);
    cd8Group.add(cd8Curve, makeSphere(THREE, 0.11, cd8Mat, -0.16, -0.48, 0, 12));
    reg.register('cd8', cd8Group);

    const updater = (t) => {
      const bob = Math.sin(t * 2.2) * 0.035;
      tCellGroup.position.y = bob;
      tcrGroup.position.y = bob;
      cd8Group.position.y = bob;
    };

    return { root, updater, partHighlighter: reg.highlight };
  }

  function buildMhc2Cd4(THREE, root) {
    const reg = createPartRegistry(root);

    // APC profissional embaixo com fagossomo interno
    const apcGroup = new THREE.Group();
    const apcDome = makeSphere(THREE, 2.1, makeGlassMat(THREE, { color: 0x14b8a6, opacity: 0.34 }), 0, -2.55, 0, 28);
    apcDome.scale.set(1.22, 0.75, 1.0);
    const phagosome = makeSphere(THREE, 0.48, makeGlassMat(THREE, { color: 0x38bdf8, opacity: 0.38 }), 0.55, -1.78, 0.12, 16);
    const fragMat = makeMat(THREE, { color: 0x2563eb, emissive: 0x1e3a8a });
    const frag1 = makeSphere(THREE, 0.1, fragMat, 0.48, -1.76, 0.16, 10);
    const frag2 = makeSphere(THREE, 0.09, fragMat, 0.65, -1.84, 0.08, 10);
    apcGroup.add(apcDome, phagosome, frag1, frag2);
    reg.register('apc', apcGroup);

    // MHC Classe II (duas cadeias transmembrana α e β)
    const mhc2Group = new THREE.Group();
    const alphaMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    const betaMat = makeMat(THREE, { color: 0x34d399, emissive: 0x065f46 });
    mhc2Group.add(
      makeLink(THREE, new THREE.Vector3(-0.14, -1.08, 0), new THREE.Vector3(-0.14, -0.25, 0), 0.09, alphaMat),
      makeLink(THREE, new THREE.Vector3(0.14, -1.08, 0), new THREE.Vector3(0.14, -0.25, 0), 0.09, betaMat),
      makeSphere(THREE, 0.15, alphaMat, -0.14, -0.48, 0, 14),
      makeSphere(THREE, 0.15, betaMat, 0.14, -0.48, 0, 14)
    );
    const groove = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.22, 0.3), alphaMat);
    groove.position.set(0, -0.22, 0);
    mhc2Group.add(groove);
    reg.register('mhc2', mhc2Group);

    // Antígeno fagocitado azul na fenda
    const agGroup = new THREE.Group();
    const agMat = makeMat(THREE, { color: 0x3b82f6, emissive: 0x1d4ed8 });
    [-0.18, 0, 0.18].forEach((ax) => agGroup.add(makeSphere(THREE, 0.1, agMat, ax, -0.09, 0, 12)));
    reg.register('antigeno', agGroup);

    // Linfócito T Auxiliar (CD4+) em cima
    const tAuxGroup = new THREE.Group();
    const tDome = makeSphere(THREE, 2.0, makeGlassMat(THREE, { color: 0xf472b6, opacity: 0.32 }), 0, 2.45, 0, 28);
    tDome.scale.set(1.2, 0.75, 1.0);
    tAuxGroup.add(tDome);
    reg.register('linfocito_t', tAuxGroup);

    // TCR
    const tcrGroup = new THREE.Group();
    const tcrMat = makeMat(THREE, { color: 0xec4899, emissive: 0x831843 });
    [-0.12, 0.12].forEach((tx) => {
      tcrGroup.add(makeLink(THREE, new THREE.Vector3(tx, 1.02, 0), new THREE.Vector3(tx, 0.12, 0), 0.085, tcrMat));
      tcrGroup.add(makeSphere(THREE, 0.12, tcrMat, tx, 0.12, 0, 14));
    });
    reg.register('tcr', tcrGroup);

    // Correceptor CD4+ (4 domínios Ig-like alcançando a cadeia β2 do MHC-II)
    const cd4Group = new THREE.Group();
    const cd4Mat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e });
    const cd4Curve = makeTube(THREE, [
      new THREE.Vector3(0.66, 1.08, 0),
      new THREE.Vector3(0.66, 0.25, 0),
      new THREE.Vector3(0.45, -0.35, 0),
      new THREE.Vector3(0.24, -0.48, 0)
    ], 0.06, cd4Mat, 26, 10);
    cd4Group.add(cd4Curve);
    [0.75, 0.35, -0.05, -0.48].forEach((dy, idx) => {
      const dx = [0.66, 0.65, 0.52, 0.24][idx];
      cd4Group.add(makeSphere(THREE, 0.095, cd4Mat, dx, dy, 0, 12));
    });
    reg.register('cd4', cd4Group);

    const updater = (t) => {
      const bob = Math.sin(t * 2.2) * 0.035;
      tAuxGroup.position.y = bob;
      tcrGroup.position.y = bob;
      cd4Group.position.y = bob;
    };

    return { root, updater, partHighlighter: reg.highlight };
  }

  function buildCelulaNk(THREE, root) {
    const reg = createPartRegistry(root);

    // Célula NK azul-turquesa acima
    const nkGroup = new THREE.Group();
    const nkMat = makeGlassMat(THREE, { color: 0x06b6d4, opacity: 0.45 });
    const nkDome = makeSphere(THREE, 1.75, nkMat, 0, 2.15, 0, 28);
    nkDome.scale.set(1.22, 0.72, 1.0);
    const nkNuc = makeSphere(THREE, 0.5, makeMat(THREE, { color: 0x0e7490, emissive: 0x164e63 }), -0.35, 1.55, 0, 18);
    nkGroup.add(nkDome, nkNuc);
    reg.register('nk', nkGroup);

    // Receptor ativador (esquerda)
    const actGroup = new THREE.Group();
    const actMat = makeMat(THREE, { color: 0xf59e0b, emissive: 0x78350f });
    actGroup.add(
      makeLink(THREE, new THREE.Vector3(-0.58, 0.95, 0), new THREE.Vector3(-0.58, 0.22, 0), 0.08, actMat),
      makeLink(THREE, new THREE.Vector3(-0.58, 0.22, 0), new THREE.Vector3(-0.74, -0.05, 0), 0.06, actMat),
      makeLink(THREE, new THREE.Vector3(-0.58, 0.22, 0), new THREE.Vector3(-0.42, -0.05, 0), 0.06, actMat)
    );
    reg.register('receptor_ativador', actGroup);

    // Receptor inibitório (direita)
    const inhGroup = new THREE.Group();
    const inhMat = makeMat(THREE, { color: 0x8b5cf6, emissive: 0x4c1d95 });
    inhGroup.add(makeLink(THREE, new THREE.Vector3(0.58, 0.95, 0), new THREE.Vector3(0.58, 0.22, 0), 0.085, inhMat));
    const inhCup = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 10, 20, Math.PI), inhMat);
    inhCup.position.set(0.58, 0.16, 0);
    inhCup.rotation.z = Math.PI;
    inhGroup.add(inhCup);
    reg.register('receptor_inibitorio', inhGroup);

    // Célula-alvo abaixo
    const targetGroup = new THREE.Group();
    const targetMat = makeGlassMat(THREE, { color: 0x22c55e, opacity: 0.45 });
    const targetDome = makeSphere(THREE, 1.85, targetMat, 0, -2.25, 0, 28);
    targetDome.scale.set(1.22, 0.72, 1.0);
    const targetCoreMat = makeMat(THREE, { color: 0x16a34a, emissive: 0x064e3b });
    const targetCore = makeSphere(THREE, 0.52, targetCoreMat, 0.35, -1.65, 0, 18);
    // Ligante de estresse no lado ativador
    const stressLig = makeLink(THREE, new THREE.Vector3(-0.58, -0.95, 0), new THREE.Vector3(-0.58, -0.15, 0), 0.075, makeMat(THREE, { color: 0xfbbf24 }));
    const stressHead = makeSphere(THREE, 0.12, makeMat(THREE, { color: 0xfbbf24 }), -0.58, -0.1, 0, 12);
    targetGroup.add(targetDome, targetCore, stressLig, stressHead);
    reg.register('celula_alvo', targetGroup);

    // MHC-I intacto (presente no modo 'normal', removido no modo 'infectada')
    const mhcGroup = new THREE.Group();
    const mhcMat = makeMat(THREE, { color: 0x3b82f6, emissive: 0x1e3a8a });
    mhcGroup.add(
      makeLink(THREE, new THREE.Vector3(0.58, -0.98, 0), new THREE.Vector3(0.58, -0.02, 0), 0.085, mhcMat),
      makeSphere(THREE, 0.16, mhcMat, 0.58, 0.05, 0, 14),
      makeSphere(THREE, 0.11, makeMat(THREE, { color: 0x93c5fd }), 0.78, -0.35, 0, 12)
    );
    reg.register('mhc1', mhcGroup);

    // Grânulos citotóxicos (internos no modo normal, liberados em cascata no modo infectada)
    const granulesGroup = new THREE.Group();
    const granMat = makeMat(THREE, { color: 0xf97316, emissive: 0xdc2626 });
    const restGranules = [];
    const streamGranules = [];
    for (let i = 0; i < 6; i++) {
      const rg = makeSphere(THREE, 0.095, granMat, (i - 2.5) * 0.25, 1.35 + (i % 2) * 0.2, ((i % 3) - 1) * 0.22, 12);
      restGranules.push(rg);
      granulesGroup.add(rg);
    }
    for (let i = 0; i < 12; i++) {
      const sg = makeSphere(THREE, 0.09, granMat, ((i % 4) - 1.5) * 0.22, 0.7, ((i % 3) - 1) * 0.16, 12);
      sg.userData = { phase: i / 12, xBase: ((i % 4) - 1.5) * 0.22 };
      streamGranules.push(sg);
      granulesGroup.add(sg);
    }
    reg.register('granulos', granulesGroup);

    let currentMode = 'normal';
    function setMode(mode) {
      currentMode = mode === 'infectada' ? 'infectada' : 'normal';
      const isInf = currentMode === 'infectada';
      mhcGroup.visible = !isInf;
      streamGranules.forEach((sg) => { sg.visible = isInf; });
      if (isInf) {
        targetMat.color.setHex(0xef4444);
        targetCoreMat.color.setHex(0xdc2626);
        targetCoreMat.emissive.setHex(0x7f1d1d);
        actMat.emissiveIntensity = 1.8;
        inhMat.emissiveIntensity = 0.25;
      } else {
        targetMat.color.setHex(0x22c55e);
        targetCoreMat.color.setHex(0x16a34a);
        targetCoreMat.emissive.setHex(0x064e3b);
        actMat.emissiveIntensity = 0.8;
        inhMat.emissiveIntensity = 1.3;
      }
    }
    setMode('normal');

    const updater = (t) => {
      if (currentMode === 'infectada') {
        nkGroup.position.y = Math.sin(t * 4) * 0.04;
        streamGranules.forEach((sg) => {
          const p = (t * 0.85 + sg.userData.phase) % 1;
          sg.position.y = 0.85 - p * 1.75;
          sg.position.x = sg.userData.xBase + Math.sin(p * Math.PI * 2) * 0.08;
        });
      } else {
        nkGroup.position.y = Math.sin(t * 1.6) * 0.025;
      }
    };

    return { root, updater, partHighlighter: reg.highlight, modeSetter: setMode };
  }

  function buildIgg(THREE, root) {
    const reg = createPartRegistry(root);
    const ab = makeAntibodyY(THREE, {
      heavyColor: 0x2563eb,
      heavyEmissive: 0x1e3a8a,
      lightColor: 0x22d3ee,
      lightEmissive: 0x164e63,
      bondColor: 0xfacc15,
      scale: 1.55,
      partReg: reg
    });
    root.add(ab);
    return { root, partHighlighter: reg.highlight };
  }

  function buildIgm(THREE, root) {
    const reg = createPartRegistry(root);
    const monomersGroup = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2;
      const ab = makeAntibodyY(THREE, {
        heavyColor: 0x3b82f6,
        heavyEmissive: 0x1e3a8a,
        lightColor: 0x38bdf8,
        lightEmissive: 0x0e7490,
        bondColor: 0xfacc15,
        longFc: true,
        scale: 0.92
      });
      // Base Fc apontada para o centro
      ab.position.set(Math.sin(ang) * 1.15, Math.cos(ang) * 1.15, 0);
      ab.rotation.z = -ang;
      monomersGroup.add(ab);
    }
    reg.register('monomeros', monomersGroup);

    // Cadeia J central roxa/verde unindo as bases Fc em estrela
    const jGroup = new THREE.Group();
    const jRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.085, 14, 36),
      makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 })
    );
    const jClasp = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.22, 0.055, 48, 10, 2, 3),
      makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b })
    );
    jGroup.add(jRing, jClasp);
    reg.register('cadeia_j', jGroup);

    return { root, partHighlighter: reg.highlight };
  }

  function buildIga(THREE, root) {
    const reg = createPartRegistry(root);
    const dimersGroup = new THREE.Group();

    [-1, 1].forEach((side) => {
      const ab = makeAntibodyY(THREE, {
        heavyColor: 0xf97316,
        heavyEmissive: 0x7c2d12,
        lightColor: 0xfde047,
        lightEmissive: 0x854d0e,
        bondColor: 0xfacc15,
        scale: 1.05
      });
      // Unir pelas bases Fc no centro (x = 0)
      ab.rotation.z = side * (-Math.PI / 2);
      ab.position.x = side * 1.12;
      dimersGroup.add(ab);
    });
    reg.register('dimeros', dimersGroup);

    // Cadeia J central unindo as caudas Fc
    const jGroup = new THREE.Group();
    const jMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    jGroup.add(
      makeCapsule(THREE, 0.11, 0.42, jMat),
      makeSphere(THREE, 0.14, jMat, 0, 0, 0, 14)
    );
    reg.register('cadeia_j', jGroup);

    // Componente Secretor envolvente protegendo as regiões Fc contra proteases
    const secGroup = new THREE.Group();
    const secPts = [];
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const x = (t - 0.5) * 1.85;
      const ang = t * Math.PI * 4.5;
      secPts.push(new THREE.Vector3(x, Math.sin(ang) * 0.28, Math.cos(ang) * 0.28));
    }
    const secMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    secGroup.add(makeTube(THREE, secPts, 0.068, secMat, 70, 10, false));
    reg.register('componente_secretor', secGroup);

    return { root, partHighlighter: reg.highlight };
  }

  function buildIge(THREE, root) {
    const reg = createPartRegistry(root);

    // Anticorpo IgE (cadeia pesada ε laranja/verde, Fc longa com CH4)
    const abGroup = makeAntibodyY(THREE, {
      heavyColor: 0xf97316,
      heavyEmissive: 0x9a3412,
      lightColor: 0x34d399,
      lightEmissive: 0x065f46,
      bondColor: 0xfacc15,
      longFc: true,
      scale: 1.15
    });
    abGroup.position.set(0, 1.05, 0);
    reg.register('anticorpo', abGroup);

    // Receptor de alta afinidade FcεRI na membrana do mastócito
    const recGroup = new THREE.Group();
    const recMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    recGroup.add(
      makeLink(THREE, new THREE.Vector3(-0.22, -0.78, 0), new THREE.Vector3(-0.18, -0.05, 0), 0.085, recMat),
      makeLink(THREE, new THREE.Vector3(0.22, -0.78, 0), new THREE.Vector3(0.18, -0.05, 0), 0.085, recMat),
      makeSphere(THREE, 0.14, recMat, -0.18, -0.05, 0, 14),
      makeSphere(THREE, 0.14, recMat, 0.18, -0.05, 0, 14)
    );
    reg.register('receptor', recGroup);

    // Mastócito embaixo repleto de grânulos de histamina
    const mastGroup = new THREE.Group();
    const mastDome = makeSphere(THREE, 1.95, makeGlassMat(THREE, { color: 0xf43f5e, opacity: 0.32 }), 0, -2.18, 0, 28);
    mastDome.scale.set(1.22, 0.78, 1.0);
    mastGroup.add(mastDome);
    reg.register('mastocito', mastGroup);

    const granGroup = new THREE.Group();
    const histMat1 = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    const histMat2 = makeMat(THREE, { color: 0xfbbf24, emissive: 0x92400e });
    const granCoords = [
      [-1.05, -1.52, 0.25], [-0.55, -1.25, -0.25], [0.0, -1.42, 0.38],
      [0.62, -1.28, -0.2], [1.08, -1.55, 0.18], [-0.75, -1.78, -0.35],
      [0.32, -1.75, -0.38], [-0.22, -1.18, -0.12], [0.78, -1.68, 0.38],
      [-0.35, -1.62, 0.45], [0.22, -1.2, 0.15], [-1.25, -1.85, -0.1]
    ];
    granCoords.forEach(([gx, gy, gz], idx) => {
      granGroup.add(makeSphere(THREE, 0.145, idx % 3 === 0 ? histMat2 : histMat1, gx, gy, gz, 14));
    });
    reg.register('granulos', granGroup);

    const updater = (t) => {
      granGroup.scale.setScalar(1 + Math.sin(t * 2.8) * 0.03);
    };

    return { root, updater, partHighlighter: reg.highlight };
  }

  function buildIgd(THREE, root) {
    const reg = createPartRegistry(root);

    // Faixa de membrana lipídica do linfócito B
    const memGroup = makeBilayerStrip(THREE, 3.6, 1.6, 0.42, -0.95);
    reg.register('membrana', memGroup);

    // IgD como BCR ancorado na membrana
    const bcrGroup = new THREE.Group();
    const ab = makeAntibodyY(THREE, {
      heavyColor: 0x14b8a6,
      heavyEmissive: 0x0f766e,
      lightColor: 0x67e8f9,
      lightEmissive: 0x155e75,
      bondColor: 0xfacc15,
      scale: 1.12
    });
    ab.position.set(0, 0.62, 0);
    const tmMat = makeMat(THREE, { color: 0x0d9488, emissive: 0x115e59 });
    // Âncora transmembrana estendendo através da bicamada
    const tm1 = makeLink(THREE, new THREE.Vector3(-0.1, -0.35, 0), new THREE.Vector3(-0.1, -1.65, 0), 0.075, tmMat);
    const tm2 = makeLink(THREE, new THREE.Vector3(0.1, -0.35, 0), new THREE.Vector3(0.1, -1.65, 0), 0.075, tmMat);
    bcrGroup.add(ab, tm1, tm2);
    reg.register('bcr', bcrGroup);

    // Heterodímeros sinalizadores Igα / Igβ (CD79a/b) ao lado do BCR
    const sigGroup = new THREE.Group();
    const sigMat = makeMat(THREE, { color: 0xa855f7, emissive: 0x581c87 });
    [-0.38, 0.38].forEach((sx) => {
      sigGroup.add(
        makeLink(THREE, new THREE.Vector3(sx, -0.25, 0), new THREE.Vector3(sx, -1.85, 0), 0.06, sigMat),
        makeSphere(THREE, 0.11, sigMat, sx, -0.25, 0, 12),
        makeSphere(THREE, 0.09, sigMat, sx, -1.75, 0, 12)
      );
    });
    reg.register('iga_igb', sigGroup);

    return { root, partHighlighter: reg.highlight };
  }

  function makeAttenuatedVirion(THREE, scale) {
    const g = new THREE.Group();
    const envMat = makeGlassMat(THREE, { color: 0x38bdf8, opacity: 0.34 });
    const capMat = makeMat(THREE, { color: 0x10b981, flatShading: true, emissive: 0x064e3b });
    const stemMat = makeMat(THREE, { color: 0x94a3b8 });
    const headMat = makeMat(THREE, { color: 0x22c55e, emissive: 0x065f46 });

    g.add(makeSphere(THREE, 1.0, envMat, 0, 0, 0, 22));
    g.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 0), capMat));
    // Genoma interno intacto
    const rnaPts = [];
    for (let i = 0; i <= 40; i++) {
      const a = (i / 40) * Math.PI * 4;
      rnaPts.push(new THREE.Vector3(Math.cos(a) * 0.25, (i / 40 - 0.5) * 0.55, Math.sin(a) * 0.25));
    }
    g.add(makeTube(THREE, rnaPts, 0.04, makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 }), 40, 8));
    makeSpikeCluster(THREE, 22, 0.98, 0.32, 0.095, stemMat, headMat, g);
    g.scale.setScalar(scale || 1);
    return g;
  }

  function buildVacinaVvm(THREE, root) {
    const mainVirion = makeAttenuatedVirion(THREE, 1.05);
    mainVirion.position.set(-0.45, 0.05, 0);
    const child1 = makeAttenuatedVirion(THREE, 0.52);
    child1.position.set(1.38, 0.55, 0.25);
    const child2 = makeAttenuatedVirion(THREE, 0.44);
    child2.position.set(1.25, -0.78, -0.35);

    root.add(mainVirion, child1, child2);

    const updater = (t) => {
      mainVirion.rotation.y = t * 0.35;
      child1.position.y = 0.55 + Math.sin(t * 2.1) * 0.1;
      child1.rotation.y = -t * 0.6;
      child2.position.y = -0.78 + Math.cos(t * 1.9) * 0.1;
      child2.rotation.x = t * 0.5;
    };

    return { root, updater };
  }

  function buildVacinaSubunidade(THREE, root) {
    // Fragmentos/espículas purificadas soltas (SEM genoma e SEM vírus inteiro) + esferas douradas de adjuvante
    const agMat = makeMat(THREE, { color: 0xef4444, emissive: 0x7f1d1d });
    const stemMat = makeMat(THREE, { color: 0x38bdf8, emissive: 0x075985 });
    const adjMat = makeMat(THREE, { color: 0xfacc15, emissive: 0x854d0e, metalness: 0.48, roughness: 0.2 });

    const spikes = [];
    const spikeOffsets = [
      [-1.15, 0.55, 0.2, 0.4, 0.2],
      [0.25, 0.85, -0.35, -0.3, 0.6],
      [-0.45, -0.75, 0.45, 0.7, -0.5],
      [1.15, -0.35, 0.25, -0.6, 0.3],
      [0.05, 0.02, 0.15, 0.2, 0.9],
      [-1.05, -0.25, -0.65, -0.5, -0.4]
    ];

    spikeOffsets.forEach(([sx, sy, sz, rx, rz]) => {
      const sg = new THREE.Group();
      // Proteína trimérica purificada (espícula solta)
      sg.add(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.48, 10), stemMat));
      for (let k = 0; k < 3; k++) {
        const ka = (k / 3) * Math.PI * 2;
        sg.add(makeSphere(THREE, 0.13, agMat, Math.cos(ka) * 0.11, 0.28, Math.sin(ka) * 0.11, 12));
      }
      sg.position.set(sx, sy, sz);
      sg.rotation.set(rx, 0, rz);
      sg.userData = { baseY: sy, phase: sx + sz };
      spikes.push(sg);
      root.add(sg);
    });

    const adjuvants = [];
    const adjCoords = [
      [-0.55, 0.25, -0.25, 0.26],
      [0.72, 0.35, 0.45, 0.24],
      [-0.12, -0.45, -0.45, 0.22],
      [0.65, -0.82, -0.15, 0.25],
      [-1.35, 0.05, 0.45, 0.21],
      [1.32, 0.48, -0.35, 0.22]
    ];
    adjCoords.forEach(([ax, ay, az, ar]) => {
      const adj = makeSphere(THREE, ar, adjMat, ax, ay, az, 18);
      adj.userData = { baseY: ay, phase: ax * 1.5 };
      adjuvants.push(adj);
      root.add(adj);
    });

    const updater = (t) => {
      spikes.forEach((s) => {
        s.position.y = s.userData.baseY + Math.sin(t * 1.8 + s.userData.phase) * 0.09;
        s.rotation.y += 0.008;
      });
      adjuvants.forEach((a) => {
        a.position.y = a.userData.baseY + Math.cos(t * 1.6 + a.userData.phase) * 0.07;
      });
    };

    return { root, updater };
  }

  function buildVacinaVetor(THREE, root) {
    // Vetor Canarypox geométrico (corpo poxviral facetado alongado) com glicoproteínas vermelhas inseridas
    const vectorMat = makeMat(THREE, { color: 0x0ea5e9, flatShading: true, emissive: 0x0c4a6e });
    const coreMat = makeMat(THREE, { color: 0x6366f1, emissive: 0x312e81, transparent: true, opacity: 0.72 });
    const wireMat = new THREE.LineBasicMaterial({ color: 0x7dd3fc });

    const chassisGeo = new THREE.IcosahedronGeometry(1.18, 0);
    const chassis = new THREE.Mesh(chassisGeo, vectorMat);
    chassis.scale.set(1.42, 0.92, 0.92);

    const wire = new THREE.LineSegments(new THREE.EdgesGeometry(chassisGeo), wireMat);
    wire.scale.set(1.43, 0.93, 0.93);

    // Cassete gênico recombinante interno (DNA do vetor + gene inserido em vermelho)
    const dna = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 10, 28), coreMat);
    dna.rotation.x = Math.PI / 2;

    root.add(chassis, wire, dna);

    // Glicoproteínas vermelhas inseridas de outro patógeno (ex.: raiva/cinomose)
    const stemMat = makeMat(THREE, { color: 0xfca5a5 });
    const gpMat = makeMat(THREE, { color: 0xef4444, emissive: 0x991b1b });
    const gpCount = 24;
    for (let i = 0; i < gpCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / gpCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const nx = Math.sin(phi) * Math.cos(theta);
      const ny = Math.cos(phi);
      const nz = Math.sin(phi) * Math.sin(theta);

      // Ponto na superfície elipsoidal do Canarypox
      const surf = new THREE.Vector3(nx * 1.42, ny * 0.92, nz * 0.92).multiplyScalar(1.06);
      const normal = new THREE.Vector3(nx / 1.42, ny / 0.92, nz / 0.92).normalize();

      const gp = new THREE.Group();
      const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 0.42, 8), stemMat);
      stalk.position.y = 0.21;
      const tip = makeSphere(THREE, 0.135, gpMat, 0, 0.46, 0, 12);
      tip.scale.set(1.2, 0.85, 1.2);
      gp.add(stalk, tip);
      gp.position.copy(surf);
      gp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normal);
      root.add(gp);
    }

    return { root };
  }

  const MODEL_BUILDERS = {
    linfonodo: buildLinfonodo,
    baco: buildBaco,
    fagocito_opson: buildFagocitoOpson,
    mac_poro: buildMacPoro,
    mhc1_cd8: buildMhc1Cd8,
    mhc2_cd4: buildMhc2Cd4,
    celula_nk: buildCelulaNk,
    igg: buildIgg,
    igm: buildIgm,
    iga: buildIga,
    ige: buildIge,
    igd: buildIgd,
    vacina_vvm: buildVacinaVvm,
    vacina_subunidade: buildVacinaSubunidade,
    vacina_vetor: buildVacinaVetor
  };

  function buildSceneContent(THREE, key) {
    const root = new THREE.Group();
    const builder = MODEL_BUILDERS[key];
    if (!builder) return { root };
    return builder(THREE, root) || { root };
  }

  /* -------------------------------------------------------------------------- */
  /* Ciclo de vida mount() + controles interativos                              */
  /* -------------------------------------------------------------------------- */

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
    const defaultDist = options.distance || 5.6;
    let camDist = defaultDist;
    camera.position.set(0, 0.55, camDist);
    camera.lookAt(0, 0, 0);

    // Iluminação 3 pontos + hemisférica para alto contraste anatômico
    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.65);
    const amb = new THREE.AmbientLight(0xdbeafe, 0.5);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
    keyLight.position.set(4.5, 6.5, 5.5);
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.6);
    fillLight.position.set(-5.0, 2.0, 4.0);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.85);
    rimLight.position.set(-4.5, -2.5, -5.0);
    scene.add(hemi, amb, keyLight, fillLight, rimLight);

    const grid = new THREE.GridHelper(10, 12, 0x25446b, 0x162a47);
    grid.position.y = -2.15;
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
      camDist = Math.max(3.0, Math.min(10.0, camDist + (e.deltaY > 0 ? 0.35 : -0.35)));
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
        camDist = Math.max(3.0, Math.min(10.0, camDist + delta));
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

  global.Imuno3D = { MODEL_KEYS, mount, dispose };
})(typeof window !== 'undefined' ? window : globalThis);
