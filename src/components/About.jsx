import { styles } from "../styles";
import { Reveal } from "./ui/Reveal";

const About = () => (
  <section className="relative border-y border-line bg-tertiary">
    <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-8 sm:py-24 lg:py-28">
      <span className="hash-span" id="about">&nbsp;</span>
      <h2 className={`${styles.sectionHeadText} max-w-[18ch]`}>A stage for student innovation</h2>
      <div className="mt-8 grid gap-x-10 gap-y-10 sm:mt-12 md:grid-cols-[1.7fr_1fr] lg:gap-x-16">
        <Reveal>
          <p className="max-w-[44ch] text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
            Impetus and Concepts (InC) is an intercollegiate, international-level competition recognised by
            industry for the quality of its projects.
          </p>
          <p className="mt-7 max-w-[64ch] leading-relaxed text-slate-300">
            Each year InC gives students the opportunity to design, exhibit and realise their ideas as working
            products, and gives organisations the opportunity to recruit and mentor emerging talent. Impetus
            welcomes first, second and third year students, Concepts is reserved for the final year, and
            Pradnya brings programmers together for a contest of logic and skill.
          </p>
        </Reveal>
        <Reveal delay={0.12} className="self-start border-t-2 border-orange-100 pt-6">
          <p className="text-4xl font-semibold tracking-tight sm:text-5xl">₹1 lakh</p>
          <h3 className="mt-4 text-lg font-semibold">For projects that serve society</h3>
          <p className="mt-2 max-w-[42ch] leading-relaxed text-slate-300">
            A cash prize from PICT for the best project, as judged by the jury, in areas such as health,
            agriculture, education and the safety of women and children.
          </p>
        </Reveal>
      </div>
    </div>
  </section>
);

export default About;
