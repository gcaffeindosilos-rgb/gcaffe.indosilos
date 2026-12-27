import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { SVGRenderer } from 'three/addons/renderers/SVGRenderer.js';

export default function ThreeSilo() {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const truckCueRef = useRef(null);
  const outletCueRef = useRef(null);
  const [useSvgRenderer, setUseSvgRenderer] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || (!useSvgRenderer && !canvas)) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
    camera.position.set(5.25, 3.09, 6.75);
    camera.lookAt(0, 2.05, 0);
    const logoTexture = new THREE.TextureLoader().load(
      '/Indo-Silos-Logo.png',
      undefined,
      undefined,
      (error) => console.error('Failed to load the silo logo texture.', error)
    );
    logoTexture.colorSpace = THREE.SRGBColorSpace;

    let renderer;
    if (useSvgRenderer) {
      renderer = new SVGRenderer();
      renderer.setQuality('high');
      renderer.setPrecision(2);
      renderer.setClearColor(0xeeece7, 0);
      renderer.domElement.style.backgroundColor = 'transparent';
      renderer.domElement.classList.add('silo-svg-renderer');
      renderer.domElement.setAttribute('role', 'img');
      renderer.domElement.setAttribute('aria-label', 'Interactive industrial grain silo model');
      stage.appendChild(renderer.domElement);
    } else {
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
      } catch (error) {
        console.error('WebGL is unavailable; using the SVG-rendered silo.', error);
        setUseSvgRenderer(true);
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
    }

    if (useSvgRenderer) {
      scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    } else {
      scene.add(new THREE.HemisphereLight(0xcfe7ff, 0x17283a, 2.1));
    }
    const key = new THREE.DirectionalLight(0xffffff, useSvgRenderer ? 1.2 : 3.2);
    key.position.set(5, 10, 7);
    key.castShadow = true;
    scene.add(key);
    const rim = new THREE.PointLight(0xe89b67, useSvgRenderer ? 8 : 42, 20);
    rim.position.set(-5, 5, -4);
    scene.add(rim);

    const steel = useSvgRenderer
      ? new THREE.MeshBasicMaterial({ color: 0x75899d, transparent: true, depthWrite: false })
      : new THREE.MeshStandardMaterial({
        color: 0xaebdca,
        metalness: 0.78,
        roughness: 0.29,
        transparent: true,
        depthWrite: false
      });
    const steelDark = useSvgRenderer
      ? new THREE.MeshBasicMaterial({ color: 0x526a7f })
      : new THREE.MeshStandardMaterial({ color: 0x526a7f, metalness: 0.7, roughness: 0.35 });
    const roofMat = useSvgRenderer
      ? new THREE.MeshBasicMaterial({ color: 0xc3cdd5, side: THREE.DoubleSide })
      : new THREE.MeshStandardMaterial({ color: 0xd2dce4, metalness: 0.72, roughness: 0.28, side: THREE.DoubleSide });
    const accent = useSvgRenderer
      ? new THREE.MeshBasicMaterial({ color: 0xe89b67 })
      : new THREE.MeshStandardMaterial({ color: 0xe89b67, metalness: 0.45, roughness: 0.35 });
    const dark = useSvgRenderer
      ? new THREE.MeshBasicMaterial({ color: 0x233b50 })
      : new THREE.MeshStandardMaterial({ color: 0x233b50, metalness: 0.7, roughness: 0.35 });

    const createSilo = () => {
      const silo = new THREE.Group();
      const radialSegments = useSvgRenderer ? 32 : 64;
      const add = (geometry, material, x, y, z) => {
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(x, y, z);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        silo.add(mesh);
        return mesh;
      };

      add(new THREE.CylinderGeometry(1.48, 1.48, 4.25, radialSegments), steel, 0, 3.05, 0);
      add(new THREE.CylinderGeometry(1.58, 1.68, 0.18, radialSegments), steelDark, 0, 0.88, 0);
      add(new THREE.ConeGeometry(1.52, 0.78, radialSegments), roofMat, 0, 5.56, 0);
      [1.15, 1.85, 2.55, 3.25, 3.95, 4.65].forEach((y) => {
        const ring = add(
          new THREE.TorusGeometry(1.49, 0.045, 6, useSvgRenderer ? 36 : 80),
          steelDark,
          0,
          y,
          0
        );
        ring.rotation.x = Math.PI / 2;
      });

      const ribCount = useSvgRenderer ? 16 : 24;
      for (let i = 0; i < ribCount; i++) {
        const angle = (i / ribCount) * Math.PI * 2;
        const rib = add(
          new THREE.BoxGeometry(0.035, 4.12, 0.055),
          roofMat,
          Math.sin(angle) * 1.48,
          3.05,
          Math.cos(angle) * 1.48
        );
        rib.rotation.y = angle;
      }

      for (let y = 1.25; y < 5.1; y += 0.22) {
        add(new THREE.BoxGeometry(0.58, 0.035, 0.045), accent, 0.95, y, 1.15);
      }
      for (const x of [0.69, 1.21]) {
        add(new THREE.BoxGeometry(0.045, 3.9, 0.045), dark, x, 3.15, 1.15);
      }

      for (const x of [-0.85, 0.85]) {
        for (const z of [-0.25, 0.25]) {
          add(new THREE.BoxGeometry(0.075, 0.44, 0.075), steelDark, x, 5.72, z);
        }
      }
      add(new THREE.BoxGeometry(2.2, 0.08, 0.78), steelDark, 0, 5.95, 0);
      add(new THREE.BoxGeometry(2.2, 0.2, 0.38), steel, 0, 6.09, 0);
      for (const z of [-0.43, 0.43]) {
        add(new THREE.BoxGeometry(2.2, 0.04, 0.04), roofMat, 0, 6.17, z);
        for (const x of [-0.9, 0, 0.9]) {
          add(new THREE.BoxGeometry(0.04, 0.2, 0.04), steelDark, x, 6.07, z);
        }
      }
      return silo;
    };

    const silo = new THREE.Group();
    scene.add(silo);
    const mainSilo = createSilo();
    mainSilo.scale.set(1.5, 1, 1.5);
    mainSilo.position.y = -0.925;
    silo.add(mainSilo);
    for (let i = 0; i < 4; i++) {
      const siloLogo = new THREE.Mesh(
        new THREE.CylinderGeometry(1.515, 1.515, 0.34, 32, 1, true, 0.34, 0.64),
        new THREE.MeshBasicMaterial({
          map: logoTexture,
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false
        })
      );
      siloLogo.position.y = 3.05;
      siloLogo.rotation.y = (i * Math.PI) / 2;
      mainSilo.add(siloLogo);
    }

    const addPart = (parent, geometry, material, x, y, z) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    };
    const fillMaterial = useSvgRenderer
      ? new THREE.MeshBasicMaterial({ color: 0xc79542 })
      : new THREE.MeshStandardMaterial({ color: 0xc79542, roughness: 0.82 });
    const storedGrainGroup = new THREE.Group();
    storedGrainGroup.position.y = 0.95;
    mainSilo.add(storedGrainGroup);
    addPart(
      storedGrainGroup,
      new THREE.CylinderGeometry(1.2, 1.2, 3.8, 32),
      fillMaterial,
      0,
      1.9,
      0
    );

    const outletGroup = new THREE.Group();
    outletGroup.position.set(0, 1.7, 1.48);
    mainSilo.add(outletGroup);
    const outletPlate = addPart(
      outletGroup,
      new THREE.BoxGeometry(0.95, 0.95, 0.12),
      roofMat,
      0,
      0,
      0.04
    );
    outletPlate.renderOrder = 10;
    const outletOpening = addPart(
      outletGroup,
      new THREE.CylinderGeometry(0.29, 0.29, 0.06, 32),
      dark,
      0,
      0,
      0.13
    );
    outletOpening.rotation.x = Math.PI / 2;
    outletOpening.renderOrder = 11;
    const outletFlange = addPart(
      outletGroup,
      new THREE.TorusGeometry(0.34, 0.055, 8, 32),
      roofMat,
      0,
      0,
      0.17
    );
    outletFlange.renderOrder = 12;
    const outletHinge = addPart(
      outletGroup,
      new THREE.CylinderGeometry(0.04, 0.04, 0.22, 12),
      steelDark,
      -0.33,
      0,
      0.19
    );
    outletHinge.renderOrder = 13;
    const outletDoor = new THREE.Group();
    outletDoor.position.set(-0.33, 0, 0.19);
    outletGroup.add(outletDoor);
    const doorPanel = addPart(
      outletDoor,
      new THREE.CylinderGeometry(0.285, 0.285, 0.055, 32),
      roofMat,
      0.33,
      0,
      0.035
    );
    doorPanel.rotation.x = Math.PI / 2;
    doorPanel.renderOrder = 14;
    const doorHandle = addPart(
      outletDoor,
      new THREE.SphereGeometry(0.055, 12, 8),
      steelDark,
      0.33,
      0,
      0.085
    );
    doorHandle.renderOrder = 15;
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2;
      const bolt = addPart(
        outletGroup,
        new THREE.SphereGeometry(0.025, 8, 6),
        dark,
        Math.cos(angle) * 0.34,
        Math.sin(angle) * 0.34,
        0.18
      );
      bolt.renderOrder = 13;
    }

    const outletTarget = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.12, 24),
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        colorWrite: false,
        depthWrite: false
      })
    );
    outletTarget.position.z = 0.14;
    outletTarget.rotation.x = Math.PI / 2;
    outletGroup.add(outletTarget);

    const truckGroup = new THREE.Group();
    truckGroup.position.set(-4.25, 0.12, 1.75);
    scene.add(truckGroup);
    const truckGold = useSvgRenderer
      ? new THREE.MeshBasicMaterial({ color: 0xc79542 })
      : new THREE.MeshStandardMaterial({ color: 0xd2a64b, metalness: 0.48, roughness: 0.4 });
    const tires = useSvgRenderer
      ? new THREE.MeshBasicMaterial({ color: 0x263342 })
      : new THREE.MeshStandardMaterial({ color: 0x263342, roughness: 0.9 });
    const truckFrame = addPart(truckGroup, new THREE.BoxGeometry(2.6, 0.2, 0.92), dark, -0.05, 0.48, 0);
    truckFrame.castShadow = true;
    truckFrame.receiveShadow = true;

    const cargoBed = addPart(truckGroup, new THREE.BoxGeometry(1.5, 0.62, 1.02), truckGold, -0.55, 0.94, 0);
    cargoBed.castShadow = true;
    cargoBed.receiveShadow = true;
    addPart(
      truckGroup,
      new THREE.SphereGeometry(1, 16, 10),
      fillMaterial,
      -0.55,
      1.28,
      0
    ).scale.set(0.57, 0.15, 0.38);

    const cab = addPart(truckGroup, new THREE.BoxGeometry(0.78, 1.02, 0.96), steelDark, 0.78, 0.88, 0);
    cab.castShadow = true;
    cab.receiveShadow = true;
    addPart(truckGroup, new THREE.BoxGeometry(0.05, 0.38, 0.68), dark, 1.18, 1.08, 0);
    for (const z of [-0.49, 0.49]) {
      addPart(truckGroup, new THREE.BoxGeometry(0.42, 0.38, 0.035), dark, 0.78, 1.12, z);
    }
    addPart(truckGroup, new THREE.BoxGeometry(0.88, 0.12, 1.02), steel, 0.75, 1.42, 0);
    addPart(truckGroup, new THREE.BoxGeometry(0.16, 0.16, 1.02), steelDark, 1.28, 0.38, 0);

    for (const x of [-0.9, -0.15, 0.82]) {
      for (const z of [-0.55, 0.55]) {
        const wheel = addPart(
          truckGroup,
          new THREE.CylinderGeometry(0.33, 0.33, 0.2, 16),
          tires,
          x,
          0.34,
          z
        );
        wheel.rotation.x = Math.PI / 2;
        const hub = addPart(
          truckGroup,
          new THREE.CylinderGeometry(0.16, 0.16, 0.21, 12),
          steel,
          x,
          0.34,
          z
        );
        hub.rotation.x = Math.PI / 2;
      }
    }

    const outletGrainCount = useSvgRenderer ? 24 : 72;
    const outletGrainGeometry = new THREE.SphereGeometry(1, useSvgRenderer ? 6 : 8, useSvgRenderer ? 4 : 6);
    let outletGrainMesh = null;
    const outletGrainObjects = [];
    if (!useSvgRenderer) {
      outletGrainMesh = new THREE.InstancedMesh(
        outletGrainGeometry,
        new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.86,
          depthTest: false,
          depthWrite: false
        }),
        outletGrainCount
      );
      outletGrainMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      outletGrainMesh.visible = false;
      outletGrainMesh.renderOrder = 10;
      mainSilo.add(outletGrainMesh);
    }

    const outletGrainData = [];
    for (let i = 0; i < outletGrainCount; i++) {
      const size = 0.08 + Math.random() * 0.04;
      const color = new THREE.Color().setHSL(0.08 + Math.random() * 0.045, 0.6, 0.35 + Math.random() * 0.25);
      outletGrainData.push({
        driftX: (Math.random() - 0.5) * 0.42,
        driftZ: (Math.random() - 0.5) * 0.32,
        color,
        size
      });

      if (useSvgRenderer) {
        const grainObject = new THREE.Mesh(
          outletGrainGeometry,
          new THREE.MeshBasicMaterial({ color, depthTest: false, depthWrite: false })
        );
        grainObject.visible = false;
        grainObject.renderOrder = 10;
        mainSilo.add(grainObject);
        outletGrainObjects.push(grainObject);
      } else {
        outletGrainMesh.setColorAt(i, color);
      }
    }
    if (outletGrainMesh) outletGrainMesh.instanceColor.needsUpdate = true;

    const transferCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.55, 1.48, 1.75),
      new THREE.Vector3(-3.85, 1.72, 2.05),
      new THREE.Vector3(-3.05, 2.25, 2.2),
      new THREE.Vector3(-2.2, 3.45, 2.1),
      new THREE.Vector3(-1.2, 4.45, 1.55),
      new THREE.Vector3(-0.15, 5.08, 0.15),
      new THREE.Vector3(0, 4.35, 0)
    ]);
    const pipeMaterial = useSvgRenderer
      ? new THREE.MeshBasicMaterial({ color: 0x9cadbd, transparent: true, opacity: 0.55, depthWrite: false })
      : new THREE.MeshStandardMaterial({
        color: 0x9cadbd,
        metalness: 0.72,
        roughness: 0.3,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      });
    const pipeSegments = 80;
    const pipeRadialSegments = 12;
    const pipeGeometry = new THREE.TubeGeometry(
      transferCurve,
      pipeSegments,
      0.16,
      pipeRadialSegments,
      false
    );
    pipeGeometry.setDrawRange(0, 0);
    const transferPipe = new THREE.Mesh(pipeGeometry, pipeMaterial);
    transferPipe.renderOrder = 5;
    scene.add(transferPipe);

    let transferGrainMesh = null;
    const transferGrainObjects = [];
    if (!useSvgRenderer) {
      transferGrainMesh = new THREE.InstancedMesh(
        outletGrainGeometry,
        outletGrainMesh.material,
        outletGrainCount
      );
      transferGrainMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      transferGrainMesh.visible = false;
      transferGrainMesh.renderOrder = 10;
      scene.add(transferGrainMesh);
      outletGrainData.forEach((grain, i) => transferGrainMesh.setColorAt(i, grain.color));
      transferGrainMesh.instanceColor.needsUpdate = true;
    } else {
      outletGrainData.forEach((grain) => {
        const grainObject = new THREE.Mesh(
          outletGrainGeometry,
          new THREE.MeshBasicMaterial({ color: grain.color, depthTest: false, depthWrite: false })
        );
        grainObject.visible = false;
        grainObject.renderOrder = 10;
        scene.add(grainObject);
        transferGrainObjects.push(grainObject);
      });
    }

    let pointerX = 0;
    let rotationOffset = 0;
    let scrollTarget = 0;
    let hoverTarget = 0;
    let scrollProgress = 0;
    let siloRotation = 0;
    let truckHovered = false;
    let outletHovered = false;
    let storedGrainLevel = 0.08;
    let pipeProgress = 0;
    let drawnPipeSegments = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const resize = () => {
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (event) => {
      const rect = stage.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.35;
      pointer.set(
        ((event.clientX - rect.left) / rect.width) * 2 - 1,
        -((event.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointer, camera);
      truckHovered = raycaster.intersectObjects(truckGroup.children, true).length > 0;
      outletHovered = raycaster.intersectObject(outletTarget, true).length > 0;
      stage.style.cursor = truckHovered || outletHovered ? 'pointer' : '';
    };
    const onPointerEnter = () => { hoverTarget = 1; };
    const onPointerLeave = () => {
      hoverTarget = 0;
      pointerX = 0;
      truckHovered = false;
      outletHovered = false;
      stage.style.cursor = '';
    };
    const onScroll = () => {
      const hero = stage.closest('.hero-3d');
      const track = hero && hero.parentElement;
      const top = track ? track.getBoundingClientRect().top + window.scrollY : 0;
      const range = track ? Math.max(1, (track.offsetHeight - hero.offsetHeight) * 0.75) : window.innerHeight;
      scrollTarget = Math.max(0, Math.min(1, (window.scrollY - top) / range));
    };
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerenter', onPointerEnter);
    stage.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const clock = new THREE.Clock();
    let frame;
    let lastSvgRender = 0;
    let previousTime = 0;
    const outletGrainTransform = new THREE.Object3D();
    const cueWorldPosition = new THREE.Vector3();
    const outletFaceNormal = new THREE.Vector3();
    const outletToCamera = new THREE.Vector3();
    const cameraWorldPosition = new THREE.Vector3();
    const truckCueOffset = new THREE.Vector3(-0.55, 1.15, 0.1);
    const outletCueOffset = new THREE.Vector3(0, 0, 0);
    const updateCuePosition = (cue, parent, offset, visible, rotation = 0) => {
      if (!cue) return;
      if (!visible) {
        cue.style.visibility = 'hidden';
        return;
      }

      cueWorldPosition.copy(offset);
      parent.localToWorld(cueWorldPosition);
      cueWorldPosition.project(camera);
      if (cueWorldPosition.z < -1 || cueWorldPosition.z > 1) {
        cue.style.visibility = 'hidden';
        return;
      }

      const x = ((cueWorldPosition.x + 1) / 2) * stage.clientWidth;
      const y = ((1 - cueWorldPosition.y) / 2) * stage.clientHeight;
      cue.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%) rotate(${rotation}rad)`;
      cue.style.visibility = 'visible';
    };
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const deltaTime = Math.min(time - previousTime, 0.05);
      previousTime = time;
      const interactionHovered = outletHovered || truckHovered;
      if (!interactionHovered) {
        siloRotation += deltaTime * 0.04;
        rotationOffset += (pointerX + scrollProgress * 1.35 - rotationOffset) * 0.025;
      }
      pipeProgress = truckHovered
        ? Math.min(pipeProgress + deltaTime / 0.85, 1)
        : Math.max(pipeProgress - deltaTime / 0.75, 0);
      const visiblePipeSegments = Math.floor(pipeProgress * pipeSegments);
      if (visiblePipeSegments !== drawnPipeSegments) {
        pipeGeometry.setDrawRange(0, visiblePipeSegments * pipeRadialSegments * 6);
        drawnPipeSegments = visiblePipeSegments;
      }
      transferPipe.visible = visiblePipeSegments > 0;
      const intakeFlowActive = truckHovered && pipeProgress >= 0.98;
      const doorTarget = outletHovered ? -Math.PI / 2 : 0;
      outletDoor.rotation.y += (doorTarget - outletDoor.rotation.y) * Math.min(deltaTime * 6, 1);
      const outletFlowActive = outletHovered && outletDoor.rotation.y < -0.55 && storedGrainLevel > 0;
      const progressTarget = Math.max(scrollTarget, hoverTarget);
      scrollProgress += (progressTarget - scrollProgress) * 0.022;
      silo.rotation.y = siloRotation + rotationOffset;
      silo.position.y = Math.sin(time * 0.8) * 0.045 - scrollProgress * 0.18;
      const siloScale = 1 - scrollProgress * 0.1;
      silo.scale.setScalar(siloScale);
      steel.opacity = 1 - scrollProgress * 0.5;
      if (outletFlowActive) {
        storedGrainLevel = Math.max(storedGrainLevel - deltaTime / 30, 0);
      } else if (intakeFlowActive) {
        storedGrainLevel = Math.min(storedGrainLevel + deltaTime / 30, 1);
      }
      storedGrainGroup.scale.y = storedGrainLevel;

      if (transferGrainMesh) transferGrainMesh.visible = intakeFlowActive;
      transferGrainObjects.forEach((grainObject) => { grainObject.visible = intakeFlowActive; });
      if (intakeFlowActive) {
        outletGrainData.forEach((grain, i) => {
          const travel = (time * 0.18 + i / outletGrainCount) % 1;
          let point;
          if (travel < 0.86) {
            point = transferCurve.getPointAt(travel / 0.86);
          } else {
            const insideProgress = (travel - 0.86) / 0.14;
            point = new THREE.Vector3(
              grain.driftX * insideProgress,
              4.35 - insideProgress * 0.9,
              grain.driftZ * insideProgress
            );
          }

          if (transferGrainMesh) {
            outletGrainTransform.position.copy(point);
            outletGrainTransform.scale.set(grain.size * 1.35, grain.size * 0.75, grain.size * 0.75);
            outletGrainTransform.rotation.y = time * 0.8 + i;
            outletGrainTransform.updateMatrix();
            transferGrainMesh.setMatrixAt(i, outletGrainTransform.matrix);
          } else {
            const grainObject = transferGrainObjects[i];
            grainObject.position.copy(point);
            grainObject.scale.set(grain.size * 1.35, grain.size * 0.75, grain.size * 0.75);
            grainObject.rotation.y = time * 0.8 + i;
          }
        });
        if (transferGrainMesh) transferGrainMesh.instanceMatrix.needsUpdate = true;
      }

      if (outletGrainMesh) outletGrainMesh.visible = outletFlowActive;
      outletGrainObjects.forEach((grainObject) => { grainObject.visible = outletFlowActive; });
      if (outletFlowActive) {
        outletGrainData.forEach((grain, i) => {
          const travel = (time * 0.2 + i / outletGrainCount) % 1;
          let point;
          if (travel < 0.62) {
            const progress = travel / 0.62;
            point = new THREE.Vector3(
              grain.driftX * 0.2,
              1.7 + grain.driftZ * 0.15,
              1.42 + progress * 0.7
            );
          } else {
            const dischargeProgress = (travel - 0.62) / 0.38;
            point = new THREE.Vector3(
              grain.driftX * dischargeProgress,
              1.7 - dischargeProgress * 0.9,
              2.12 + dischargeProgress * 0.25 + grain.driftZ * dischargeProgress
            );
          }

          if (outletGrainMesh) {
            outletGrainTransform.position.copy(point);
            outletGrainTransform.scale.set(grain.size * 1.35, grain.size * 0.75, grain.size * 0.75);
            outletGrainTransform.rotation.y = time * 0.8 + i;
            outletGrainTransform.updateMatrix();
            outletGrainMesh.setMatrixAt(i, outletGrainTransform.matrix);
          } else {
            const grainObject = outletGrainObjects[i];
            grainObject.position.copy(point);
            grainObject.scale.set(grain.size * 1.35, grain.size * 0.75, grain.size * 0.75);
            grainObject.rotation.y = time * 0.8 + i;
          }
        });
        if (outletGrainMesh) outletGrainMesh.instanceMatrix.needsUpdate = true;
      }

      camera.position.x = 5.25 + Math.sin(scrollProgress * Math.PI) * 0.6;
      camera.position.y = 3.09 - scrollProgress * 0.28;
      camera.lookAt(0, 2.05, 0);
      scene.updateMatrixWorld(true);
      camera.updateMatrixWorld();
      updateCuePosition(truckCueRef.current, truckGroup, truckCueOffset, !truckHovered);
      doorPanel.getWorldPosition(cueWorldPosition);
      outletFaceNormal.set(0, 1, 0).transformDirection(doorPanel.matrixWorld);
      camera.getWorldPosition(cameraWorldPosition);
      const outletFacesCamera = outletFaceNormal.dot(
        outletToCamera.subVectors(cameraWorldPosition, cueWorldPosition).normalize()
      ) > 0.12;
      updateCuePosition(
        outletCueRef.current,
        doorPanel,
        outletCueOffset,
        outletFacesCamera,
        silo.rotation.y + outletDoor.rotation.y
      );
      if (!useSvgRenderer || time - lastSvgRender >= 1 / 24) {
        renderer.render(scene, camera);
        lastSvgRender = time;
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerenter', onPointerEnter);
      stage.removeEventListener('pointerleave', onPointerLeave);
      if (useSvgRenderer && stage.contains(renderer.domElement)) {
        stage.removeChild(renderer.domElement);
      } else if (!useSvgRenderer) {
        renderer.dispose();
      }
      logoTexture.dispose();
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) object.material.forEach((material) => material.dispose());
          else object.material.dispose();
        }
      });
    };
  }, [useSvgRenderer]);

  return (
    <div className="silo-stage" ref={stageRef}>
      <div className="silo-glow" />
      {!useSvgRenderer && (
        <canvas ref={canvasRef} aria-label="Interactive 3D industrial grain silo model" />
      )}
      <span className="silo-hotspot-cue" ref={truckCueRef} aria-hidden="true">👆</span>
      <span className="silo-hotspot-cue" ref={outletCueRef} aria-hidden="true">👆</span>
    </div>
  );
}
