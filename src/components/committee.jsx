import { useEffect } from 'react';
import { styles } from '../styles';
import { ToBeDeclared } from './ui/ToBeDeclared';
import scrollToTop from '../utils/scrollToTop';

// Last year's page and its member cards are in git history; the member lists are still in constants/index.js
const Committee = () => {
  useEffect(() => {
    scrollToTop();
  }, []);

  return (
    <section className="py-24 px-4 bg-primary w-full flex flex-col items-center justify-center gap-14 min-h-screen">
      <h2 className={styles.sectionHeadText}>
        Our Committee<span className="text-orange-100">.</span>
      </h2>
      <ToBeDeclared title="To be declared soon">
        The InC 2027 faculty, core and web committees will be announced here.
      </ToBeDeclared>
    </section>
  );
};

export default Committee;
