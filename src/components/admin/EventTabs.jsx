import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

const tabClass = (active) => cn(
  "-mb-px block border-b-2 py-3 font-medium capitalize transition-colors duration-200 hover:text-white-100",
  active ? "border-orange-100 text-white-100" : "border-transparent text-slate-300"
);

// Links by default. With onSelect, buttons for pages that keep the event in state.
const EventTabs = ({ base, value, onSelect, events = ["impetus", "concepts", "pradnya"] }) => (
  <nav aria-label="Events" className="border-b border-slate-800">
    <ul className="flex gap-8">
      {events.map((event) => (
        <li key={event}>
          {onSelect ? (
            <button type="button" aria-pressed={value === event} onClick={() => onSelect(event)} className={tabClass(value === event)}>
              {event}
            </button>
          ) : (
            <NavLink to={`${base}/${event}`} className={({ isActive }) => tabClass(isActive)}>{event}</NavLink>
          )}
        </li>
      ))}
    </ul>
  </nav>
);

export default EventTabs;
