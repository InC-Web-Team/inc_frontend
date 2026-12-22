import { styles } from '../styles';
import { ToBeDeclared } from './ui/ToBeDeclared';

// Last year's sponsor cards are in git history; the logo list is still in constants/index.js
const Sponsors = () => (
  <section className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 sm:py-28">
    <h2 className={styles.sectionHeadText}>Our sponsors</h2>
    <div className="mt-10">
      <ToBeDeclared>The organisations supporting InC 2027 will be announced here.</ToBeDeclared>
    </div>
  </section>
);

export default Sponsors;
