import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const Background3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060709); // Deep dark futuristic space
    scene.fog = new THREE.FogExp2(0x060709, 0.0035); // Crisp fog spanning long depth

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 16);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);
    } catch (err) {
      console.warn("WebGL initialization failed:", err);
      return;
    }

    // --- Dynamic Multi-Tier Atmospheric Lighting ---
    const ambientLight = new THREE.AmbientLight(0xf4f0e8, 0.9);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xc75d38, 3.8);
    mainLight.position.set(15, 25, 20);
    scene.add(mainLight);

    // Dynamic point lights spanning the depth of the long scrollable page
    const cyanPoint = new THREE.PointLight(0x38bdf8, 4.5, 70);
    cyanPoint.position.set(-16, 10, 14);
    scene.add(cyanPoint);

    const sagePoint = new THREE.PointLight(0x5c6b4e, 4.0, 70);
    sagePoint.position.set(16, -30, 12);
    scene.add(sagePoint);

    const terracottaPoint = new THREE.PointLight(0xc75d38, 4.5, 70);
    terracottaPoint.position.set(-16, -80, 14);
    scene.add(terracottaPoint);

    const cyanPointMid = new THREE.PointLight(0x38bdf8, 4.5, 70);
    cyanPointMid.position.set(16, -130, 12);
    scene.add(cyanPointMid);

    const sagePointBottom = new THREE.PointLight(0x5c6b4e, 4.0, 70);
    sagePointBottom.position.set(-16, -180, 14);
    scene.add(sagePointBottom);

    // --- Materials Palette ---
    const matBotMetal = new THREE.MeshStandardMaterial({
      color: 0x1e222d,
      roughness: 0.2,
      metalness: 0.8,
    });
    const matTerracotta = new THREE.MeshStandardMaterial({
      color: 0xc75d38,
      emissive: 0xc75d38,
      emissiveIntensity: 0.85,
      roughness: 0.2,
    });
    const matSage = new THREE.MeshStandardMaterial({
      color: 0x5c6b4e,
      emissive: 0x7e8f70,
      emissiveIntensity: 0.75,
      roughness: 0.2,
    });
    const matCyan = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.95,
    });
    const matGold = new THREE.MeshStandardMaterial({
      color: 0xc4b49e,
      emissive: 0xc4b49e,
      emissiveIntensity: 0.8,
      roughness: 0.2,
    });
    const matGlassOrb = new THREE.MeshPhysicalMaterial({
      color: 0x222736,
      metalness: 0.15,
      roughness: 0.05,
      transmission: 0.92,
      thickness: 1.2,
      transparent: true,
      opacity: 0.85,
    });
    const matWireframeGold = new THREE.MeshStandardMaterial({
      color: 0xc4b49e,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    });
    const matWireframeCyan = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const matWireframeTerracotta = new THREE.MeshStandardMaterial({
      color: 0xc75d38,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });

    // ==========================================
    // 1. FUTURISTIC SPATIAL GRID TERRAIN FLOOR (Tracks Camera Scroll)
    // ==========================================
    const gridGroup = new THREE.Group();
    const gridFloor = new THREE.GridHelper(180, 90, 0xc75d38, 0x262b3a);
    gridFloor.position.y = -18;
    gridGroup.add(gridFloor);

    const gridCeil = new THREE.GridHelper(180, 90, 0x5c6b4e, 0x1e2332);
    gridCeil.position.y = 18;
    gridGroup.add(gridCeil);

    scene.add(gridGroup);

    // Array to track animated items safely in animation frame loop
    const animatedItems: { mesh: THREE.Object3D; rotX: number; rotY: number; rotZ: number }[] = [];

    // ==========================================
    // 2. CONTINUOUS 3D LIGHT TRAILS SPANNING ENTIRE PAGE DEPTH
    // ==========================================
    const curve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-18, 20, -6),
      new THREE.Vector3(-8, 0, -4),
      new THREE.Vector3(8, -25, -6),
      new THREE.Vector3(-10, -50, -8),
      new THREE.Vector3(14, -75, -10),
      new THREE.Vector3(-12, -100, -8),
      new THREE.Vector3(10, -125, -6),
      new THREE.Vector3(-14, -150, -10),
      new THREE.Vector3(12, -185, -12),
      new THREE.Vector3(-8, -210, -8),
    ]);

    const tubeGeo1 = new THREE.TubeGeometry(curve1, 200, 0.12, 8, false);
    const tubeMat1 = new THREE.MeshBasicMaterial({
      color: 0xc75d38,
      transparent: true,
      opacity: 0.65,
      wireframe: true,
    });
    const lightTrail1 = new THREE.Mesh(tubeGeo1, tubeMat1);
    scene.add(lightTrail1);

    const curve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(18, 20, -8),
      new THREE.Vector3(6, -12, -5),
      new THREE.Vector3(-8, -35, -7),
      new THREE.Vector3(10, -60, -6),
      new THREE.Vector3(-14, -85, -12),
      new THREE.Vector3(12, -110, -7),
      new THREE.Vector3(-10, -135, -9),
      new THREE.Vector3(14, -160, -6),
      new THREE.Vector3(-12, -190, -10),
      new THREE.Vector3(10, -215, -7),
    ]);

    const tubeGeo2 = new THREE.TubeGeometry(curve2, 200, 0.12, 8, false);
    const tubeMat2 = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.65,
      wireframe: true,
    });
    const lightTrail2 = new THREE.Mesh(tubeGeo2, tubeMat2);
    scene.add(lightTrail2);

    // Energy Light Pulse Spheres on Trails
    const pulseGeo = new THREE.SphereGeometry(0.45, 16, 16);
    const pulseMesh1 = new THREE.Mesh(pulseGeo, matTerracotta);
    const pulseMesh2 = new THREE.Mesh(pulseGeo, matCyan);
    scene.add(pulseMesh1);
    scene.add(pulseMesh2);

    // ==========================================
    // 3. CUTE CS COMPANION BOT (Hovering 3D Robot in Hero Station)
    // ==========================================
    const botGroup = new THREE.Group();

    // Head
    const headGeo = new THREE.BoxGeometry(1.5, 1.2, 1.2);
    const botHead = new THREE.Mesh(headGeo, matBotMetal);
    botHead.position.y = 1.35;
    botGroup.add(botHead);

    // Visor
    const visorGeo = new THREE.PlaneGeometry(1.2, 0.65);
    const visorMat = new THREE.MeshBasicMaterial({ color: 0x07080a });
    const visor = new THREE.Mesh(visorGeo, visorMat);
    visor.position.set(0, 1.35, 0.61);
    botGroup.add(visor);

    // Glowing Eyes
    const eyeGeo = new THREE.SphereGeometry(0.14, 16, 16);
    const eyeLeft = new THREE.Mesh(eyeGeo, matTerracotta);
    const eyeRight = new THREE.Mesh(eyeGeo, matTerracotta);
    eyeLeft.position.set(-0.3, 1.37, 0.63);
    eyeRight.position.set(0.3, 1.37, 0.63);
    botGroup.add(eyeLeft);
    botGroup.add(eyeRight);

    // Antenna & Pulsing Tip
    const antRodGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.55, 8);
    const antRod = new THREE.Mesh(antRodGeo, matBotMetal);
    antRod.position.set(0, 2.15, 0);
    botGroup.add(antRod);

    const antTipGeo = new THREE.SphereGeometry(0.12, 16, 16);
    const antTip = new THREE.Mesh(antTipGeo, matSage);
    antTip.position.set(0, 2.48, 0);
    botGroup.add(antTip);

    // Torso & Chest Core
    const torsoGeo = new THREE.BoxGeometry(1.7, 1.7, 1.3);
    const botTorso = new THREE.Mesh(torsoGeo, matBotMetal);
    botTorso.position.y = -0.1;
    botGroup.add(botTorso);

    const chestCoreGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.12, 6);
    chestCoreGeo.rotateX(Math.PI / 2);
    const chestCore = new THREE.Mesh(chestCoreGeo, matCyan);
    chestCore.position.set(0, 0.1, 0.66);
    botGroup.add(chestCore);

    // Floating Arms
    const armGeo = new THREE.CapsuleGeometry(0.2, 0.75, 8, 16);
    const armLeft = new THREE.Mesh(armGeo, matBotMetal);
    const armRight = new THREE.Mesh(armGeo, matBotMetal);
    armLeft.position.set(-1.25, -0.1, 0);
    armRight.position.set(1.25, -0.1, 0);
    armLeft.rotation.z = 0.25;
    armRight.rotation.z = -0.25;
    botGroup.add(armLeft);
    botGroup.add(armRight);

    botGroup.position.set(6.8, 3.2, -3);
    botGroup.rotation.y = -0.3;
    scene.add(botGroup);

    // ==========================================
    // 4. FLOATING 3D OBJECTS DISTRIBUTED ALL THE WAY DOWN THE PAGE
    // ==========================================
    const objectsGroup = new THREE.Group();

    // Helper: Add Glass Orb
    const addOrb = (x: number, y: number, z: number, radius: number, coreMat: THREE.Material) => {
      const orb = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 32), matGlassOrb);
      orb.position.set(x, y, z);
      objectsGroup.add(orb);

      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(radius * 0.4, 1), coreMat);
      core.position.set(x, y, z);
      objectsGroup.add(core);

      animatedItems.push({ mesh: core, rotX: 0.01, rotY: 0.015, rotZ: 0 });
    };

    // Hero Station (y ~ 4)
    addOrb(-7.5, 4.8, -5, 2.0, matTerracotta);

    // Opportunities Station (y ~ -12)
    addOrb(8.2, -10.5, -6, 1.8, matSage);
    const octaMesh = new THREE.Mesh(new THREE.OctahedronGeometry(2.2, 0), matWireframeTerracotta);
    octaMesh.position.set(-8.0, -12.5, -6);
    objectsGroup.add(octaMesh);
    animatedItems.push({ mesh: octaMesh, rotX: 0.008, rotY: 0.012, rotZ: 0.005 });

    // About / Profile Station (y ~ -28)
    const cpuGroup = new THREE.Group();
    const cpuBase = new THREE.Mesh(new THREE.BoxGeometry(3.5, 3.5, 0.3), matBotMetal);
    const cpuPlate = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.2, 0.4), matTerracotta);
    cpuGroup.add(cpuBase);
    cpuGroup.add(cpuPlate);

    const pinGeo = new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8);
    for (let i = -1.4; i <= 1.4; i += 0.55) {
      const pinT = new THREE.Mesh(pinGeo, matSage);
      const pinB = new THREE.Mesh(pinGeo, matSage);
      pinT.position.set(i, 1.65, 0);
      pinB.position.set(i, -1.65, 0);
      cpuGroup.add(pinT);
      cpuGroup.add(pinB);
    }
    cpuGroup.position.set(-8.5, -28, -6);
    cpuGroup.rotation.set(0.5, 0.6, -0.2);
    objectsGroup.add(cpuGroup);
    animatedItems.push({ mesh: cpuGroup, rotX: 0, rotY: 0.008, rotZ: 0 });

    addOrb(7.8, -32, -5, 1.9, matGold);

    // Skills Station (y ~ -50)
    addOrb(-7.8, -48, -6, 1.9, matCyan);

    const serverGroup = new THREE.Group();
    const serverBody = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.8, 2.0), matBotMetal);
    serverGroup.add(serverBody);
    const ledGeo = new THREE.SphereGeometry(0.08, 12, 12);
    for (let r = -1.8; r <= 1.8; r += 0.7) {
      for (let c = -0.8; c <= 0.8; c += 0.5) {
        const led = new THREE.Mesh(ledGeo, Math.random() > 0.5 ? matCyan : matTerracotta);
        led.position.set(c, r, 1.02);
        serverGroup.add(led);
      }
    }
    serverGroup.position.set(8.5, -52, -7);
    serverGroup.rotation.set(0.2, -0.5, 0.1);
    objectsGroup.add(serverGroup);
    animatedItems.push({ mesh: serverGroup, rotX: 0.004, rotY: -0.006, rotZ: 0 });

    // Projects Station (y ~ -75)
    addOrb(7.5, -72, -5, 1.7, matTerracotta);
    const dodecMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(2.8, 0), matWireframeGold);
    dodecMesh.position.set(-8.2, -76, -7);
    objectsGroup.add(dodecMesh);
    animatedItems.push({ mesh: dodecMesh, rotX: 0.006, rotY: 0.01, rotZ: 0.004 });

    // Experience Station (y ~ -100)
    addOrb(-7.2, -98, -6, 1.8, matSage);
    const icosaMesh = new THREE.Mesh(new THREE.IcosahedronGeometry(2.5, 0), matWireframeCyan);
    icosaMesh.position.set(8.0, -102, -6);
    objectsGroup.add(icosaMesh);
    animatedItems.push({ mesh: icosaMesh, rotX: 0.008, rotY: 0.007, rotZ: 0.003 });

    // Education Station (y ~ -125)
    addOrb(7.8, -122, -5, 2.0, matCyan);
    const torusMesh = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.5, 16, 50), matTerracotta);
    torusMesh.position.set(-7.8, -128, -6);
    objectsGroup.add(torusMesh);
    animatedItems.push({ mesh: torusMesh, rotX: 0.012, rotY: 0.008, rotZ: 0.005 });

    // Certifications Station (y ~ -155)
    addOrb(-7.5, -152, -6, 1.8, matGold);
    const cubeWire = new THREE.Mesh(new THREE.BoxGeometry(3.2, 3.2, 3.2), matWireframeTerracotta);
    cubeWire.position.set(8.2, -158, -6);
    objectsGroup.add(cubeWire);
    animatedItems.push({ mesh: cubeWire, rotX: 0.007, rotY: 0.009, rotZ: 0.004 });

    // Contact & Footer Station (y ~ -185)
    addOrb(-7.2, -182, -6, 2.0, matSage);
    addOrb(7.8, -190, -5, 2.2, matCyan);
    const endOcta = new THREE.Mesh(new THREE.OctahedronGeometry(3.0, 1), matWireframeGold);
    endOcta.position.set(0, -200, -8);
    objectsGroup.add(endOcta);
    animatedItems.push({ mesh: endOcta, rotX: 0.005, rotY: 0.012, rotZ: 0.006 });

    scene.add(objectsGroup);

    // ==========================================
    // 5. EXTRACTED 3D CODE SYNTAX MARKS ALONG ENTIRE PAGE DEPTH
    // ==========================================
    const codeGroup = new THREE.Group();

    const createSyntaxSymbol = (str: string, colorHex: number) => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = 'transparent';
        ctx.fillRect(0, 0, 256, 256);
        ctx.font = 'bold 170px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#FFFFFF';
        ctx.fillText(str, 128, 128);
      }
      const texture = new THREE.CanvasTexture(canvas);
      texture.needsUpdate = true;

      const geo = new THREE.PlaneGeometry(2.8, 2.8);
      const mat = new THREE.MeshStandardMaterial({
        map: texture,
        transparent: true,
        side: THREE.DoubleSide,
        color: colorHex,
        emissive: colorHex,
        emissiveIntensity: 0.8,
      });
      return new THREE.Mesh(geo, mat);
    };

    const syntaxList = [
      { str: '{', col: 0xc75d38, x: -6.5, y: 2.2, z: -4 },
      { str: '}', col: 0xc75d38, x: -4.8, y: 1.5, z: -5.5 },
      { str: '</>', col: 0x38bdf8, x: 7.5, y: -1.8, z: -5 },
      { str: '[ ]', col: 0x5c6b4e, x: -7.5, y: -18, z: -5 },
      { str: '01', col: 0xc4b49e, x: 8.0, y: -38, z: -6 },
      { str: '{ }', col: 0xc75d38, x: -7.0, y: -58, z: -5 },
      { str: 'SQL', col: 0x38bdf8, x: 7.2, y: -78, z: -5 },
      { str: 'API', col: 0x5c6b4e, x: -7.5, y: -102, z: -5 },
      { str: 'JAVA', col: 0xc75d38, x: 7.5, y: -128, z: -6 },
      { str: 'PY', col: 0x38bdf8, x: -7.0, y: -155, z: -5 },
      { str: '2026', col: 0xc4b49e, x: 7.2, y: -185, z: -5 },
    ];

    syntaxList.forEach((s) => {
      const mesh = createSyntaxSymbol(s.str, s.col);
      mesh.position.set(s.x, s.y, s.z);
      codeGroup.add(mesh);
      animatedItems.push({ mesh, rotX: 0, rotY: 0.005, rotZ: 0 });
    });

    scene.add(codeGroup);

    // ==========================================
    // 6. CONTINUOUS HIGH-DENSITY VOLUMETRIC PARTICLE FIELD (SPANS +40 to -240)
    // ==========================================
    const particleCount = 2200;
    const particleGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const palette = [
      new THREE.Color(0xc75d38),
      new THREE.Color(0x5c6b4e),
      new THREE.Color(0xc4b49e),
      new THREE.Color(0x38bdf8),
    ];

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 60;
      positions[i * 3 + 1] = Math.random() * 280 - 240; // Spans y: +40 down to -240
      positions[i * 3 + 2] = (Math.random() - 0.5) * 40;

      const col = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.28,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ==========================================
    // MOUSE & SCROLL SPRING DYNAMICS
    // ==========================================
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollY = 0;
    let targetScrollY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        targetMouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // ==========================================
    // ANIMATION RENDER LOOP (60 FPS CONTINUOUS)
    // ==========================================
    const clock = new THREE.Clock();
    let animId: number;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const elapsedTime = clock.getElapsedTime();

      // Smooth spring dynamics
      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;
      scrollY += (targetScrollY - scrollY) * 0.08;

      // Compute normalized scroll ratio for smooth camera mapping down full page
      const maxScrollHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollRatio = scrollY / maxScrollHeight;
      const targetCameraY = -scrollRatio * 195;

      // 1. Camera Multi-Axis Parallax Motion
      camera.position.y += (targetCameraY + mouseY * 1.4 - camera.position.y) * 0.08;
      camera.position.x += (mouseX * 2.0 - camera.position.x) * 0.08;
      camera.rotation.z = mouseX * 0.025; // Subtle tilt roll
      camera.lookAt(mouseX * 0.7, camera.position.y, 0);

      // 2. Spatial Grid Floor Moves With Camera (Always Visible Under Content!)
      gridGroup.position.y = camera.position.y;
      gridGroup.position.z = (elapsedTime * 2.5) % 2.5;

      // 3. Light Trail Energy Pulse Motion
      const t1 = (elapsedTime * 0.12) % 1;
      const t2 = (elapsedTime * 0.10 + 0.5) % 1;
      pulseMesh1.position.copy(curve1.getPointAt(t1));
      pulseMesh2.position.copy(curve2.getPointAt(t2));

      // 4. Companion Bot Hover & Head Tracking (Hero Station)
      botGroup.position.y = 3.2 + Math.sin(elapsedTime * 1.8) * 0.4;
      botHead.rotation.y = mouseX * 0.7 - 0.3;
      botHead.rotation.x = mouseY * 0.4;

      // 5. Rotate all registered 3D objects & polyhedra safely
      animatedItems.forEach((item) => {
        if (item.rotX) item.mesh.rotation.x += item.rotX;
        if (item.rotY) item.mesh.rotation.y += item.rotY;
        if (item.rotZ) item.mesh.rotation.z += item.rotZ;
      });

      // 6. Volumetric Particle System Drift
      particles.rotation.y = elapsedTime * 0.02;
      particles.rotation.x = Math.sin(elapsedTime * 0.015) * 0.03;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (renderer && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      if (renderer) {
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-0 w-full h-full overflow-hidden"
      aria-hidden="true"
    />
  );
};
