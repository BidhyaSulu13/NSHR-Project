
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Construction,
  Sparkles
} from "lucide-react";

function ComingSoon({ title = "Coming Soon" }) {
  return (
    <section className="relative flex min-h-[520px] items-center overflow-hidden bg-gradient-to-br from-[#EAF3FB] via-[#F5F9FD] to-white px-6 py-20">

      {/* BACKGROUND DECORATION */}

      <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-blue-100/50 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-sky-100/40 blur-3xl" />

      {/* PAGE CONTENT */}

      <div className="relative mx-auto w-full max-w-[1100px]">

        <div className="max-w-2xl">

          {/* BREADCRUMB */}

          <div className="mb-8 flex items-center gap-2 text-sm text-slate-500">

            <Link
              to="/"
              className="transition hover:text-[#2878B8]"
            >
              Home
            </Link>

            <ArrowRight size={14} />

            <span className="font-semibold text-[#123B67]">
              {title}
            </span>

          </div>

          {/* ICON */}

          <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#2878B8] shadow-md shadow-blue-900/5">

            <Construction size={30} strokeWidth={1.7} />

          </div>

          {/* EYEBROW */}

          <div className="mb-4 flex items-center gap-2">

            <Sparkles size={15} className="text-[#2878B8]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2878B8]">
              NSHR Connect
            </span>

          </div>

          {/* TITLE */}

          <h1 className="text-4xl font-extrabold tracking-tight text-[#102E4D] sm:text-5xl">
            {title}
          </h1>

          {/* DESCRIPTION */}

          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            This section is part of the NSHR website.
            We are developing its content to provide
            useful information, resources and services
            for our professional community.
          </p>

          {/* STATUS */}

          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-[#2878B8]">

            <span className="h-2 w-2 rounded-full bg-blue-500" />

            Content Coming Soon

          </div>

          {/* BUTTON */}

          <div className="mt-9">

            <Link
              to="/"
              className="group inline-flex items-center gap-3 rounded-md bg-[#123B67] px-7 py-4 text-sm font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B2948]"
            >

              <ArrowLeft
                size={17}
                className="transition-transform group-hover:-translate-x-1"
              />

              Back to Home

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default ComingSoon;
