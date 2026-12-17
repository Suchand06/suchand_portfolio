import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently under the upper third of the
 * viewport. Scroll work is batched into one requestAnimationFrame per frame.
 */
export function useActiveSection(ids: readonly string[], viewportRatio = 0.35) {
  const [active, setActive] = useState<string>(ids[0]);

  useEffect(() => {
    let frame = 0;

    const compute = () => {
      frame = 0;
      const line = window.innerHeight * viewportRatio;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ids, viewportRatio]);

  return active;
}
