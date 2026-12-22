import { bottom_lg } from "../../assets";

export const ToBeDeclared = ({ children }) => (
  <div className="panel relative isolate grid items-center gap-x-12 overflow-hidden px-6 pt-12 sm:px-12 md:grid-cols-[1.4fr_1fr] md:pt-0">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_100%,rgba(23,70,162,0.5),transparent_60%)]" aria-hidden="true" />
    <div className="md:py-16">
      <p className="text-3xl font-semibold tracking-tight sm:text-5xl">To be declared soon</p>
      <p className="mt-5 max-w-[46ch] text-slate-300 sm:text-lg">{children}</p>
    </div>
    <img loading="lazy" src={bottom_lg} alt="" className="mx-auto aspect-square w-56 self-end object-contain object-bottom sm:w-72" />
  </div>
);
