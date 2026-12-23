import { styles } from '../styles';
import { Reveal } from './ui/Reveal';
import { ToBeDeclared } from './ui/ToBeDeclared';

// Last year's sponsor cards are in git history; the logo list is still in constants/index.js
const Sponsors = () => (
  <section className="mx-auto w-full max-w-7xl px-4 pb-6 pt-16 sm:px-8 sm:pt-24">
    <h2 className={styles.sectionHeadText}>Our sponsors</h2>
    <Reveal className="mt-8 sm:mt-10">
      <ToBeDeclared>The organisations supporting InC 2027 will be announced here.</ToBeDeclared>
    </Reveal>
  </section>
);

export default Sponsors;
