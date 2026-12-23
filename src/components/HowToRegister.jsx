import { Link } from "react-router-dom";
import { IconListSearch, IconMailCheck, IconQrcode, IconUserPlus } from "@tabler/icons-react";
import { styles } from "../styles";
import { Reveal } from "./ui/Reveal";

const STEPS = [
  { Icon: IconListSearch, title: "Choose your event", text: "Impetus, Concepts or Pradnya, according to your year of study." },
  { Icon: IconUserPlus, title: "Add your team", text: "Enter your project and college details, with an identity card image for each member." },
  { Icon: IconQrcode, title: "Pay the fee", text: "Scan the UPI code and enter the 12-digit transaction ID with a screenshot of the payment. International entries are free." },
  { Icon: IconMailCheck, title: "Receive confirmation", text: "Your entry is verified by the organisers, and confirmed to you by email." },
];

const HowToRegister = () => (
  <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-28">
    <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[1fr_1.7fr]">
      <Reveal>
        <h2 className={styles.sectionHeadText}>How to register</h2>
        <p className="mt-5 max-w-[38ch] text-lg text-slate-300">
          One member completes the form on behalf of the whole team.
        </p>
        <Link to="/register" className="btn btn-primary mt-8 max-sm:w-full">Begin registration</Link>
      </Reveal>
      <ol className="grid gap-x-12 sm:grid-cols-2">
        {STEPS.map(({ Icon, title, text }, index) => (
          <Reveal as="li" key={title} delay={index * 0.08} className="border-t border-line max-sm:grid max-sm:grid-cols-[2.25rem_1fr] max-sm:py-5 sm:pb-10 sm:pt-6">
            <span className="text-lg font-semibold tabular-nums text-orange-100" aria-hidden="true">{index + 1}</span>
            <h3 className="flex items-center justify-between gap-4 text-xl font-semibold sm:mt-3 tracking-tight">
              {title} <Icon size={26} stroke={1.6} className="shrink-0 text-light-blue" aria-hidden="true" />
            </h3>
            <p className="mt-1.5 max-w-[38ch] max-sm:col-start-2 sm:mt-2 leading-relaxed text-slate-300">{text}</p>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default HowToRegister;
