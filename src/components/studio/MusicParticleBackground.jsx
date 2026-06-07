import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function MusicParticleBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 1000);
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Particles
    const count = 280;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3]     = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      velocities[i * 3]     = (Math.random() - 0.5) * 0.003;
      velocities[i * 3 + 1] = (Math.random() - 0.5) * 0.003 + 0.001;
      velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.002;

      sizes[i] = Math.random() * 4 + 1.5;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    // Waveform bar geometry — small thin bars as music notes feel
    const barGeometry = new THREE.BufferGeometry();
    const barCount = 60;
    const barPositions = new Float32Array(barCount * 3);
    const barScales = new Float32Array(barCount);

    for (let i = 0; i < barCount; i++) {
      barPositions[i * 3]     = (Math.random() - 0.5) * 22;
      barPositions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      barPositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      barScales[i] = Math.random() * 0.8 + 0.2;
    }

    // Shader material for glowing dots
    const material = new THREE.ShaderMaterial({
      uniforms: { time: { value: 0 } },
      vertexShader: `
        attribute float size;
        uniform float time;
        varying float vAlpha;
        void main() {
          vAlpha = 0.4 + 0.35 * sin(time * 1.5 + position.x * 0.7 + position.y * 0.5);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = size * (280.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying float vAlpha;
        void main() {
          float d = distance(gl_PointCoord, vec2(0.5));
          if (d > 0.5) discard;
          float glow = 1.0 - smoothstep(0.0, 0.5, d);
          gl_FragColor = vec4(1.0, 0.38, 0.05, glow * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Small waveform lines
    for (let i = 0; i < barCount; i++) {
      const w = barScales[i] * 0.3 + 0.05;
      const h = barScales[i] * 0.8 + 0.1;
      const geo = new THREE.PlaneGeometry(w, h);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(1.0, 0.38, 0.05),
        transparent: true,
        opacity: 0.07 + barScales[i] * 0.08,
        depthWrite: false,
      });
      const bar = new THREE.Mesh(geo, mat);
      bar.position.set(barPositions[i * 3], barPositions[i * 3 + 1], barPositions[i * 3 + 2]);
      bar.userData = {
        originY: barPositions[i * 3 + 1],
        speed: Math.random() * 0.008 + 0.003,
        phase: Math.random() * Math.PI * 2,
      };
      scene.add(bar);
    }

    // Mouse parallax
    let mouseX = 0, mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove);

    // Resize
    const onResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener('resize', onResize);

    // Animation
    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();
      material.uniforms.time.value = elapsed;

      // Move particles
      const pos = geometry.attributes.position.array;
      for (let i = 0; i < count; i++) {
        pos[i * 3]     += velocities[i * 3];
        pos[i * 3 + 1] += velocities[i * 3 + 1];
        pos[i * 3 + 2] += velocities[i * 3 + 2];

        // Wrap
        if (pos[i * 3] > 10)  pos[i * 3] = -10;
        if (pos[i * 3] < -10) pos[i * 3] = 10;
        if (pos[i * 3 + 1] > 10)  pos[i * 3 + 1] = -10;
        if (pos[i * 3 + 1] < -10) pos[i * 3 + 1] = 10;
      }
      geometry.attributes.position.needsUpdate = true;

      // Animate bars
      scene.children.forEach((child) => {
        if (child instanceof THREE.Mesh && child.userData.speed) {
          const s = child.userData;
          child.position.y = s.originY + Math.sin(elapsed * s.speed * 60 + s.phase) * 0.3;
          child.material.opacity = 0.05 + Math.abs(Math.sin(elapsed * s.speed * 40 + s.phase)) * 0.12;
        }
      });

      // Subtle camera parallax
      camera.position.x += (mouseX * 0.3 - camera.position.x) * 0.02;
      camera.position.y += (mouseY * 0.2 - camera.position.y) * 0.02;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      mount.removeChild(renderer.domElement);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ width: '100%', height: '100%' }}
    />
  );
}