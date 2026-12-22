import { Suspense, lazy, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { IconArrowRight } from "@tabler/icons-react";
import { motion } from "framer-motion";

import scrollToTop from "../utils/scrollToTop";
import Domains from "./Domains";
import flareCurve from "../assets/flare_curve.webp";

const IncCanvas = lazy(() => import("./canvas/Inc"));

const FACTS = [
  { label: "Dates", value: "27 to 29 March 2027" },
  { label: "Venue", value: "PICT, Dhankawadi, Pune" },
  { label: "Prize pool", value: "More than ₹7 lakh" },
];

// The introduction arrives in reading order
const rise = (order) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.1 + order * 0.1, ease: [0.22, 1, 0.36, 1] },
});

const Hero = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) scrollToTop();
  }, []);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_70%_60%_at_74%_28%,rgba(23,70,162,0.65),transparent_70%),radial-gradient(ellipse_45%_45%_at_100%_75%,rgba(212,98,28,0.28),transparent_70%),radial-gradient(ellipse_40%_50%_at_0%_0%,rgba(23,70,162,0.25),transparent_70%)] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]" />
      <div className="absolute inset-0 -z-20 bg-grid-white/[0.05] [mask-image:radial-gradient(ellipse_75%_65%_at_65%_30%,black,transparent)]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-x-6 gap-y-4 px-4 pb-10 pt-28 sm:px-8 lg:min-h-[calc(100svh-17rem)] lg:grid-cols-[1.15fr_1fr] lg:pb-8 lg:pt-24">
        <div>
          <motion.h1 {...rise(0)} className="text-[clamp(2.75rem,min(6.4vw,10.5svh),5.25rem)] font-bold leading-[1] tracking-tight">
            Impetus and Concepts <span className="text-orange-100">2027</span>
          </motion.h1>
          <motion.p {...rise(1)} className="mt-6 max-w-[52ch] text-lg leading-relaxed text-slate-200">
            The flagship technical event of SCTR&apos;s Pune Institute of Computer Technology, bringing
            together student innovators from India and abroad for three days of projects and programming.
          </motion.p>

          <motion.dl {...rise(2)} className="mt-7 flex flex-wrap gap-x-8 gap-y-4 xl:flex-nowrap">
            {FACTS.map(({ label, value }) => (
              <div key={label} className="border-l-0 xl:[&+&]:border-l xl:[&+&]:border-slate-700 xl:[&+&]:pl-8">
                <dt className="text-sm text-slate-400">{label}</dt>
                <dd className="mt-0.5 whitespace-nowrap font-semibold">{value}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div {...rise(3)} className="mt-8 flex flex-wrap gap-4">
            <Link to="/register" className="btn btn-primary min-h-[54px] px-7 text-lg shadow-[0_12px_36px_-10px_rgba(212,98,28,0.8)]">
              Register now <IconArrowRight size={22} aria-hidden="true" />
            </Link>
            <Link to="/#events" className="btn btn-outline min-h-[54px] px-7 text-lg">Explore the events</Link>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[330px] sm:max-w-[460px] lg:max-w-[min(560px,62svh)]" aria-hidden="true">
          <img
            src={flareCurve}
            alt=""
            className="pointer-events-none absolute -left-[4%] -top-[8%] h-[116%] w-auto max-w-none"
          />
          <div className="absolute inset-x-[22%] bottom-[7%] left-[28%] h-[9%] rounded-[50%] bg-light-blue/30 blur-2xl" />
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 lg:left-[5%]"
          >
            <Suspense fallback={null}>
              <IncCanvas />
            </Suspense>
          </motion.div>
        </div>
      </div>

      <motion.div {...rise(4)} className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-8 sm:pb-20">
        <Domains />
      </motion.div>
    </section>
  );
};

export default Hero;
