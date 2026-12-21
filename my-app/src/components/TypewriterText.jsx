import { useState, useEffect } from "react";
import { useReducedMotion } from "framer-motion";



export default function TypewriterText({ text = "Your Name", speed = 90, startDelay = 400 }) {
  const reduce = useReducedMotion();
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    let timeoutId;
    let intervalId;

    if (reduce) {
      setDisplayed(text);
      return;
    }
    setDisplayed("");

    timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        i += 1;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) clearInterval(intervalId);
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay, reduce]);

  return (
    <span className="inline-flex items-center text-[var(--accent)]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{displayed}</span>
      <span aria-hidden="true" className="ml-0.5 inline-block h-[1em] w-[2px] motion-safe:animate-pulse bg-[var(--accent)]" />
    </span>
  );
}