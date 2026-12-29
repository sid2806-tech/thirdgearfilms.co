import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';

gsap.registerPlugin(CustomEase);

export const BOUNCE_EASE = CustomEase.create(
  'wxBounce',
  'M0,0 C0.03,0 0.08,0.02 0.12,0.08 C0.18,0.2 0.22,0.5 0.28,0.85 C0.32,1.05 0.38,1.12 0.45,1.08 C0.52,1.02 0.5981,1.0034 0.7,1 C0.8025,0.9966 0.9,1 1,1'
);

const PATH_FULL = 'M 0 0 V 100 Q 50 100 100 100 V 0 z';
const PATH_BELLY = 'M 0 0 V 75 Q 50 100 100 75 V 0 z';
const PATH_OPEN = 'M 0 0 V 0 Q 50 0 100 0 V 0 z';

export function Preloader({ onComplete }) {
  const rootRef = useRef(null);
  const pathRef = useRef(null);
  const ey1Ref = useRef(null);
  const ey2Ref = useRef(null);
  const brandRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onCompleteRef.current?.();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onCompleteRef.current?.();
        },
      });

      // 0.00s - 0.30s: "Hey," and "we're" slide up out of bottom mask
      tl.fromTo(
        [ey1Ref.current, ey2Ref.current],
        { yPercent: 120, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.25,
          stagger: 0.05,
          ease: BOUNCE_EASE,
        }
      )
        // 0.10s - 0.38s: Wordmark slides up
        .fromTo(
          brandRef.current,
          { yPercent: 100, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.28,
            ease: BOUNCE_EASE,
          },
          '-=0.2'
        )
        // 0.38s - 0.48s: Wordmark flashes mint green with squash
        .to(brandRef.current, {
          color: '#66c974',
          scaleX: 1.04,
          scaleY: 0.96,
          duration: 0.1,
          ease: 'power1.out',
        })
        // 0.48s - 0.64s: Elastic rebound
        .to(brandRef.current, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.16,
          ease: 'elastic.out(1, 0.4)',
        })
        // 0.66s - 0.86s: Eyebrow + wordmark exit upward
        .to(
          [ey1Ref.current, ey2Ref.current, brandRef.current],
          {
            yPercent: -150,
            opacity: 0,
            duration: 0.2,
            ease: 'power3.in',
          },
          '+=0.02'
        )
        // 0.72s - 1.14s: Organic curved SVG belly wipe upward off the screen
        .to(
          pathRef.current,
          {
            attr: { d: PATH_BELLY },
            duration: 0.18,
            ease: 'expo.in',
          },
          '-=0.14'
        )
        .to(pathRef.current, {
          attr: { d: PATH_OPEN },
          duration: 0.24,
          ease: 'expo.out',
        });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="wx-preloader" aria-hidden="true">
      <svg
        className="wx-preloader__svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path ref={pathRef} d={PATH_FULL} fill="#0a1105" />
      </svg>

      <div className="wx-preloader__content">
        <div className="wx-preloader__eyebrow">
          <span ref={ey1Ref} className="wx-preloader__eyebrow-word">
            Hey,
          </span>
          <span ref={ey2Ref} className="wx-preloader__eyebrow-word">
            we&apos;re
          </span>
        </div>

        <div className="wx-preloader__brand-mask">
          <div ref={brandRef} className="wx-preloader__brand">
            thirdgear films
          </div>
        </div>
      </div>
    </div>
  );
}
