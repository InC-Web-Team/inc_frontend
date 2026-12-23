import { IconArrowUpRight, IconMail, IconMapPin, IconWorld } from "@tabler/icons-react";

import { styles } from "../styles";
import { Reveal } from "./ui/Reveal";

const EMAIL = "inc@pict.edu";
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
  <section className="relative mx-auto w-full max-w-7xl px-4 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
    <span className="hash-span" id="contact">&nbsp;</span>
    <div className="grid gap-x-10 gap-y-8 md:grid-cols-[1fr_1.3fr] lg:grid-cols-2 lg:gap-x-16">
      <div>
        <h2 className={styles.sectionHeadText}>Contact us</h2>
        <p className="mt-4 max-w-[42ch] text-lg text-slate-300">
          The organising team will be glad to help with registration, the events, sponsorship and judging.
        </p>
      </div>
      <dl className="border-b border-line">
        {DETAILS.map(({ Icon, label, text, action, href }, index) => {
          const external = href.startsWith("http");
          return (
            <Reveal key={label} delay={index * 0.08} className="flex gap-5 border-t border-line py-6">
              <Icon size={26} stroke={1.75} className="mt-0.5 shrink-0 text-orange-100" aria-hidden="true" />
              <div>
                <dt className="font-semibold">{label}</dt>
                <dd className="mt-1 max-w-[42ch] leading-relaxed text-slate-300 [&>a]:text-white-100">
                  {text}
                  <a
                    href={href}
                    {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                    className="mt-2 flex w-fit items-center gap-1 py-1 font-medium underline decoration-slate-600 underline-offset-[6px] transition-colors duration-200 hover:decoration-orange-100"
                  >
                    {action} {external && <IconArrowUpRight size={18} aria-hidden="true" />}
                  </a>
                </dd>
              </div>
            </Reveal>
          );
        })}
      </dl>
    </div>
  </section>
);

export default Contact;
