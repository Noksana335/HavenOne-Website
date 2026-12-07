import { useEffect, useRef, useState } from 'react';

interface SectionFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export default function SectionFade({ children, className = '', delay = 0 }: SectionFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let timer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          timer = setTimeout(() => setVisible(true), delay);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (timer !== null) clearTimeout(timer);
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`section-fade ${visible ? 'visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
