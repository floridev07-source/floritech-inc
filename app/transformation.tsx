'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { TRANSFORMATION_STAGES } from './seo-data';

const NeuralCore = dynamic(() => import('./neural-core'), { ssr: false });

export default function Transformation({ paused }: { paused: boolean }) {
  const host = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const progress = Math.max(0, Math.min(0.999, -box.top / Math.max(1, box.height - window.innerHeight)));
      setStage(Math.floor(progress * TRANSFORMATION_STAGES.length));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
  return (
    <section ref={host} className="transformation" aria-label="From idea to intelligence">
      <div className="transformation-sticky">
        <div className="section-label">
          <span>THE PROCESS OF BECOMING</span>
          <span>0{stage + 1} / 05</span>
        </div>
        <div className="transformation-art">
          <NeuralCore world={[5, 6, 3, 7, 0][stage]} paused={paused} />
        </div>
        <div className="transformation-copy">
          <span className="eyebrow">TRANSFORMING IDEAS INTO INTELLIGENCE</span>
          {TRANSFORMATION_STAGES.map((item, i) => (
            <div key={item.label} hidden={i !== stage}>
              <h2>
                {item.label}
                <span className="blue-period">.</span>
              </h2>
              <p>{item.phrase}</p>
            </div>
          ))}
        </div>
        <ol className="transformation-steps">
          {TRANSFORMATION_STAGES.map((item, i) => (
            <li
              key={item.label}
              className={i === stage ? 'is-current' : ''}
              aria-current={i === stage ? 'step' : undefined}
            >
              <span>0{i + 1}</span>
              {item.label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
