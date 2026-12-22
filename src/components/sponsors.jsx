import { styles } from '../styles';
import { ToBeDeclared } from './ui/ToBeDeclared';

// Last year's sponsor cards are in git history; the logo list is still in constants/index.js
const Sponsors = () => (
  <section className="w-full flex flex-col items-center gap-14 pt-12 pb-24 px-4">
    <h2 className={styles.sectionHeadText}>
      Our Sponsors<span className="text-orange-100">.</span>
    </h2>
    <ToBeDeclared title="To be declared soon">
      The InC 2027 sponsors will be announced here.
    </ToBeDeclared>
  </section>
);

export default Sponsors;
