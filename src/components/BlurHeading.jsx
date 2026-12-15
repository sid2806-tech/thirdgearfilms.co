import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function BlurHeading({ as = 'h2', className = '', children, id, immediate = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll('.blur-word');
    if (!words.length) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          words,
          { opacity: 0, filter: 'blur(14px)', y: 24 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
          }
        );
      } else {
        gsap.fromTo(
          words,
          { opacity: 0.12, filter: 'blur(14px)', y: 18 },
          {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            duration: 0.85,
            stagger: 0.09,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [immediate]);

  const Tag = as;

  const renderTokenized = (node) => {
    if (typeof node === 'string') {
      return node.split(' ').map((word, idx, arr) => (
        <span key={`${word}-${idx}`} className="blur-word">
          {word}
          {idx < arr.length - 1 ? '\u00A0' : ''}
        </span>
      ));
    }
    return node;
  };

  const content = Array.isArray(children)
    ? children.map((child, i) => (
        <span key={i}>{renderTokenized(child)}</span>
      ))
    : renderTokenized(children);

  return (
    <Tag id={id} ref={ref} className={className}>
      {content}
    </Tag>
  );
}
