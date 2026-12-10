(function (global) {
  'use strict';

  const MODEL_KEYS = [
    'diplococo', 'estreptococo', 'tetrade', 'sarcina', 'estafilococo',
    'bacilo', 'diplobacilo', 'estreptobacilo', 'cocobacilo',
    'vibriao', 'espirilo', 'espiroqueta',
    'bacteria_anatomia',
    'levedura', 'hifa_septada', 'hifa_cenocitica', 'conidios', 'esporangiosporo',
    'virus_poliedrico', 'virus_helicoidal', 'virus_envelopado', 'bacteriofago'
  ];

  let activeInstance = null;

  function renderFallback(container, message) {
    if (!container) return;
    container.innerHTML =
      '<div style="display:grid;place-items:center;height:100%;min-height:220px;padding:24px;text-align:center;color:#e2e8f0;background:radial-gradient(circle at top,#1e293b,#0f172a);border-radius:12px;">' +
        '<div>' +
          '<div style="font-size:1.5rem;margin-bottom:8px;" aria-hidden="true">🧬</div>' +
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
          if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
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

  function makeMat(THREE, opts) {
    return new THREE.MeshStandardMaterial(Object.assign({
      roughness: 0.34,
      metalness: 0.08
    }, opts));
  }

  function makeSphere(THREE, r, mat, x, y, z) {
    const geo = new THREE.SphereGeometry(r, 24, 24);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x || 0, y || 0, z || 0);
    return mesh;
  }

  function makeCapsule(THREE, r, len, mat) {
    if (typeof THREE.CapsuleGeometry === 'function') {
      return new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 12, 20), mat);
    }
    const g = new THREE.Group();
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 20), mat);
    const top = makeSphere(THREE, r, mat, 0, len / 2, 0);
    const bot = makeSphere(THREE, r, mat, 0, -len / 2, 0);
    g.add(cyl, top, bot);
    return g;
  }

  function buildSpiralCurve(THREE, turns, radius, height, pointsCount) {
    const pts = [];
    const n = pointsCount || 90;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const ang = t * Math.PI * 2 * turns;
      const x = (t - 0.5) * height;
      const y = Math.sin(ang) * radius;
      const z = Math.cos(ang) * radius;
      pts.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.CatmullRomCurve3(pts);
  }

  function buildBacteriaAnatomy(THREE, root) {
    const parts = {};
    const registerPart = (key, obj) => {
      parts[key] = parts[key] || [];
      parts[key].push(obj);
      root.add(obj);
    };

    // Cápsula externa translúcida
    const capsulaMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8, transparent: true, opacity: 0.2, roughness: 0.2, depthWrite: false
    });
    const capsulaMesh = makeCapsule(THREE, 1.08, 2.35, capsulaMat);
    capsulaMesh.rotation.z = Math.PI / 2;
    registerPart('capsula', capsulaMesh);

    // Parede celular (camada laranja)
    const paredeMat = new THREE.MeshStandardMaterial({
      color: 0xf97316, transparent: true, opacity: 0.42, roughness: 0.35, depthWrite: false
    });
    const paredeMesh = makeCapsule(THREE, 0.92, 2.2, paredeMat);
    paredeMesh.rotation.z = Math.PI / 2;
    registerPart('parede', paredeMesh);

    // Membrana celular (camada amarela)
    const membMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15, transparent: true, opacity: 0.55, roughness: 0.3, depthWrite: false
    });
    const membMesh = makeCapsule(THREE, 0.78, 2.05, membMat);
    membMesh.rotation.z = Math.PI / 2;
    registerPart('membrana', membMesh);

    // Nucleoide (DNA circular emaranhado)
    const nucPts = [];
    for (let i = 0; i <= 140; i++) {
      const t = (i / 140) * Math.PI * 2 * 5;
      nucPts.push(new THREE.Vector3(
        Math.sin(t * 0.6) * 0.65,
        Math.cos(t * 1.3) * 0.32,
        Math.sin(t * 1.9 + 1) * 0.32
      ));
    }
    const nucGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(nucPts, true), 150, 0.055, 10, true);
    const nucMesh = new THREE.Mesh(nucGeo, makeMat(THREE, { color: 0x6366f1, emissive: 0x1e1b4b }));
    registerPart('nucleoide', nucMesh);

    // Plasmídeo (anel independente)
    const plasMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.045, 12, 32),
      makeMat(THREE, { color: 0xec4899, emissive: 0x500724 })
    );
    plasMesh.position.set(0.82, 0.25, 0.22);
    plasMesh.rotation.set(0.6, 0.4, 0);
    registerPart('plasmideo', plasMesh);

    // Ribossomos (pontinhos)
    const ribGroup = new THREE.Group();
    const ribMat = makeMat(THREE, { color: 0x10b981, emissive: 0x064e3b });
    const ribGeo = new THREE.SphereGeometry(0.065, 10, 10);
    const ribCoords = [
      [-0.7, 0.35, 0.2], [-0.4, -0.35, 0.3], [-0.9, -0.1, -0.25],
      [0.15, 0.42, -0.22], [0.45, -0.38, 0.25], [0.95, -0.18, -0.2],
      [-0.2, 0.28, -0.38], [0.6, 0.34, 0.3], [-0.55, -0.2, -0.35],
      [0.2, -0.4, -0.28], [1.05, 0.1, 0.15], [-1.02, 0.12, 0.28]
    ];
    ribCoords.forEach(c => {
      const m = new THREE.Mesh(ribGeo, ribMat);
      m.position.set(c[0], c[1], c[2]);
      ribGroup.add(m);
    });
    registerPart('ribossomos', ribGroup);

    // Endosporo (bunker interno dourado)
    const endoMat = makeMat(THREE, { color: 0xf59e0b, emissive: 0x78350f, metalness: 0.35, roughness: 0.25 });
    const endoMesh = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 20), endoMat);
    endoMesh.scale.set(1.25, 0.88, 0.88);
    endoMesh.position.set(-0.85, -0.04, 0);
    registerPart('endosporo', endoMesh);

    // Fímbrias / Pili (velcro ao redor)
    const fimbGroup = new THREE.Group();
    const fimbMat = makeMat(THREE, { color: 0xfde047 });
    const fimbGeo = new THREE.CylinderGeometry(0.018, 0.024, 0.42, 6);
    for (let i = 0; i < 28; i++) {
      const theta = (i / 28) * Math.PI * 2;
      const x = ((i % 7) - 3) * 0.32;
      const mesh = new THREE.Mesh(fimbGeo, fimbMat);
      const rBase = 1.05;
      const ny = Math.cos(theta), nz = Math.sin(theta);
      mesh.position.set(x, ny * (rBase + 0.12), nz * (rBase + 0.12));
      mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, ny, nz));
      fimbGroup.add(mesh);
    }
    registerPart('fimbrias', fimbGroup);

    // Flagelo ondulando
    const flagMat = makeMat(THREE, { color: 0x3b82f6, emissive: 0x1d4ed8 });
    const flagCurve = buildSpiralCurve(THREE, 2.2, 0.25, 2.4, 50);
    const flagMesh = new THREE.Mesh(new THREE.TubeGeometry(flagCurve, 60, 0.055, 10, false), flagMat);
    flagMesh.position.set(3.25, 0, 0);
    registerPart('flagelo', flagMesh);

    return { parts, flagMesh };
  }

  function buildSceneContent(THREE, key) {
    const root = new THREE.Group();
    let updater = null;
    let partHighlighter = null;

    const cocciMat = makeMat(THREE, { color: 0x8b5cf6, emissive: 0x2e1065 });
    const rodMat = makeMat(THREE, { color: 0xf43f5e, emissive: 0x4c0519 });
    const spiralMat = makeMat(THREE, { color: 0x14b8a6, emissive: 0x042f2e });

    if (key === 'diplococo') {
      root.add(makeSphere(THREE, 0.72, cocciMat, -0.64, 0, 0));
      root.add(makeSphere(THREE, 0.72, cocciMat, 0.64, 0, 0));
    } else if (key === 'estreptococo') {
      for (let i = 0; i < 7; i++) {
        const t = i - 3;
        root.add(makeSphere(THREE, 0.42, cocciMat, t * 0.7, Math.sin(t * 0.7) * 0.45, Math.cos(t * 0.5) * 0.2));
      }
    } else if (key === 'tetrade') {
      const offs = [[-0.56, 0.56], [0.56, 0.56], [-0.56, -0.56], [0.56, -0.56]];
      offs.forEach(o => root.add(makeSphere(THREE, 0.58, cocciMat, o[0], o[1], 0)));
    } else if (key === 'sarcina') {
      const d = 0.52;
      [-d, d].forEach(x => [-d, d].forEach(y => [-d, d].forEach(z => {
        root.add(makeSphere(THREE, 0.52, cocciMat, x, y, z));
      })));
    } else if (key === 'estafilococo') {
      const coords = [
        [0, 0, 0], [0.7, 0.2, 0.1], [-0.7, 0.25, -0.15], [0.15, 0.72, 0.2],
        [-0.2, -0.7, 0.2], [0.25, 0.1, 0.72], [-0.25, -0.15, -0.7],
        [0.65, -0.55, 0.25], [-0.65, -0.45, 0.3], [0.55, 0.65, -0.35],
        [-0.55, 0.6, 0.4], [0.1, -0.55, -0.55], [0.9, -0.1, -0.4],
        [-0.95, 0.05, 0.2], [0.35, 0.95, -0.1], [-0.35, -0.95, -0.1],
        [0.5, -0.2, 0.65], [-0.45, 0.3, -0.65]
      ];
      coords.forEach(c => root.add(makeSphere(THREE, 0.42, cocciMat, c[0], c[1], c[2])));
    } else if (key === 'bacilo') {
      const m = makeCapsule(THREE, 0.58, 1.75, rodMat);
      m.rotation.z = Math.PI / 2;
      root.add(m);
    } else if (key === 'diplobacilo') {
      [-1.08, 1.08].forEach(x => {
        const m = makeCapsule(THREE, 0.46, 1.15, rodMat);
        m.rotation.z = Math.PI / 2;
        m.position.x = x;
        root.add(m);
      });
    } else if (key === 'estreptobacilo') {
      for (let i = 0; i < 4; i++) {
        const m = makeCapsule(THREE, 0.34, 0.75, rodMat);
        m.rotation.z = Math.PI / 2 + Math.sin(i * 0.9) * 0.18;
        m.position.set((i - 1.5) * 1.45, Math.sin(i * 0.9) * 0.16, 0);
        root.add(m);
      }
    } else if (key === 'cocobacilo') {
      const m = makeCapsule(THREE, 0.68, 0.55, rodMat);
      m.rotation.z = Math.PI / 2;
      root.add(m);
    } else if (key === 'vibriao') {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-1.1, -0.35, 0),
        new THREE.Vector3(0, 0.45, 0),
        new THREE.Vector3(1.1, -0.35, 0)
      ]);
      root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 36, 0.38, 18, false), spiralMat));
      root.add(makeSphere(THREE, 0.38, spiralMat, -1.1, -0.35, 0));
      root.add(makeSphere(THREE, 0.38, spiralMat, 1.1, -0.35, 0));
    } else if (key === 'espirilo') {
      const curve = buildSpiralCurve(THREE, 2.2, 0.52, 3.2, 60);
      root.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 70, 0.24, 16, false), spiralMat));
    } else if (key === 'espiroqueta') {
      const curve = buildSpiralCurve(THREE, 7, 0.34, 4.4, 140);
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 150, 0.14, 12, false), spiralMat);
      root.add(mesh);
      updater = (t) => { mesh.rotation.x = t * 1.8; };
    } else if (key === 'bacteria_anatomia') {
      const res = buildBacteriaAnatomy(THREE, root);
      root.scale.setScalar(0.88);
      updater = (t) => {
        res.flagMesh.rotation.x = t * 4.2;
      };
      partHighlighter = (activeKey) => {
        Object.entries(res.parts).forEach(([pKey, list]) => {
          const isTarget = !activeKey || activeKey === 'todas' || pKey === activeKey;
          list.forEach(obj => {
            obj.traverse(ch => {
              if (!ch.isMesh || !ch.material) return;
              if (ch.material._origOpacity === undefined) ch.material._origOpacity = ch.material.opacity;
              if (activeKey && activeKey !== 'todas') {
                if (pKey === activeKey) {
                  ch.material.opacity = Math.max(0.75, ch.material._origOpacity);
                  ch.material.transparent = ch.material._origOpacity < 0.75;
                  if (ch.material.emissive) ch.material.emissiveIntensity = 1.6;
                } else {
                  ch.material.transparent = true;
                  ch.material.opacity = 0.14;
                  if (ch.material.emissive) ch.material.emissiveIntensity = 0.3;
                }
              } else {
                ch.material.opacity = ch.material._origOpacity;
                ch.material.transparent = ch.material._origOpacity < 1;
                if (ch.material.emissive) ch.material.emissiveIntensity = 1.0;
              }
            });
          });
        });
      };
    } else if (key === 'levedura') {
      const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.72, roughness: 0.25 });
      const nucMat = makeMat(THREE, { color: 0x7c3aed, emissive: 0x3b0764 });
      const mainCell = makeSphere(THREE, 0.95, bodyMat, 0, -0.35, 0);
      mainCell.scale.set(0.95, 1.25, 0.95);
      const gemula = makeSphere(THREE, 0.52, bodyMat, 0.22, 1.05, 0);
      gemula.scale.set(0.95, 1.15, 0.95);
      const septo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.055, 10, 28), makeMat(THREE, { color: 0xfef08a }));
      septo.position.set(0.14, 0.62, 0);
      septo.rotation.x = Math.PI / 2;
      septo.rotation.y = -0.2;
      const nuc1 = makeSphere(THREE, 0.32, nucMat, 0, -0.35, 0);
      const nuc2 = makeSphere(THREE, 0.18, nucMat, 0.22, 1.05, 0);
      const scar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.08, 18), makeMat(THREE, { color: 0x84cc16 }));
      scar.position.set(0, -1.52, 0);
      root.add(mainCell, gemula, septo, nuc1, nuc2, scar);
    } else if (key === 'hifa_septada' || key === 'hifa_cenocitica') {
      const tubeMat = new THREE.MeshPhysicalMaterial({ color: 0x84cc16, transparent: true, opacity: 0.45, roughness: 0.3, depthWrite: false });
      const nucMat = makeMat(THREE, { color: 0x2563eb, emissive: 0x1e3a8a });
      const mainTube = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 4.2, 20), tubeMat);
      mainTube.rotation.z = Math.PI / 2;
      const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 1.6, 18), tubeMat);
      branch.position.set(0.4, 0.72, 0);
      branch.rotation.z = -0.55;
      root.add(mainTube, branch);

      if (key === 'hifa_septada') {
        const sepMat = makeMat(THREE, { color: 0xfacc15 });
        [-1.05, 0, 1.05].forEach(x => {
          const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.06, 20), sepMat);
          ring.rotation.z = Math.PI / 2;
          ring.position.x = x;
          root.add(ring);
        });
        [-1.55, -0.52, 0.52, 1.55].forEach(x => root.add(makeSphere(THREE, 0.16, nucMat, x, 0, 0)));
        root.add(makeSphere(THREE, 0.14, nucMat, 0.65, 1.0, 0));
      } else {
        for (let i = -3; i <= 3; i++) {
          root.add(makeSphere(THREE, 0.13, nucMat, i * 0.54, (i % 2) * 0.12, ((i + 1) % 2) * 0.1));
        }
        root.add(makeSphere(THREE, 0.12, nucMat, 0.35, 0.68, 0.05));
        root.add(makeSphere(THREE, 0.12, nucMat, 0.68, 1.1, -0.05));
      }
    } else if (key === 'conidios') {
      const stalkMat = makeMat(THREE, { color: 0x14b8a6 });
      const sporeMat = makeMat(THREE, { color: 0xf472b6, emissive: 0x831843 });
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 3.2, 16), stalkMat);
      base.rotation.z = Math.PI / 2;
      base.position.y = -1.4;
      const conidioforo = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.0, 16), stalkMat);
      conidioforo.position.y = -0.35;
      const vesicula = makeSphere(THREE, 0.38, stalkMat, 0, 0.72, 0);
      root.add(base, conidioforo, vesicula);

      for (let i = 0; i < 11; i++) {
        const ang = ((i / 10) - 0.5) * Math.PI * 1.15;
        const dx = Math.sin(ang), dy = Math.cos(ang);
        const fialide = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.35, 8), makeMat(THREE, { color: 0x34d399 }));
        fialide.position.set(dx * 0.52, 0.72 + dy * 0.52, 0);
        fialide.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx, dy, 0));
        root.add(fialide);
        for (let k = 1; k <= 3; k++) {
          const dist = 0.72 + k * 0.24;
          root.add(makeSphere(THREE, 0.1, sporeMat, dx * dist, 0.72 + dy * dist, (k % 2 ? 0.06 : -0.06)));
        }
      }
    } else if (key === 'esporangiosporo') {
      const stalkMat = makeMat(THREE, { color: 0x60a5fa });
      const sacMat = new THREE.MeshPhysicalMaterial({ color: 0x86efac, transparent: true, opacity: 0.36, roughness: 0.2, depthWrite: false });
      const sporeMat = makeMat(THREE, { color: 0x06b6d4, emissive: 0x164e63 });
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 3.2, 14), stalkMat);
      base.rotation.z = Math.PI / 2;
      base.position.y = -1.3;
      const haste = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 1.9, 14), stalkMat);
      haste.position.y = -0.35;
      const sac = makeSphere(THREE, 0.85, sacMat, 0, 0.85, 0);
      root.add(base, haste, sac);
      for (let i = 0; i < 24; i++) {
        const phi = Math.acos(1 - 2 * (i + 0.5) / 24);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const rr = 0.35 + (i % 3) * 0.14;
        root.add(makeSphere(THREE, 0.11, sporeMat,
          rr * Math.sin(phi) * Math.cos(theta),
          0.85 + rr * Math.cos(phi),
          rr * Math.sin(phi) * Math.sin(theta)
        ));
      }
    } else if (key === 'virus_poliedrico') {
      const capMat = makeMat(THREE, { color: 0x10b981, flatShading: true, emissive: 0x064e3b });
      const ico = new THREE.Mesh(new THREE.IcosahedronGeometry(1.25, 0), capMat);
      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.27, 0)),
        new THREE.LineBasicMaterial({ color: 0xa7f3d0 })
      );
      root.add(ico, wire);
      const geo = new THREE.SphereGeometry(0.11, 10, 10);
      const spMat = makeMat(THREE, { color: 0x34d399 });
      const posAttr = ico.geometry.attributes.position;
      for (let i = 0; i < posAttr.count; i += 3) {
        const s = new THREE.Mesh(geo, spMat);
        s.position.set(posAttr.getX(i), posAttr.getY(i), posAttr.getZ(i));
        root.add(s);
      }
    } else if (key === 'virus_helicoidal') {
      const cylMat = new THREE.MeshPhysicalMaterial({ color: 0x6366f1, transparent: true, opacity: 0.35, roughness: 0.3, depthWrite: false });
      const cyl = makeCapsule(THREE, 0.72, 2.2, cylMat);
      const helix = buildSpiralCurve(THREE, 5, 0.42, 2.2, 120);
      const rna = new THREE.Mesh(new THREE.TubeGeometry(helix, 120, 0.1, 10, false), makeMat(THREE, { color: 0xf43f5e, emissive: 0x881337 }));
      rna.rotation.z = Math.PI / 2;
      root.add(cyl, rna);
    } else if (key === 'virus_envelopado') {
      const env = makeSphere(THREE, 1.05, makeMat(THREE, { color: 0x64748b, roughness: 0.55 }), 0, 0, 0);
      const spMat = makeMat(THREE, { color: 0xef4444, emissive: 0x7f1d1d });
      root.add(env);
      const nSpikes = 28;
      for (let i = 0; i < nSpikes; i++) {
        const phi = Math.acos(1 - 2 * (i + 0.5) / nSpikes);
        const theta = Math.PI * (1 + Math.sqrt(5)) * i;
        const dir = new THREE.Vector3(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta));
        const g = new THREE.Group();
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8), spMat);
        stem.position.y = 1.24;
        const head = makeSphere(THREE, 0.13, spMat, 0, 1.46, 0);
        g.add(stem, head);
        g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        root.add(g);
      }
    } else if (key === 'bacteriofago') {
      const phageMat = makeMat(THREE, { color: 0x38bdf8, flatShading: true, emissive: 0x0c4a6e });
      const legMat = makeMat(THREE, { color: 0xa78bfa, emissive: 0x4c1d95 });
      const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.76, 0), phageMat);
      head.position.y = 1.15;
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.16, 12), legMat);
      collar.position.y = 0.42;
      const sheath = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 1.15, 14), phageMat);
      sheath.position.y = -0.2;
      const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 0.14, 6), legMat);
      basePlate.position.y = -0.82;
      root.add(head, collar, sheath, basePlate);

      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const dx = Math.cos(ang), dz = Math.sin(ang);
        const legCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(dx * 0.35, -0.82, dz * 0.35),
          new THREE.Vector3(dx * 1.15, -0.25, dz * 1.15),
          new THREE.Vector3(dx * 1.65, -1.38, dz * 1.65)
        ]);
        root.add(new THREE.Mesh(new THREE.TubeGeometry(legCurve, 16, 0.045, 8, false), legMat));
      }
    }

    return { root, updater, partHighlighter };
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
    const defaultDist = options.distance || 5.4;
    let camDist = defaultDist;
    camera.position.set(0, 0.55, camDist);
    camera.lookAt(0, 0, 0);

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.65);
    const amb = new THREE.AmbientLight(0xdbeafe, 0.55);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.25);
    keyLight.position.set(4.5, 6.5, 5.5);
    const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    fillLight.position.set(-5.0, 2.0, 4.0);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.85);
    rimLight.position.set(-5, -2.5, -4.5);
    scene.add(hemi, amb, keyLight, fillLight, rimLight);

    const grid = new THREE.GridHelper(10, 12, 0x25446b, 0x162a47);
    grid.position.y = -2.0;
    scene.add(grid);

    const built = buildSceneContent(THREE, modelKey);
    scene.add(built.root);
    if (options.highlight && built.partHighlighter) built.partHighlighter(options.highlight);

    let dragging = false;
    let lastX = 0, lastY = 0;
    let autoSpin = !(global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches);
    let wheelZoomEnabled = !!options.captureWheel;
    const dom = renderer.domElement;

    // Toggle discreto para evitar sequestro acidental do scroll da página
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
      if (dom.setPointerCapture) try { dom.setPointerCapture(e.pointerId); } catch (_) {}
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
      camDist = Math.max(3.1, Math.min(9.5, camDist + (e.deltaY > 0 ? 0.35 : -0.35)));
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

    let t0 = performance.now();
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
      zoom: (delta) => {
        camDist = Math.max(3.1, Math.min(9.5, camDist + delta));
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

  global.Agentes3D = { MODEL_KEYS, mount, dispose };
})(window);
