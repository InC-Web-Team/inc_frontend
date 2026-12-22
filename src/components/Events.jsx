import { Link } from "react-router-dom";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";

import { events } from "../constants";
import { styles } from "../styles";
import { cn } from "../lib/utils";

const cardClass = "panel group relative flex h-full overflow-hidden transition-transform duration-300 ease-out";
const linkedClass = "hover:-translate-y-1 motion-reduce:hover:translate-y-0";
const titleClass = "text-2xl font-semibold tracking-tight transition-colors duration-200 sm:text-3xl";

const Facts = ({ event }) => (
  <p className="text-sm text-slate-300">
    {event.type}. {event.team_size}.{" "}
    <span className={event._id ? "text-light-blue" : "text-slate-400"}>{event.date}.</span>
  </p>
);

const arrowClass = "shrink-0 text-light-blue transition-[transform,color] duration-300 ease-out group-hover:translate-x-1 group-hover:text-orange-100";

// The three events hosted here, each shown on its projector
const MainEvent = ({ event }) => (
  <Link to={`/events/${event._id}`} className={cn(cardClass, linkedClass, "flex-col")}>
    <div className="relative grid place-items-center overflow-hidden px-6 pt-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(23,70,162,0.55),transparent_65%)]" aria-hidden="true" />
      <img
        loading="lazy"
        src={event.art}
        alt=""
        className="relative size-52 object-contain transition-transform duration-500 ease-out group-hover:-translate-y-1.5 motion-reduce:transform-none sm:size-60"
      />
    </div>
    <div className="flex flex-1 flex-col border-t border-slate-800 p-6 sm:p-8">
      <h3 className={cn(titleClass, "flex items-center justify-between gap-4 group-hover:text-orange-100")}>
        {event.title} <IconArrowRight size={28} aria-hidden="true" className={arrowClass} />
      </h3>
      <p className="mb-6 mt-3 text-slate-300">{event.description}</p>
      <div className="mt-auto"><Facts event={event} /></div>
    </div>
  </Link>
);

const OtherEvent = ({ event }) => {
  const content = (
    <div className="flex w-full items-center gap-5 p-6 sm:gap-7 sm:p-8">
      <img loading="lazy" src={event.logo} alt="" className={cn("size-16 shrink-0 sm:size-20", event._id && "rounded-full")} />
      <div className="min-w-0 flex-1">
        <h3 className={cn(titleClass, event._id && "group-hover:text-orange-100")}>{event.title}</h3>
        <p className="mb-3 mt-2 text-slate-300">{event.description}</p>
        <Facts event={event} />
      </div>
      {event._id && <IconArrowUpRight size={28} aria-hidden="true" className={cn(arrowClass, "max-sm:hidden")} />}
    </div>
  );
  if (!event._id) return <div className={cardClass}>{content}</div>;
  return (
    <a href="https://techfiesta.pict.edu" target="_blank" rel="noopener noreferrer" className={cn(cardClass, linkedClass)}>
      {content}
    </a>
  );
};

const Events = () => (
  <section className="relative mx-auto w-full max-w-7xl px-4 pb-20 sm:px-8 sm:pb-28">
    <span className="hash-span" id="events">&nbsp;</span>
    <h2 className={styles.sectionHeadText}>Events</h2>
    <p className="mt-4 max-w-[60ch] text-lg text-slate-300">
      Choose the event that suits your year and your interests. Each page sets out the eligibility, fees and rules.
    </p>
    <ul className="mt-12 grid gap-6 lg:grid-cols-6">
      {events.map((event) => (
        <li key={event.id} className={event.art ? "lg:col-span-2" : "lg:col-span-3"}>
          {event.art ? <MainEvent event={event} /> : <OtherEvent event={event} />}
        </li>
      ))}
    </ul>
  </section>
);

export default Events;
