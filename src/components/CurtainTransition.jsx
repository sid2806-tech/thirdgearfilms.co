import { forwardRef, useImperativeHandle, useRef } from 'react';
import gsap from 'gsap';

const COLORS = ['#66c974', '#ed752f', '#fa9cf9'];
const PATH_BOTTOM_HIDDEN = 'M 0 100 V 100 Q 50 100 100 100 V 100 z';
const PATH_IN_CURVE = 'M 0 100 V 45 Q 50 0 100 45 V 100 z';
const PATH_FULL = 'M 0 100 V 0 Q 50 0 100 0 V 100 z';
const PATH_OUT_CURVE = 'M 0 0 V 55 Q 50 100 100 55 V 0 z';
const PATH_TOP_HIDDEN = 'M 0 0 V 0 Q 50 0 100 0 V 0 z';

export const CurtainTransition = forwardRef(function CurtainTransition(_, ref) {
  const wrapRef = useRef(null);
  const pathRefs = useRef([]);
  const busyRef = useRef(false);

  useImperativeHandle(ref, () => ({
    play(onMidpoint) {
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced || busyRef.current) {
        onMidpoint?.();
        return;
      }

      const paths = pathRefs.current.filter(Boolean);
      if (!paths.length) {
        onMidpoint?.();
        return;
      }

      busyRef.current = true;
      gsap.set(wrapRef.current, { autoAlpha: 1, pointerEvents: 'auto' });
      gsap.set(paths, { attr: { d: PATH_BOTTOM_HIDDEN } });

      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(wrapRef.current, { autoAlpha: 0, pointerEvents: 'none' });
          busyRef.current = false;
        },
      });

      tl.to(paths, {
        attr: { d: PATH_IN_CURVE },
        duration: 0.28,
        stagger: 0.06,
        ease: 'expo.in',
      })
        .to(paths, {
          attr: { d: PATH_FULL },
          duration: 0.24,
          stagger: 0.05,
          ease: 'expo.out',
        })
        .add(() => {
          onMidpoint?.();
        })
        .set(paths, { attr: { d: 'M 0 0 V 100 Q 50 100 100 100 V 0 z' } })
        .to([...paths].reverse(), {
          attr: { d: PATH_OUT_CURVE },
          duration: 0.26,
          stagger: 0.06,
          ease: 'expo.in',
        })
        .to([...paths].reverse(), {
          attr: { d: PATH_TOP_HIDDEN },
          duration: 0.28,
          stagger: 0.05,
          ease: 'expo.out',
        });
    },
  }));

  return (
    <div ref={wrapRef} className="wx-curtain-transition" aria-hidden="true">
      {COLORS.map((fill, idx) => (
        <svg
          key={fill}
          className="wx-curtain-svg"
          style={{ zIndex: idx + 1 }}
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <path
            ref={(el) => {
              pathRefs.current[idx] = el;
            }}
            d={PATH_BOTTOM_HIDDEN}
            fill={fill}
          />
        </svg>
      ))}
    </div>
  );
});
