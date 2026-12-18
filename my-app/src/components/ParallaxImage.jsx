import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import useMotionPrefs from "./useMotionPrefs";

// A screenshot that drifts inside its frame as the page scrolls. The frame
// keeps a fixed aspect ratio (no layout shift); the image is over-scaled
// slightly so the drift never exposes an edge.
export default function ParallaxImage({
  src,
  alt,
  w,
  h,
  className = "",
  imgClassName = "",
  travel = 6, // percent of the frame the image drifts either way
  priority = false,
  fit = "cover",
}) {
  const ref = useRef(null);
  const { amp } = useMotionPrefs();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const d = travel * amp;
  const y = useTransform(smooth, [0, 1], [`${-d}%`, `${d}%`]);
  const scale = amp === 0 ? 1 : 1 + (travel * 2.4 * amp) / 100;

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      <motion.img
        src={src}
        alt={alt}
        width={w}
        height={h}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        className={`absolute inset-0 h-full w-full ${fit === "cover" ? "object-cover" : "object-contain"} ${imgClassName}`}
        style={{ y, scale, willChange: amp ? "transform" : undefined }}
      />
    </div>
  );
}
