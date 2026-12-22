import { Suspense, lazy, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { IconArrowRight, IconCalendarEvent, IconMapPin } from "@tabler/icons-react";

import scrollToTop from "../utils/scrollToTop";
import Domains from "./Domains";
import flareCurve from "../assets/flare_curve.webp";

const IncCanvas = lazy(() => import("./canvas/Inc"));

const Hero = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) scrollToTop();
  }, []);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_75%_0%,rgba(23,70,162,0.45),transparent_60%),radial-gradient(ellipse_at_100%_100%,rgba(212,98,28,0.22),transparent_50%)] [mask-image:linear-gradient(to_bottom,black_70%,transparent)]" />
      <div className="absolute inset-0 -z-20 bg-grid-white/[0.04] [mask-image:linear-gradient(to_bottom,black,transparent)]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-6 px-4 pb-10 pt-28 sm:px-8 lg:min-h-[calc(100svh-17rem)] lg:grid-cols-[1.15fr_1fr] lg:pb-10 lg:pt-28">
        <div>
          <h1 className="text-[clamp(2.75rem,min(6.4vw,10svh),5.25rem)] font-bold leading-[1.02] tracking-tight">
            Impetus and Concepts <span className="text-orange-100">2027</span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-slate-300">
            The flagship technical event of SCTR&apos;s Pune Institute of Computer Technology, bringing
            together student innovators from India and abroad for three days of projects and programming.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-medium">
            <li className="flex items-center gap-2">
              <IconCalendarEvent className="text-light-blue" aria-hidden="true" /> 27 to 29 March 2027
            </li>
            <li className="flex items-center gap-2">
              <IconMapPin className="text-light-blue" aria-hidden="true" /> PICT, Dhankawadi, Pune
            </li>
          </ul>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/register" className="btn btn-primary">
              Register now <IconArrowRight size={20} aria-hidden="true" />
            </Link>
            <Link to="/#events" className="btn btn-outline">Explore the events</Link>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[420px] lg:max-w-[min(500px,56svh)]" aria-hidden="true">
          <img
            src={flareCurve}
            alt=""
            className="pointer-events-none absolute -top-[12%] left-0 h-[124%] w-auto max-w-none lg:-left-[4%]"
          />
          <div className="absolute inset-0 [mask-image:radial-gradient(closest-side,black_86%,transparent)] lg:left-[6%]">
            <Suspense fallback={null}>
              <IncCanvas />
            </Suspense>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl px-4 pb-16 sm:px-8 sm:pb-20">
        <Domains />
      </div>
    </section>
  );
};

export default Hero;
