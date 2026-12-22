import { Link } from "react-router-dom";
import { styles } from "../styles";

const STEPS = [
  { title: "Choose your event", text: "Impetus, Concepts or Pradnya, according to your year of study." },
  { title: "Add your team", text: "Enter your project and college details, with an identity card image for each member." },
  { title: "Pay the fee", text: "Scan the UPI code and enter the 12-digit transaction ID. International entries are free." },
  { title: "Receive confirmation", text: "Your entry is verified by the organisers, and confirmed to you by email." },
];

const HowToRegister = () => (
  <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
    <div className="grid gap-x-10 gap-y-12 lg:grid-cols-[1fr_1.7fr]">
      <div>
        <h2 className={styles.sectionHeadText}>How to register</h2>
        <p className="mt-5 max-w-[38ch] text-lg text-slate-300">
          One member completes the form on behalf of the whole team.
        </p>
        <Link to="/register" className="btn btn-primary mt-8">Begin registration</Link>
      </div>
      <ol className="grid gap-x-12 sm:grid-cols-2">
        {STEPS.map(({ title, text }, index) => (
          <li key={title} className="border-t border-line pb-10 pt-6">
            <span className="text-lg font-semibold tabular-nums text-orange-100" aria-hidden="true">{index + 1}</span>
            <h3 className="mt-3 text-xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 max-w-[38ch] leading-relaxed text-slate-300">{text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default HowToRegister;
