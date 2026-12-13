import { useEffect, useRef, useState } from 'react';

export default function RevealBlock({
  x,
  y,
  className = '',
  initialVisible = false,
  children,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(initialVisible);

  useEffect(() => {
    if (visible || !ref.current) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  const classes = ['blk', className, visible ? 'in' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={ref}
      className={classes}
      style={{ '--x': x, '--y': y }}
    >
      {children}
    </div>
  );
}
