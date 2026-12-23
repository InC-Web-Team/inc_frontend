import { cn } from "../../lib/utils";

// The event logos are black on a white disc. Blending removes the disc: "screen" leaves a white drawing, "multiply" a black one.
export const EventMark = ({ src, dark, className }) => (
  <img
    loading="lazy"
    src={src}
    alt=""
    className={cn("[clip-path:circle(47%)] object-contain", dark ? "mix-blend-multiply" : "invert mix-blend-screen", className)}
  />
);

// Each event takes one face of the InC cube
const FACES = {
  impetus: "bg-dark-blue",
  concepts: "bg-[#f0a02c] text-primary",
  pradnya: "bg-[#8dbcfb] text-primary",
};

const LIGHT = ["concepts", "pradnya"];

export const EventBanner = ({ id, logo, title, type, as: Title = "h3", className, markClassName }) => (
  <div className={cn("relative isolate flex flex-col justify-between overflow-hidden p-6 sm:p-7", FACES[id] || FACES.impetus, className)}>
    {logo && <EventMark
      src={logo}
      dark={LIGHT.includes(id)}
      className={cn("absolute -right-8 -top-8 -z-10 size-52 transition-transform duration-500 ease-out group-hover:scale-105 sm:size-60", markClassName)}
    />}
    <p className="max-w-[9rem] font-medium leading-snug">{type}</p>
    <Title className="text-4xl font-semibold tracking-tight sm:text-[2.75rem] sm:leading-none">{title}</Title>
  </div>
);
