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
    <section className="mx-auto min-h-[75vh] w-full max-w-7xl px-4 pb-24 pt-32 sm:px-8 sm:pt-36">
      <h1 className={styles.sectionHeadText}>Our committee</h1>
      <div className="mt-10">
        <ToBeDeclared>
          The faculty, core and web committees of InC 2027 will be announced here.
        </ToBeDeclared>
      </div>
    </section>
  );
};

export default Committee;
