import { IconArrowRight, IconArrowUpRight, IconMail, IconMapPin, IconWorld } from "@tabler/icons-react";

import { styles } from "../styles";
import { Reveal } from "./ui/Reveal";

const EMAIL = "inc@pict.edu";
const mailto = (subject) => `mailto:${EMAIL}?subject=${encodeURIComponent(`InC 2027: ${subject}`)}`;

const TOPICS = ["Registration and payment", "Events and rules", "Sponsorship and partnership", "Judging at InC"];

const DETAILS = [
  { Icon: IconMail, label: "Email", text: EMAIL, action: "Write to us", href: `mailto:${EMAIL}` },
  {
    Icon: IconMapPin,
    label: "Venue",
    text: "Pune Institute of Computer Technology, Sr. No. 27, near Trimurti Chowk, Dhankawadi, Pune, Maharashtra 411043",
    action: "Get directions",
    href: "https://www.google.com/maps/search/?api=1&query=Pune+Institute+of+Computer+Technology+Dhankawadi",
  },
  { Icon: IconWorld, label: "College", text: "Learn more about PICT, the host of InC.", action: "Visit pict.edu", href: "https://pict.edu" },
];

const Contact = () => (
  <section className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14">
    <span className="hash-span" id="contact">&nbsp;</span>
    <Reveal className="panel relative isolate grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_0%_100%,rgba(23,70,162,0.5),transparent_60%)]" aria-hidden="true" />
      <div className="p-6 sm:p-12">
        <h2 className={styles.sectionHeadText}>Contact us</h2>
        <p className="mt-4 max-w-[46ch] text-lg text-slate-300">
          The organising team will be glad to help. Select a subject to begin an email to us.
        </p>
        <ul className="mt-8 grid gap-3">
          {TOPICS.map((topic) => (
            <li key={topic}>
              <a
                href={mailto(topic)}
                className="group flex min-h-[60px] items-center justify-between gap-3 rounded-lg border border-slate-700 bg-primary/50 px-4 py-3 font-medium leading-snug transition-colors duration-200 hover:border-light-blue"
              >
                {topic}
                <IconArrowRight size={20} aria-hidden="true" className="shrink-0 text-light-blue transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <dl className="divide-y divide-slate-800 border-slate-800 px-6 max-lg:border-t sm:px-12 lg:border-l lg:py-6">
        {DETAILS.map(({ Icon, label, text, action, href }) => {
          const external = href.startsWith("http");
          return (
            <div key={label} className="flex gap-5 py-6">
              <Icon size={26} className="mt-0.5 shrink-0 text-light-blue" aria-hidden="true" />
              <div>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-1 max-w-[42ch] leading-relaxed text-slate-300">
                  {text}
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="mt-1.5 flex w-fit items-center gap-1 py-1 font-medium text-light-blue underline-offset-4 hover:underline"
                  >
                    {action} {external && <IconArrowUpRight size={18} aria-hidden="true" />}
                  </a>
                </dd>
              </div>
            </div>
          );
        })}
      </dl>
    </Reveal>
  </section>
);

export default Contact;
