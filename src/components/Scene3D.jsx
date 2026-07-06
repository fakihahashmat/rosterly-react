import React, { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * A small, self-contained 3D scene: a rotating wireframe icosahedron with
 * glowing nodes at each vertex. Sits behind the hero ID card as a visual
 * metaphor for a connected network of AI agents.
 */
export default function Scene3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = mount.clientWidth || 400;
    const height = mount.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    // Wireframe shape — the "network"
    const geometry = new THREE.IcosahedronGeometry(2.1, 1);
    const material = new THREE.MeshBasicMaterial({
      color: 0x5b5bf0,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Nodes at unique vertices — the "agents"
    const nodeGroup = new THREE.Group();
    const nodeGeo = new THREE.SphereGeometry(0.07, 10, 10);
    const nodeMat = new THREE.MeshBasicMaterial({ color: 0xe8b04b });
    const positions = geometry.attributes.position;
    const seen = new Set();
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const node = new THREE.Mesh(nodeGeo, nodeMat);
      node.position.set(x, y, z);
      nodeGroup.add(node);
    }
    scene.add(nodeGroup);

    let frameId;
    const animate = () => {
      mesh.rotation.y += 0.0035;
      mesh.rotation.x += 0.0014;
      nodeGroup.rotation.y += 0.0035;
      nodeGroup.rotation.x += 0.0014;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      animate();
    }

    const handleResize = () => {
      const w = mount.clientWidth || 400;
      const h = mount.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} style={{ width: "100%", height: "100%" }} aria-hidden="true" />;
}
