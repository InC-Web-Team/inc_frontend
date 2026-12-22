import { styles } from "../styles";

const photo = (id) => `https://images.unsplash.com/photo-${id}?q=70&w=900&auto=format&fit=crop`;

const DOMAINS = [
  { title: "Artificial intelligence", subtitle: "Neural networks, deep learning and intelligent systems", img: photo("1674027444485-cec3da58eef4") },
  { title: "Multimedia processing", subtitle: "Audio, image and video analysis", img: photo("1550745165-9bc0b252726f") },
  { title: "Embedded and VLSI systems", subtitle: "IoT, microcontroller architecture and chip design", img: photo("1518770660439-4636190af475") },
  { title: "Networks and security", subtitle: "Secure communication, cryptography and cyber defence", img: photo("1563986768609-322da13575f3") },
];

const Domains = () => (
  <section className="mx-auto w-full max-w-7xl px-4 pb-20 sm:px-8 sm:pb-28">
    <h2 className={styles.sectionHeadText}>Project domains</h2>
    <ul className="mt-12 flex flex-col gap-2 lg:h-[440px] lg:flex-row">
      {DOMAINS.map(({ title, subtitle, img }) => (
        <li
          key={title}
          className="group relative h-44 overflow-hidden bg-tertiary transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-full lg:flex-1 lg:hover:flex-[1.7]"
        >
          <img
            loading="lazy"
            src={img}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-60 transition-opacity duration-500 group-hover:opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <h3 className="text-xl font-semibold sm:text-2xl">{title}</h3>
            <p className="mt-1 text-sm text-slate-200 sm:text-base">{subtitle}</p>
          </div>
        </li>
      ))}
    </ul>
  </section>
);

export default Domains;
