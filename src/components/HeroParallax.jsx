import { Component, Suspense, lazy, useCallback, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { IconArrowRight, IconCalendarEvent, IconMapPin, IconTrophy } from "@tabler/icons-react";
import { motion } from "framer-motion";

import scrollToTop from "../utils/scrollToTop";
import Domains from "./Domains";
import { FactLabel } from "./ui/FactLabel";
import flareCurve from "../assets/flare_curve.webp";
import cubePicture from "../assets/inc_cube.webp";
import { cn } from "../lib/utils";

const IncCanvas = lazy(() => import("./canvas/Inc"));

const FACTS = [
  { Icon: IconCalendarEvent, label: "Dates", value: "12, 13 and 15 March 2027" },
  { Icon: IconMapPin, label: "Venue", value: "PICT, Dhankawadi, Pune" },
  { Icon: IconTrophy, label: "Prize pool", value: "More than ₹7 lakh" },
];

// Without 3D graphics, or if the cube cannot be downloaded, the page keeps the picture of the cube
class CubeBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onFail(); }
  render() { return this.state.failed ? null : this.props.children; }
}

const Cube = () => {
  const [state, setState] = useState("loading");
  const [attempt, setAttempt] = useState(0);
  const onDrawn = useCallback(() => setState("drawn"), []);
  // the picture takes over at once, and the cube is built again a few times before the picture stays
  const onLost = useCallback(() => {
    setState("failed");
    setAttempt((count) => Math.min(count + 1, 3));
  }, []);
  const drawn = state === "drawn";

  return (
    <>
      <img
        src={cubePicture}
        alt=""
        width="1008"
        height="1060"
        className={cn("absolute inset-0 h-full w-full object-contain", state === "failed" && "animate-float", drawn && "opacity-0 transition-opacity delay-500 duration-300")}
      />
      <div className={cn("absolute inset-0", drawn ? "transition-opacity duration-500" : "opacity-0")}>
        <CubeBoundary key={attempt} onFail={() => setState("failed")}>
          <Suspense fallback={null}>
            <IncCanvas onDrawn={onDrawn} onLost={onLost} />
          </Suspense>
        </CubeBoundary>
      </div>
    </>
  );
};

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

      <div className="mx-auto grid w-full max-w-7xl items-center gap-x-6 gap-y-4 px-4 pb-8 pt-24 sm:px-8 sm:pt-28 md:grid-cols-[1.15fr_1fr] lg:min-h-[calc(100svh-17rem)] lg:pt-24">
        <div>
          <motion.h1 {...rise(0)} className="text-[clamp(2.75rem,min(6.4vw,10.5svh),5.25rem)] font-semibold leading-[1.02] tracking-tight">
            Impetus and Concepts <span className="text-orange-100">2027</span>
          </motion.h1>
          <motion.p {...rise(1)} className="mt-6 max-w-[52ch] text-lg leading-relaxed text-slate-200">
            The flagship technical event of SCTR&apos;s Pune Institute of Computer Technology, bringing
            together student innovators from India and abroad for three days of projects and programming.
          </motion.p>

          <motion.dl {...rise(2)} className="mt-7 flex flex-wrap gap-x-8 gap-y-4 max-sm:flex-col max-sm:gap-0 xl:flex-nowrap">
            {FACTS.map(({ Icon, label, value }) => (
              <div key={label} className="max-sm:flex max-sm:justify-between max-sm:gap-4 max-sm:border-t max-sm:border-line max-sm:py-2.5 xl:[&+&]:border-l xl:[&+&]:border-slate-700 xl:[&+&]:pl-8">
                <FactLabel Icon={Icon} className="max-sm:text-base">{label}</FactLabel>
                <dd className="whitespace-nowrap sm:mt-1 font-semibold">{value}</dd>
              </div>
            ))}
          </motion.dl>

          <motion.div {...rise(3)} className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
            <Link to="/register" className="btn btn-primary min-h-[54px] px-7 text-lg max-sm:w-full">
              Register now <IconArrowRight size={22} aria-hidden="true" />
            </Link>
            <Link to="/#events" className="btn btn-outline min-h-[54px] px-7 text-lg max-sm:w-full">Explore the events</Link>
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
            <Cube />
          </motion.div>
        </div>
      </div>

      <motion.div {...rise(4)} className="mx-auto w-full max-w-7xl px-4 pb-8 sm:px-8 sm:pb-10">
        <Domains />
      </motion.div>
    </section>
  );
};

export default Hero;
