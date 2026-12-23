import { Link } from "react-router-dom";
import { pagenotfound } from "../assets";

const PageNotFound = () => (
  <section className="mx-auto flex min-h-[85vh] w-full max-w-7xl flex-col items-center justify-center px-4 pb-20 pt-28 text-center">
    <img src={pagenotfound} alt="" className="w-[240px] sm:w-[340px]" />
    <h1 className="mt-8 text-3xl font-bold tracking-tight sm:text-5xl">Page not found</h1>
    <p className="mt-4 max-w-[46ch] text-slate-300 sm:text-lg">
      The page you requested does not exist or has been moved. Please return to the home page to continue.
    </p>
    <Link to="/" className="btn btn-primary mt-8">Return to the home page</Link>
  </section>
);

export default PageNotFound;
