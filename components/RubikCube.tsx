"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/**
 * A clean rotating cube in the site's own theme — dark ink, paper
 * and volt lime — inspired by the Rubik's cube game in the repo,
 * but rebuilt from scratch with modern Three.js.
 *
 * 3×3 rounded cubies with gaps, a slow auto-rotate, drag to spin,
 * and a gentle layer twist every few seconds, just like a real cube.
 * No rainbow colours: every face is a shade from the site palette.
 * Pauses off-screen / when the tab is hidden, and stays still
 * (no auto-rotate, no twists) for prefers-reduced-motion.
 */

// Site palette — keep the cube in theme, not Rubik's rainbow.
const FACE_COLORS: Record<string, number> = {
  px: 0xa3e635, // volt
  nx: 0x65a30d, // volt dark
  py: 0xf2f1ea, // paper
  ny: 0x9a9a94, // muted
  pz: 0xd9f99d, // light volt
  nz: 0x3f3f46, // zinc
};
const INNER = 0x121214; // coal — the inside faces of each cubie

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// Fallback cube shown when the browser can't start WebGL at all (GPU off,
// driver blocked, graphics process crashed). Pure CSS, same palette as the
// 3D cube, so the hero never renders a black box for any visitor.
const VOLT = "#a3e635";
const VOLT_DARK = "#65a30d";
const VOLT_LIGHT = "#d9f99d";
const PAPER = "#f2f1ea";
const MUTED = "#9a9a94";
const ZINC = "#3f3f46";
const FALLBACK_FACES: { face: string; cells: string[] }[] = [
  { face: "front", cells: [VOLT, VOLT_LIGHT, VOLT, VOLT_DARK, VOLT, VOLT_LIGHT, VOLT, VOLT, VOLT_DARK] },
  { face: "top", cells: [PAPER, MUTED, PAPER, PAPER, PAPER, MUTED, MUTED, PAPER, PAPER] },
  { face: "right", cells: [VOLT_LIGHT, VOLT, VOLT_LIGHT, VOLT_LIGHT, VOLT_DARK, VOLT_LIGHT, VOLT, VOLT_LIGHT, VOLT_LIGHT] },
  { face: "back", cells: [ZINC, MUTED, ZINC, MUTED, ZINC, ZINC, ZINC, MUTED, ZINC] },
  { face: "left", cells: [VOLT_DARK, VOLT, VOLT_DARK, VOLT_DARK, VOLT_LIGHT, VOLT_DARK, VOLT, VOLT_DARK, VOLT_DARK] },
  { face: "bottom", cells: [MUTED, ZINC, MUTED, ZINC, MUTED, MUTED, ZINC, MUTED, ZINC] },
];

