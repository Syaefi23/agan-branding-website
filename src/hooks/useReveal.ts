import { useEffect, useRef, useState } from "react";

interface RevealResult<T extends HTMLElement> {
  readonly ref: React.RefObject<T | null>;
  readonly visible: boolean;
}

function prefersImmediateVisibility(): boolean {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") {
    return true;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useReveal<T extends HTMLElement>(): RevealResult<T> {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(prefersImmediateVisibility);

  useEffect(() => {
    if (visible) {
      return;
    }

    const element = ref.current;
    if (!element) {
      return;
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
      { rootMargin: "0px 0px -60px 0px", threshold: 0.08 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [visible]);

  return { ref, visible };
}
