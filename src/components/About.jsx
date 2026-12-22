import { styles } from "../styles";
import { Reveal } from "./ui/Reveal";

const About = () => (
  <section className="relative mx-auto w-full max-w-7xl px-4 pb-20 sm:px-8 sm:pb-28">
    <span className="hash-span" id="about">&nbsp;</span>
    <div className="grid gap-6 lg:grid-cols-3">
      <Reveal className="panel p-6 sm:p-10 lg:col-span-2">
        <h2 className={styles.sectionHeadText}>A stage for student innovation</h2>
        <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-white-100 sm:text-xl sm:leading-relaxed">
          Impetus and Concepts (InC) is an intercollegiate, international-level competition recognised by
          industry for the quality of its projects.
        </p>
        <p className="mt-5 max-w-[68ch] leading-relaxed text-slate-300">
          Each year InC gives students the opportunity to design, exhibit and realise their ideas as working
          products, and gives organisations the opportunity to recruit and mentor emerging talent. Impetus
          welcomes first, second and third year students, Concepts is reserved for the final year, and
          Pradnya brings programmers together for a contest of logic and skill.
        </p>
      </Reveal>
      <Reveal delay={0.1} className="panel relative isolate flex flex-col justify-end overflow-hidden p-6 sm:p-10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_100%_0%,rgba(212,98,28,0.4),transparent_65%)]" aria-hidden="true" />
        <p className="text-5xl font-bold tracking-tight text-orange-100 sm:text-6xl">₹1 lakh</p>
        <h3 className="mt-4 text-xl font-semibold">For projects that serve society</h3>
        <p className="mt-3 leading-relaxed text-slate-300">
          A cash prize from PICT for the best project, as judged by the jury, in areas such as health,
          agriculture, education and the safety of women and children.
        </p>
      </Reveal>
    </div>
  </section>
);

export default About;
