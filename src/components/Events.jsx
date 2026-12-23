import { Link } from "react-router-dom";
import { IconArrowUpRight, IconCurrencyRupee, IconUsers } from "@tabler/icons-react";

import { events, eventsData } from "../constants";
import { styles } from "../styles";
import { EventBanner, EventMark } from "./ui/EventMark";
import { FactLabel } from "./ui/FactLabel";
import { Reveal } from "./ui/Reveal";

const Fact = ({ Icon, label, children }) => (
  <div>
    <FactLabel Icon={Icon}>{label}</FactLabel>
    <dd className="mt-1 font-medium">{children}</dd>
  </div>
);

const HostedEvent = ({ event, order }) => (
  <Reveal as="li" delay={order * 0.08} whileHover={{ y: -6, transition: { duration: 0.25 } }} className="panel group flex flex-col overflow-hidden md:max-lg:flex-row">
    <EventBanner id={event._id} logo={event.logo} title={event.title} type={event.type} markClassName="md:max-lg:-right-14 md:max-lg:top-1/2 md:max-lg:size-48 md:max-lg:-translate-y-1/2" className="h-48 md:max-lg:h-auto md:max-lg:w-[38%] md:max-lg:shrink-0 lg:h-64" />
    <div className="flex grow flex-col p-6 sm:p-7">
      <p className="leading-relaxed text-slate-300">{event.description}</p>
      <dl className="mb-7 mt-6 grid grid-cols-2 gap-6 border-t border-line pt-5">
        <Fact Icon={IconUsers} label="Team">{event.team_size.replace("Teams of ", "")} members</Fact>
        <Fact Icon={IconCurrencyRupee} label="National fee">{eventsData[event._id].registrations.fees.national} per team</Fact>
      </dl>
      <div className="mt-auto grid grid-cols-2 gap-3">
        <Link to={`/register/${event._id}`} aria-label={`Register for ${event.title}`} className="btn btn-primary px-4">Register</Link>
        <Link to={`/events/${event._id}`} aria-label={`${event.title} details`} className="btn btn-outline px-4">Details</Link>
      </div>
    </div>
  </Reveal>
);

const OtherEvent = ({ event }) => (
  <Reveal as="li" className="panel flex items-center gap-5 p-6 sm:gap-7 sm:p-7">
    {event._id
      ? <EventMark src={event.logo} className="size-20 shrink-0 sm:size-24" />
      : <img loading="lazy" src={event.logo} alt="" className="size-20 shrink-0 object-contain sm:size-24" />}
    <div>
      <h3 className="text-2xl font-semibold tracking-tight">{event.title}</h3>
      <p className="mt-0.5 text-slate-400">{event.date}</p>
      <p className="mt-2 text-slate-300">{event.description}</p>
      {event._id && (
        <a
          href="https://techfiesta.pict.edu"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 py-1 font-medium underline decoration-slate-600 underline-offset-[6px] transition-colors duration-200 hover:decoration-orange-100"
        >
          Visit the website <IconArrowUpRight size={18} aria-hidden="true" />
        </a>
      )}
    </div>
  </Reveal>
);

const Events = () => (
  <section className="relative mx-auto w-full max-w-7xl px-4 pb-4 pt-10 sm:px-8 sm:pt-20">
    <span className="hash-span" id="events">&nbsp;</span>
    <h2 className={styles.sectionHeadText}>Events</h2>
    <p className="mt-4 max-w-[60ch] text-lg text-slate-300">
      Three competitions, each with its own audience. Choose the one that suits your year of study.
    </p>
    <ul className="mt-8 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3">
      {events.filter((event) => event.art).map((event, order) => <HostedEvent key={event.id} event={event} order={order} />)}
    </ul>
    <ul className="mt-5 grid gap-5 sm:mt-6 sm:gap-6 md:grid-cols-2">
      {events.filter((event) => !event.art).map((event) => <OtherEvent key={event.id} event={event} />)}
    </ul>
  </section>
);

export default Events;
