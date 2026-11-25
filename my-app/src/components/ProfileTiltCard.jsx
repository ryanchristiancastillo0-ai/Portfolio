import { useRef, useState,} from "react";
import {BRAND} from '../constant/brand'

export default function ProfileTiltCard() {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
  );
  const [transition, setTransition] = useState(
    "transform 0.6s cubic-bezier(0.22,1,0.36,1)"
  );
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const handleMouseMove = (e) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 10;

    setTransition("transform 0.1s ease-out");
    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05,1.05,1.05)`
    );
    setGlow({ x: (x / rect.width) * 100, y: (y / rect.height) * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransition("transform 0.6s cubic-bezier(0.22,1,0.36,1)");
    setTransform(
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)"
    );
    setGlow((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition,
        transformStyle: "preserve-3d",
        willChange: "transform",
      }}
      className="group relative aspect-[4/5] w-full max-w-[380px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-[0_20px_50px_-15px_var(--shadow)]"
    >
      <img
        className="h-full w-full object-cover"
        alt={`Portrait of ${BRAND}, a full-stack engineer, in a clean studio setting.`}
        src="/img/profile.png"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, var(--overlay), transparent 45%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-[var(--border)]"
      />

      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-elevated)]/90 px-5 py-3 backdrop-blur-sm">
        <span className="text-xs font-medium text-[var(--text)]">
          Fresh Graduate
        </span>
        <span className="flex h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
      </div>
    </div>
  );
}