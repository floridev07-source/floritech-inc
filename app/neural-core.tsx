'use client';
import { useEffect, useRef } from 'react';

export default function NeuralCore({ world, paused }: { world: number; paused: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const state = useRef({ world, paused });
  useEffect(() => { state.current = { world, paused }; }, [world, paused]);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    import('three').then((T) => {
      if (disposed || !host.current) return;
      const container = host.current;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try { renderer = new T.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'low-power' }); } catch { return; }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
      container.appendChild(renderer.domElement);
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(36, 1, .1, 100);
      camera.position.z = 8.6;
      const group = new T.Group();
      scene.add(group);
      const mobile = window.innerWidth < 700;
      const strands = mobile ? 95 : 170;
      const steps = 110;
      const count = strands * steps;
      const positions = new Float32Array(count * 3);
      const targets = Array.from({length: 5}, () => new Float32Array(count * 3));
      const colors = new Float32Array(count * 3);
      const segments: number[] = [];
      for (let s = 0; s < strands; s++) {
        const side = s % 2 ? 1 : -1;
        const phi = (s / strands) * Math.PI * 2;
        for (let j = 0; j < steps; j++) {
          const i = s * steps + j, k = i * 3;
          const theta = .035 + j / (steps - 1) * (Math.PI - .07);
          const fold = 1 + .075 * Math.sin(theta * 19 + Math.sin(phi * 7) * 2.3) + .035 * Math.cos(phi * 23 + theta * 8);
          const x = side * (.075 + .91 * Math.sin(theta) * (1 + .27 * Math.cos(phi)) * fold);
          const y = 1.56 * Math.cos(theta) * fold;
          const z = 1.18 * Math.sin(theta) * Math.sin(phi) * fold;
          targets[0].set([x, y, z], k);
          const a = phi + theta * 3;
          const r = 1.52 + .08 * Math.sin(theta * 30 + phi * 8);
          targets[1].set([r * Math.sin(theta) * Math.cos(phi), r * Math.cos(theta), r * Math.sin(theta) * Math.sin(phi)], k);
          const helix = theta * 4.5 + (s % 2) * Math.PI;
          targets[2].set([.85 * Math.cos(helix) + .2 * Math.cos(phi), (j / steps - .5) * 3.6, .85 * Math.sin(helix) + .2 * Math.sin(phi)], k);
          const layer = (s / strands - .5) * 2.8;
          targets[3].set([Math.cos(a) * (1.2 + .22 * Math.cos(a * 4)), layer, Math.sin(a) * (1.2 + .22 * Math.cos(a * 4))], k);
          targets[4].set([1.75 * Math.sin(theta) * Math.cos(phi), 1.15 * Math.cos(theta) + .25 * Math.sin(phi * 3), 1.15 * Math.sin(theta) * Math.sin(phi)], k);
          const bright = .32 + .5 * (.5 + .5 * Math.sin(s * 1.71 + j * .13));
          colors.set([bright * .86, bright * .91, bright], k);
          if (j < steps - 1) segments.push(i, i + 1);
          if (s + 2 < strands && j % 12 === 0) segments.push(i, i + steps * 2);
        }
      }
      positions.set(targets[0]);
      const geometry = new T.BufferGeometry();
      geometry.setAttribute('position', new T.BufferAttribute(positions, 3).setUsage(T.DynamicDrawUsage));
      geometry.setAttribute('color', new T.BufferAttribute(colors, 3));
      geometry.setIndex(segments);
      const material = new T.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: .32, blending: T.AdditiveBlending, depthWrite: false });
      group.add(new T.LineSegments(geometry, material));
      const dotsGeometry = new T.BufferGeometry();
      dotsGeometry.setAttribute('position', geometry.getAttribute('position'));
      const dotsMaterial = new T.PointsMaterial({ color: 0xd8e6ff, size: .012, transparent: true, opacity: .48, blending: T.AdditiveBlending, depthWrite: false });
      group.add(new T.Points(dotsGeometry, dotsMaterial));
      const pointer = { x: 0, y: 0 };
      const move = (e: PointerEvent) => { pointer.x = e.clientX / window.innerWidth - .5; pointer.y = e.clientY / window.innerHeight - .5; };
      window.addEventListener('pointermove', move, { passive: true });
      const resize = () => { const { width, height } = container.getBoundingClientRect(); renderer.setSize(width, height); camera.aspect = width / Math.max(1, height); camera.updateProjectionMatrix(); };
      const observer = new ResizeObserver(resize); observer.observe(container); resize();
      const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
      let frame = 0, tick = 0, last = 0, visible = true;
      const visibility = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); visibility.observe(container);
      const render = (now: number) => {
        frame = requestAnimationFrame(render);
        if (document.hidden || !visible || now - last < 32) return;
        last = now;
        const freeze = state.current.paused || motion.matches;
        const target = targets[state.current.world];
        for (let k = 0; k < positions.length; k++) positions[k] += (target[k] - positions[k]) * (freeze ? 1 : .055);
        geometry.getAttribute('position').needsUpdate = true;
        if (!freeze) tick += .007;
        group.rotation.y += ((freeze ? -.3 : -.3 + Math.sin(tick * .32) * .24 + pointer.x * .3) - group.rotation.y) * .05;
        group.rotation.z = -.16;
        group.rotation.x += ((freeze ? .08 : .08 + pointer.y * .12) - group.rotation.x) * .05;
        group.scale.setScalar(freeze ? 1 : 1 + .012 * Math.sin(tick * 2));
        material.color.set(freeze ? 0xffffff : (state.current.world === 0 ? 0xffffff : 0x8eaaff));
        renderer.render(scene, camera);
      };
      frame = requestAnimationFrame(render);
      cleanup = () => { cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect(); window.removeEventListener('pointermove', move); geometry.dispose(); dotsGeometry.dispose(); material.dispose(); dotsMaterial.dispose(); renderer.dispose(); renderer.domElement.remove(); };
    }).catch(() => { /* The static orbital fallback remains visible without WebGL. */ });
    return () => { disposed = true; cleanup(); };
  }, []);
  return <div className="neural-scene" ref={host} aria-hidden="true"><div className="core-fallback"><i/><i/><i/></div></div>;
}
