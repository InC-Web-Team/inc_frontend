import { NavLink } from "react-router-dom";
import { cn } from "../../lib/utils";

const EventTabs = ({ base, events = ["impetus", "concepts", "pradnya"] }) => (
  <nav aria-label="Events" className="border-b border-slate-800">
    <ul className="flex gap-8">
      {events.map((event) => (
        <li key={event}>
          <NavLink
            to={`${base}/${event}`}
            className={({ isActive }) => cn(
              "-mb-px block border-b-2 py-3 font-medium capitalize transition-colors duration-200 hover:text-white-100",
              isActive ? "border-orange-100 text-white-100" : "border-transparent text-slate-300"
            )}
          >
            {event}
          </NavLink>
        </li>
      ))}
    </ul>
  </nav>
);

export default EventTabs;
