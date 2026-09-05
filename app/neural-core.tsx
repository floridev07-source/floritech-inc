'use client';
import { useEffect, useRef } from 'react';

export default function NeuralCore({ world, paused, hero = false }: { world: number; paused: boolean; hero?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const state = useRef({ world, paused });
  useEffect(() => { state.current = { world, paused }; }, [world, paused]);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    import('three').then(T => {
      if (disposed || !host.current) return;
      const container = host.current;
      let renderer: InstanceType<typeof T.WebGLRenderer>;
      try { renderer = new T.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' }); } catch { return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
      container.appendChild(renderer.domElement);
      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(38, 1, .1, 50);
      camera.position.z = 7.7;
      const group = new T.Group();
      if (hero) group.position.y = .12;
      scene.add(group);
      const mobile = window.innerWidth < 700;
      const count = mobile ? 1500 : 3100;
      const positions = new Float32Array(count * 3);
      const targets = Array.from({ length: 8 }, () => new Float32Array(count * 3));
      const seeds = new Float32Array(count);
      let seed = 1307;
      const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
      for (let i = 0; i < count; i++) {
        const u = random(), v = random(), phi = u * Math.PI * 2, theta = Math.acos(2 * v - 1);
        const st = Math.sin(theta), ct = Math.cos(theta);
        const fold = 1 + .075 * Math.sin(phi * 11 + Math.sin(theta * 9) * 1.8) * Math.sin(theta * 13) + .035 * Math.cos(phi * 23 + theta * 7);
        let x = 1.9 * st * Math.cos(phi) * fold;
        let y = 1.35 * ct * fold + .25;
        let z = .94 * st * Math.sin(phi) * fold;
        // Sagittal cleft, lower temporal lobe, cerebellum and a small brainstem.
        y -= .15 * Math.exp(-z * z * 75) * Math.max(0, ct);
        if (y < -.15 && x < -.4) y += .16;
        if (i > count * .88 && i < count * .975) { x = .92 + .66 * st * Math.cos(phi); y = -.92 + .47 * ct; z = .6 * st * Math.sin(phi); }
        if (i >= count * .975) { x = .51 + .14 * Math.cos(phi) + v * .24; y = -1.05 - v * .82; z = .15 * Math.sin(phi); }
        targets[0].set([x, y, z], i * 3);
        const r = 1.48 + .055 * Math.sin(phi * 24 + theta * 12);
        targets[1].set([r * st * Math.cos(phi), r * ct, r * st * Math.sin(phi)], i * 3);
        const helix = v * 16 + (i % 2) * Math.PI;
        targets[2].set([.78 * Math.cos(helix) + (u - .5) * .13, (v - .5) * 3.7, .78 * Math.sin(helix)], i * 3);
        targets[3].set([(v - .5) * 4.5, .55 * Math.sin(v * 8 + u * 2) + (u - .5) * .6, .65 * Math.cos(v * 6 + u * 3)], i * 3);
        targets[4].set([1.8 * st * Math.cos(phi), 1.4 * ct, 1.4 * st * Math.sin(phi)], i * 3);
        const spark = Math.pow(random(), 4) * .32;
        targets[5].set([spark * st * Math.cos(phi), spark * ct, spark * st * Math.sin(phi)], i * 3);
        const radius = 1.3 + random() * .75;
        targets[6].set([radius * st * Math.cos(phi), radius * ct * .7, radius * st * Math.sin(phi)], i * 3);
        const cube = i % 27, cx = cube % 3 - 1, cy = Math.floor(cube / 3) % 3 - 1, cz = Math.floor(cube / 9) - 1;
        const face = i % 6, a = (u - .5) * .56, b = (v - .5) * .56;
        targets[7].set([cx * .92 + (face < 2 ? (face ? .28 : -.28) : a), cy * .92 + (face >= 2 && face < 4 ? (face === 2 ? .28 : -.28) : b), cz * .92 + (face >= 4 ? (face === 4 ? .28 : -.28) : (face < 2 ? a : b))], i * 3);
        seeds[i] = random();
      }
      positions.set(targets[state.current.world] || targets[0]);
      const pointGeometry = new T.BufferGeometry();
      pointGeometry.setAttribute('position', new T.BufferAttribute(positions, 3).setUsage(T.DynamicDrawUsage));
      pointGeometry.setAttribute('aSeed', new T.BufferAttribute(seeds, 1));
      const uniforms = { uTime: { value: 0 }, uSignal: { value: 0 }, uScale: { value: 1 } };
      const pointsMaterial = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms,
        vertexShader: `attribute float aSeed; varying float vGlow; uniform float uTime; uniform float uScale; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.); vGlow=.35+.65*pow(.5+.5*sin(aSeed*80.+uTime*1.5),8.); gl_PointSize=clamp((2.+aSeed*3.+vGlow*3.)*uScale*4./-mv.z,1.,9.); gl_Position=projectionMatrix*mv; }`,
        fragmentShader: `varying float vGlow; uniform float uSignal; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.)discard; float alpha=pow(1.-d,2.)*(.55+vGlow); vec3 color=mix(vec3(.86,.92,1.),vec3(.3,.48,1.),uSignal*vGlow); gl_FragColor=vec4(color,alpha); }`
      });
      group.add(new T.Points(pointGeometry, pointsMaterial));
      const lineGeometry = new T.BufferGeometry();
      lineGeometry.setAttribute('position', pointGeometry.getAttribute('position'));
      const lineMaterial = new T.LineBasicMaterial({ color: 0xb8c8e4, transparent: true, opacity: .18, depthWrite: false, blending: T.AdditiveBlending });
      group.add(new T.LineSegments(lineGeometry, lineMaterial));
      // Spatial buckets keep network construction linear rather than comparing all point pairs.
      const networks = targets.map((target, shape) => {
        const cell = shape === 5 ? .055 : .25;
        const buckets = new Map<string, number[]>(), edges: number[] = [];
        for (let i = 0; i < count; i++) {
          const x = Math.floor(target[i * 3] / cell), y = Math.floor(target[i * 3 + 1] / cell), z = Math.floor(target[i * 3 + 2] / cell);
          let links = 0;
          for (let dx = -1; dx <= 1 && links < 3; dx++) for (let dy = -1; dy <= 1 && links < 3; dy++) for (let dz = -1; dz <= 1 && links < 3; dz++) {
            const near = buckets.get(`${x+dx},${y+dy},${z+dz}`);
            if (!near) continue;
            for (const j of near) { const distance = (target[i*3]-target[j*3])**2+(target[i*3+1]-target[j*3+1])**2+(target[i*3+2]-target[j*3+2])**2; if (distance < cell * cell && distance > .0001) { edges.push(i,j); if (++links >= 3) break; } }
          }
          const key = `${x},${y},${z}`; const list = buckets.get(key) || []; list.push(i); buckets.set(key, list);
        }
        return edges;
      });
      let currentWorld = Math.max(0, Math.min(7, state.current.world));
      lineGeometry.setIndex(networks[currentWorld]);
      const pointer = { x: 0, y: 0 };
      const move = (e: PointerEvent) => { const b = container.getBoundingClientRect(); pointer.x = Math.max(-.5, Math.min(.5, (e.clientX - b.left) / b.width - .5)); pointer.y = Math.max(-.5, Math.min(.5, (e.clientY - b.top) / b.height - .5)); };
      window.addEventListener('pointermove', move, { passive: true });
      const resize = () => { const b = container.getBoundingClientRect(); renderer.setSize(b.width,b.height); camera.aspect=b.width/Math.max(1,b.height); camera.position.z=hero?Math.max(5.8,7/camera.aspect):Math.max(5.2,7/camera.aspect); camera.updateProjectionMatrix(); uniforms.uScale.value=renderer.getPixelRatio(); };
      const observer = new ResizeObserver(resize); observer.observe(container); resize();
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
      let frame=0, last=0, time=0, visible=true, settled=false;
      const visibility = new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; settled=false; }); visibility.observe(container);
      const render = (now: number) => {
        frame=requestAnimationFrame(render);
        if (document.hidden || !visible || now-last<32) return;
        const dt=Math.min(.05,(now-last)/1000); last=now;
        const freeze=state.current.paused || reduced.matches;
        const next=Math.max(0,Math.min(7,state.current.world));
        if (next!==currentWorld) { currentWorld=next; lineGeometry.setIndex(networks[next]); settled=false; }
        if(freeze && settled) return;
        const target=targets[currentWorld];
        const ease=freeze?1:1-Math.exp(-dt*4);
        for(let k=0;k<positions.length;k++) positions[k]+=(target[k]-positions[k])*ease;
        pointGeometry.getAttribute('position').needsUpdate=true;
        if(!freeze)time+=dt;
        uniforms.uTime.value=time; uniforms.uSignal.value=currentWorld===0?.12:.8;
        group.rotation.y+=( (freeze?-.24:-.24+pointer.x*.35+Math.sin(time*.15)*.12)-group.rotation.y)*.07;
        group.rotation.x+=( (freeze?.05:.05+pointer.y*.18)-group.rotation.x)*.07;
        group.rotation.z=-.1;
        group.scale.setScalar(freeze?1:1+Math.sin(time*.7)*.015);
        if(hero && !freeze) { const box=container.getBoundingClientRect(); const scroll=Math.max(0,-box.top/window.innerHeight); group.rotation.y+=scroll*.12; }
        lineMaterial.opacity=currentWorld===5?.06:.19;
        renderer.render(scene,camera); settled=freeze;
      };
      frame=requestAnimationFrame(render);
      const motionChange=()=>{settled=false;}; reduced.addEventListener('change',motionChange);
      cleanup=()=>{cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect(); reduced.removeEventListener('change',motionChange); window.removeEventListener('pointermove',move); pointGeometry.dispose(); lineGeometry.dispose(); pointsMaterial.dispose(); lineMaterial.dispose(); renderer.dispose(); renderer.domElement.remove();};
    }).catch(()=>{});
    return ()=>{disposed=true;cleanup();};
  }, [hero]);
  return <div className="neural-scene" ref={host} aria-hidden="true"><div className="core-fallback"><i/><i/><i/></div></div>;
}
