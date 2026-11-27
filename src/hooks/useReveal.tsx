import { useEffect, useRef, type ReactNode } from 'react';

/**
 * Adds the `is-visible` class to children with the `reveal` class
 * when they enter the viewport. Children can opt-in to a stagger
 * delay via an inline `style={{ transitionDelay }}`.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const targets = Array.from(
      node.querySelectorAll<HTMLElement>('.reveal'),
    );

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, []);

  return ref;
}

export type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: 'div' | 'section' | 'li' | 'article';
};

/** Convenience wrapper that applies the reveal class + optional stagger delay. */
export function Reveal({ children, className = '', delay = 0, as = 'div' }: RevealProps) {
  const Tag = as;
  return (
    <Tag
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
