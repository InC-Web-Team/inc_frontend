import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { IconBell, IconSpeakerphone, IconX } from "@tabler/icons-react";

import { notifications } from "../constants";

const Announcements = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <div id="announcements" className="panel origin-bottom-right animate-pop w-[min(22rem,calc(100vw-2rem))] p-6 shadow-[0_16px_40px_rgba(0,0,0,0.5)]">
          <h2 className="text-lg font-semibold">Announcements</h2>
          <ul className="mt-4 divide-y divide-slate-800">
            {notifications.map((text) => <li key={text} className="flex items-center gap-3 py-3 text-slate-200"><IconSpeakerphone size={20} stroke={1.75} className="shrink-0 text-orange-100" aria-hidden="true" />{text}</li>)}
          </ul>
          <Link to="/register" className="btn btn-primary mt-4 w-full">Register now</Link>
        </div>
      )}
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="announcements"
        aria-label={isOpen ? "Close announcements" : "Show announcements"}
        onClick={() => setIsOpen((prev) => !prev)}
        className="btn btn-outline size-14 !p-0 shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
      >
        {isOpen ? <IconX /> : <IconBell />}
      </button>
    </div>
  );
};

export default Announcements;
