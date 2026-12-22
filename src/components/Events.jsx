import { Link } from "react-router-dom";
import { IconArrowRight, IconArrowUpRight } from "@tabler/icons-react";

import { events } from "../constants";
import { styles } from "../styles";
import { cn } from "../lib/utils";

const rowClass =
  "group relative grid grid-cols-[56px_1fr] items-center gap-x-5 gap-y-4 border-t border-slate-800 px-1 py-8 sm:px-4 " +
  "md:grid-cols-[88px_1.5fr_1fr_28px] md:gap-x-8";

const EventRow = ({ event }) => {
  const external = event._id === "techfiesta";
  const Arrow = external ? IconArrowUpRight : IconArrowRight;

  const content = (
    <>
      <img loading="lazy" src={event.logo} alt="" className={cn("size-14 md:size-[88px]", event._id && "rounded-full")} />
      <div>
        <h3 className="text-2xl font-semibold tracking-tight transition-colors duration-200 group-hover:text-orange-100 sm:text-3xl">
          {event.title}
        </h3>
        <p className="mt-2 max-w-[48ch] text-slate-300 max-md:hidden">{event.description}</p>
      </div>
      <p className="col-span-2 text-slate-300 md:hidden">{event.description}</p>
      <div className="col-span-2 text-sm text-slate-300 max-md:flex max-md:flex-wrap max-md:gap-x-5 max-md:gap-y-1 md:col-span-1 md:space-y-1 md:text-base">
        <p className="font-medium text-white-100">{event.type}</p>
        <p>{event.team_size}</p>
        <p className={event._id ? "text-light-blue" : "text-slate-400"}>{event.date}</p>
      </div>
      {event._id && (
        <Arrow
          size={28}
          aria-hidden="true"
          className="text-light-blue transition-[transform,color] duration-300 ease-out group-hover:translate-x-1 group-hover:text-orange-100 max-md:hidden"
        />
      )}
    </>
  );

  const linkClass = cn(rowClass, "transition-colors duration-300 hover:bg-tertiary");

  if (!event._id) return <div className={rowClass}>{content}</div>;
  if (external) {
    return (
      <a href="https://techfiesta.pict.edu" target="_blank" rel="noopener noreferrer" className={linkClass}>
        {content}
      </a>
    );
  }
  return <Link to={`/events/${event._id}`} className={linkClass}>{content}</Link>;
};

const Events = () => (
  <section className="relative mx-auto w-full max-w-7xl px-4 pb-20 sm:px-8 sm:pb-28">
    <span className="hash-span" id="events">&nbsp;</span>
    <h2 className={styles.sectionHeadText}>Events</h2>
    <p className="mt-4 max-w-[60ch] text-lg text-slate-300">
      Choose the event that suits your year and your interests. Each page sets out the eligibility, fees and rules.
    </p>
    <ul className="mt-12 border-b border-slate-800">
      {events.map((event) => (
        <li key={event.id}><EventRow event={event} /></li>
      ))}
    </ul>
  </section>
);

export default Events;
