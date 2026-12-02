
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Home,
  Search,
  AlertCircle
} from "lucide-react";

function NotFound() {
  return (
    <section className="relative flex min-h-[580px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#EAF3FB] via-[#F5F9FD] to-white px-6 py-20">

      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-sky-100/40 blur-3xl" />

      {/* CONTENT */}

      <div className="relative mx-auto max-w-2xl text-center">

        <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-2xl bg-white text-[#2878B8] shadow-lg shadow-blue-900/5">
          <AlertCircle size={40} strokeWidth={1.5} />
        </div>

        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#2878B8]">
          NSHR Connect
        </span>

        <h1 className="mt-5 text-8xl font-black tracking-tight text-[#123B67] sm:text-9xl">
          404
        </h1>

        <h2 className="mt-4 text-3xl font-bold text-[#102E4D] sm:text-4xl">
          Page Not Found
        </h2>

        <p className="mx-auto mt-5 max-w-lg text-base leading-8 text-slate-600">
          Sorry, the page you are looking for does not exist
          or may have been moved. Please return to the NSHR
          homepage to continue exploring.
        </p>

        <div className="mt-9 flex flex-wrap justify-center gap-4">

          <Link
            to="/"
            className="group inline-flex items-center gap-3 rounded-md bg-[#123B67] px-7 py-4 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B2948]"
          >
            <Home size={17} />
            Return Home
          </Link>

          <Link
            to="/search"
            className="inline-flex items-center gap-3 rounded-md border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-[#123B67] transition-all hover:-translate-y-1 hover:border-[#123B67] hover:bg-blue-50"
          >
            <Search size={17} />
            Search NSHR
          </Link>

        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-[#2878B8]"
          >
            <ArrowLeft size={15} />
            Back to Homepage
          </Link>
        </div>

      </div>

    </section>
  );
}

export default NotFound;
