import { styles } from "../styles";

const About = () => (
  <section className="relative mx-auto w-full max-w-7xl px-4 pb-20 pt-12 sm:px-8 sm:pb-28">
    <span className="hash-span" id="about">&nbsp;</span>
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_1.6fr]">
      <h2 className={styles.sectionHeadText}>A stage for student innovation</h2>
      <div className="max-w-[68ch] space-y-6 text-slate-300">
        <p className="text-xl leading-relaxed text-white-100 sm:text-2xl sm:leading-relaxed">
          Impetus and Concepts (InC) is an intercollegiate, international-level competition recognised by
          industry for the quality of its projects.
        </p>
        <p className="leading-relaxed">
          Each year InC gives students the opportunity to design, exhibit and realise their ideas as working
          products, and gives organisations the opportunity to recruit and mentor emerging talent. Impetus
          welcomes first, second and third year students, Concepts is reserved for the final year, and
          Pradnya brings programmers together for a contest of logic and skill.
        </p>
        <p className="leading-relaxed">
          Projects that address societal needs, such as health, agriculture, education and the safety of
          women and children, are particularly encouraged. The best of these, as judged by the jury,
          receives a cash prize of <strong className="font-semibold text-orange-100">₹1 lakh from PICT</strong>.
        </p>
      </div>
    </div>
  </section>
);

export default About;
