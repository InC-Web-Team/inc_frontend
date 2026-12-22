import { Link } from "react-router-dom";
import { IconArrowRight, IconCalendarEvent, IconCreditCard, IconMailCheck, IconUsers } from "@tabler/icons-react";

import { styles } from "../styles";
import { Reveal } from "./ui/Reveal";

const STEPS = [
  { Icon: IconCalendarEvent, title: "Choose your event", text: "Impetus, Concepts or Pradnya, according to your year of study." },
  { Icon: IconUsers, title: "Add your team", text: "Enter your project and college details, with an identity card image for each member." },
  { Icon: IconCreditCard, title: "Pay the fee", text: "Scan the UPI code and enter the 12-digit transaction ID. International entries are free." },
  { Icon: IconMailCheck, title: "Receive confirmation", text: "Your entry is verified by the organisers, and confirmed to you by email." },
];

const HowToRegister = () => (
  <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 sm:py-20">
    <div className="flex flex-wrap items-end justify-between gap-6">
      <h2 className={styles.sectionHeadText}>How to register</h2>
      <Link to="/register" className="btn btn-primary">
        Begin registration <IconArrowRight size={20} aria-hidden="true" />
      </Link>
    </div>
    <ol className="mt-10 grid gap-x-8 sm:mt-14 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-4">
      {STEPS.map(({ Icon, title, text }, index) => (
        <Reveal as="li" key={title} delay={index * 0.08} className="relative max-sm:flex max-sm:gap-5 max-sm:pb-8 max-sm:last:pb-0">
          {index < STEPS.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute bg-gradient-to-b from-light-blue to-dark-blue max-sm:bottom-0 max-sm:left-7 max-sm:top-14 max-sm:w-px sm:hidden lg:-right-8 lg:left-14 lg:top-7 lg:block lg:h-px lg:bg-gradient-to-r"
            />
          )}
          <span className="btn-outline relative grid size-14 shrink-0 place-items-center rounded-xl text-light-blue">
            <Icon size={26} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-lg font-semibold sm:mt-5 sm:text-xl">{title}</h3>
            <p className="mt-2 max-w-[36ch] leading-relaxed text-slate-300">{text}</p>
          </div>
        </Reveal>
      ))}
    </ol>
  </section>
);

export default HowToRegister;
