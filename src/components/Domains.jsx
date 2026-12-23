import { IconBrain, IconCpu, IconPhotoVideo, IconShieldLock } from "@tabler/icons-react";

const photo = (id) => `https://images.unsplash.com/photo-${id}?q=70&w=700&auto=format&fit=crop`;

const DOMAINS = [
  { Icon: IconBrain, title: "Artificial intelligence", subtitle: "Neural networks, deep learning and intelligent systems", img: photo("1674027444485-cec3da58eef4") },
  { Icon: IconPhotoVideo, title: "Multimedia processing", subtitle: "Audio, image and video analysis", img: photo("1550745165-9bc0b252726f") },
  { Icon: IconCpu, title: "Embedded and VLSI systems", subtitle: "IoT, microcontroller architecture and chip design", img: photo("1518770660439-4636190af475") },
  { Icon: IconShieldLock, title: "Networks and security", subtitle: "Secure communication, cryptography and cyber defence", img: photo("1563986768609-322da13575f3") },
];

const Domains = () => (
  <div>
    <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">Project domains</h2>
    <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {DOMAINS.map(({ Icon, title, subtitle, img }) => (
        <li key={title} className="group relative h-40 overflow-hidden rounded-xl border border-slate-800 bg-tertiary sm:h-48">
          <img
            src={img}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-70 transition-[transform,opacity] duration-700 ease-out group-hover:scale-105 group-hover:opacity-100 motion-reduce:transform-none"
          />
          <div className="absolute inset-0 bg-dark-blue mix-blend-color opacity-60 transition-opacity duration-700 group-hover:opacity-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-dark-blue/20" />
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
            <Icon size={26} stroke={1.6} className="mb-2 text-orange-100 transition-transform duration-500 ease-out group-hover:-translate-y-1" aria-hidden="true" />
            <h3 className="font-semibold leading-snug sm:text-lg">{title}</h3>
            <p className="mt-1 text-sm text-slate-200 max-sm:hidden">{subtitle}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default Domains;
