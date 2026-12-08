import { useEffect, useRef } from 'react';

const PHRASES = ['DORIS CHEN DORIS CHEN', 'CHEN DORIS CHEN DORIS'] as const;
const ROWS = 5;
const REPEATS = 6;

export function Marquee() {
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(pointer: fine)');
    let frame = 0;
    let pointerX = 0;

    const reset = () => {
      for (const row of rowRefs.current) {
        if (row) row.style.transform = '';
      }
    };

    const apply = () => {
      frame = 0;
      const offset = (pointerX / window.innerWidth) * 2 - 1;

      rowRefs.current.forEach((row, index) => {
        if (!row) return;
        const direction = index % 2 === 0 ? 1 : -1;
        const range = 2 + (index % 3) * 1.5;
        row.style.transform = `translate3d(${(direction * offset * range).toFixed(2)}%, 0, 0)`;
      });
    };

    const onPointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const update = () => {
      const enabled = finePointer.matches && !reducedMotion.matches;
      window.removeEventListener('pointermove', onPointerMove);

      if (enabled) {
        window.addEventListener('pointermove', onPointerMove, {
          passive: true,
        });
      } else {
        reset();
      }
    };

    update();
    reducedMotion.addEventListener('change', update);
    finePointer.addEventListener('change', update);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      reducedMotion.removeEventListener('change', update);
      finePointer.removeEventListener('change', update);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div aria-hidden="true" className="marquee pointer-events-none select-none">
      {Array.from({ length: ROWS }, (_, index) => (
        <div
          key={index}
          ref={(element) => {
            rowRefs.current[index] = element;
          }}
          className="marquee__row"
        >
          {PHRASES[index % PHRASES.length].repeat(REPEATS)}
        </div>
      ))}
    </div>
  );
}
