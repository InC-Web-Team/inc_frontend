import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { IconArrowRight } from "@tabler/icons-react";
import { styles } from "../styles";

const PRIZE_POOL = 700000;
const format = (value) => `₹${Math.round(value).toLocaleString("en-IN")}`;

const AnimatedCounter = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  // The full amount is rendered from the start, so it stays correct without the animation.
  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controls = animate(550000, PRIZE_POOL, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => { ref.current.textContent = format(value); },
    });
    return () => controls.stop();
  }, [inView]);

  return (
    <section className="relative isolate overflow-hidden border-y border-slate-800 bg-tertiary">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_50%,rgba(212,98,28,0.18),transparent_55%),radial-gradient(ellipse_at_0%_50%,rgba(23,70,162,0.35),transparent_55%)]" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-4 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1fr_auto]">
        <div>
          <h2 className={styles.sectionHeadText}>A prize pool of more than</h2>
          <p className="mt-4 max-w-[46ch] text-lg text-slate-300">
            Cash prizes recognise the finest work across Impetus, Concepts and Pradnya.
          </p>
          <Link to="/register" className="btn btn-primary mt-8 max-lg:hidden">
            Register your team <IconArrowRight size={20} aria-hidden="true" />
          </Link>
        </div>
        <p
          ref={ref}
          className="text-[clamp(3.25rem,13vw,6rem)] font-bold leading-none tracking-tight text-orange-100 tabular-nums"
        >
          {format(PRIZE_POOL)}
        </p>
        <Link to="/register" className="btn btn-primary justify-self-start lg:hidden">
          Register your team <IconArrowRight size={20} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};

export default AnimatedCounter;