export default function RubikCube({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const size = mount.clientWidth || 420;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    // Far enough back (and the group scaled down) that the cube's
    // corners never clip the canvas edge, even mid-twist. Pulled back a
    // little further, and looking slightly below centre, so the plate
    // under the cube fits in the frame with room to spare.
    camera.position.set(5, 4, 9);
    camera.lookAt(0, -0.4, 0);

    // Creating the renderer throws when the browser can't start WebGL
    // (GPU off, driver blocked, graphics process crashed). Catch it and
    // show the CSS fallback instead of leaving a black box.
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    mount.appendChild(renderer.domElement);

    // Soft studio lighting, plus a volt rim light for the theme glow.
    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(5, 8, 6);
    // The key light casts the cube's shadow onto the plate below.
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -4;
    key.shadow.camera.right = 4;
    key.shadow.camera.top = 4;
    key.shadow.camera.bottom = -4;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 30;
    key.shadow.bias = -0.0005;
    scene.add(key);
    const rim = new THREE.PointLight(0xa3e635, 18, 20);
    rim.position.set(-5, -2, -4);
    scene.add(rim);

    // The cube: 27 rounded cubies, 0.96 wide with a 0.06 gap.
    const group = new THREE.Group();
    group.scale.setScalar(0.82);
    group.rotation.set(0.35, -0.6, 0);
    scene.add(group);

    const geo = new RoundedBoxGeometry(0.96, 0.96, 0.96, 4, 0.09);
    const cubies: THREE.Mesh[] = [];
    const cubieMaterial = (x: number, y: number, z: number) => {
      const mat = (face: string | null, color: number) =>
        new THREE.MeshStandardMaterial({
          color: face ? color : INNER,
          roughness: 0.32,
          metalness: 0.12,
        });
      // BoxGeometry material order: +x, -x, +y, -y, +z, -z
      return [
        mat(x === 1 ? "px" : null, FACE_COLORS.px),
        mat(x === -1 ? "nx" : null, FACE_COLORS.nx),
        mat(y === 1 ? "py" : null, FACE_COLORS.py),
        mat(y === -1 ? "ny" : null, FACE_COLORS.ny),
        mat(z === 1 ? "pz" : null, FACE_COLORS.pz),
        mat(z === -1 ? "nz" : null, FACE_COLORS.nz),
      ];
    };
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const cubie = new THREE.Mesh(geo, cubieMaterial(x, y, z));
          cubie.position.set(x * 1.02, y * 1.02, z * 1.02);
          cubie.castShadow = true;
          cubie.userData.home = new THREE.Vector3(x, y, z);
          group.add(cubie);
          cubies.push(cubie);
        }
      }
    }

    // The plate: a flat disc platform under the cube, in the site theme —
    // dark zinc top with a thin volt rim — that catches the cube's real
    // shadow as it spins and twists. It sits flat like a tabletop (seen at
    // an angle), not a circle behind the cube, so it reads as a base.
    const plateGeo = new THREE.CylinderGeometry(2.1, 2.1, 0.12, 64);
    const plate = new THREE.Mesh(
      plateGeo,
      new THREE.MeshStandardMaterial({ color: 0x1e1e22, roughness: 0.55, metalness: 0.25 })
    );
    plate.position.y = -2.36;
    plate.receiveShadow = true;
    scene.add(plate);

    // Thin volt rim ring around the plate's top edge.
    const rimGeo = new THREE.TorusGeometry(2.1, 0.035, 12, 96);
    const rimRing = new THREE.Mesh(
      rimGeo,
      new THREE.MeshStandardMaterial({
        color: 0xa3e635,
        emissive: 0xa3e635,
        emissiveIntensity: 0.9,
        roughness: 0.4,
        metalness: 0.1,
      })
    );
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = -2.3;
    scene.add(rimRing);

    // Interaction: drag to spin, with a little inertia.
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velX = 0;
    let velY = 0;
    let targetRotY = -0.6;
    let targetRotX = 0.35;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      mount.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotY += dx * 0.008;
      targetRotX += dy * 0.008;
      targetRotX = Math.max(-1.1, Math.min(1.1, targetRotX));
      velY = dx * 0.008;
      velX = dy * 0.008;
    };
    const onUp = () => {
      dragging = false;
      mount.style.cursor = "grab";
    };
    mount.style.cursor = "grab";
    mount.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    // Layer twist: every few seconds, turn one layer 90°, like the game.
    let twist: {
      pivot: THREE.Object3D;
      axis: THREE.Vector3;
      angle: number;
      t: number;
      members: THREE.Mesh[];
    } | null = null;
    let nextTwistAt = performance.now() + 2600;
    const startTwist = () => {
      if (reduced) return;
      const axes: Array<"x" | "y" | "z"> = ["x", "y", "z"];
      const axisName = axes[Math.floor(Math.random() * 3)];
      const layer = [-1, 0, 1][Math.floor(Math.random() * 3)];
      const dir = Math.random() < 0.5 ? 1 : -1;
      const axis = new THREE.Vector3(
        axisName === "x" ? 1 : 0,
        axisName === "y" ? 1 : 0,
        axisName === "z" ? 1 : 0
      );
      const pivot = new THREE.Object3D();
      group.add(pivot);
      const members = cubies.filter(
        (c) => Math.round(c.position[axisName]) === layer
      );
      for (const m of members) pivot.attach(m);
      twist = { pivot, axis, angle: (Math.PI / 2) * dir, t: 0, members };
    };
    const finishTwist = () => {
      if (!twist) return;
      // Bake the twist into the cubies, then put them back in the group.
      twist.pivot.updateMatrixWorld(true);
      for (const m of twist.members) group.attach(m);
      group.remove(twist.pivot);
      twist = null;
      nextTwistAt = performance.now() + 3200 + Math.random() * 1800;
    };

    let raf = 0;
    let visible = true;
    let last = performance.now();
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(mount);

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      if (!reduced) {
        if (!dragging) {
          targetRotY += dt * 0.18; // slow auto-rotate
          targetRotY += velY;
          targetRotX += velX;
          velX *= 0.94;
          velY *= 0.94;
        }
        if (!twist && now > nextTwistAt) startTwist();
        if (twist) {
          twist.t += dt / 0.9;
          const k = easeInOut(Math.min(twist.t, 1));
          twist.pivot.setRotationFromAxisAngle(twist.axis, twist.angle * k);
          if (twist.t >= 1) finishTwist();
        }
      }
      group.rotation.y += (targetRotY - group.rotation.y) * 0.08;
      group.rotation.x += (targetRotX - group.rotation.x) * 0.08;
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    const onResize = () => {
      const s = mount.clientWidth || 420;
      renderer.setSize(s, s);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      mount.removeEventListener("pointerdown", onDown);
      geo.dispose();
      plateGeo.dispose();
      rimGeo.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (webglFailed) {
    return (
      <div
        aria-hidden
        className={`relative aspect-square w-full ${className}`}
      >
        <div className="cube-fallback">
          <div className="cube-fallback-scene">
            <div className="cube-fallback-cube">
              {FALLBACK_FACES.map(({ face, cells }) => (
                <div
                  key={face}
                  className={`cube-fallback-face cube-fallback-face--${face}`}
                >
                  {cells.map((color, i) => (
                    <span
                      key={i}
                      className="cube-fallback-cell"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div className="cube-fallback-plate">
            <div className="cube-fallback-shadow" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-hidden
      className={`relative aspect-square w-full ${className}`}
    />
  );
}
