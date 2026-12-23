import { useEffect } from "react";

const Preloader = ({ onFinish }) => {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(onFinish, reduced ? 0 : 2300);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black">
      <video src="/videos/incintro.mp4" autoPlay muted playsInline className="mx-auto w-[95vw] max-w-[1100px]" />
      <button type="button" onClick={onFinish} className="absolute bottom-8 right-8 px-4 py-3 text-slate-300 hover:text-white-100">
        Skip introduction
      </button>
    </div>
  );
};

export default Preloader;
