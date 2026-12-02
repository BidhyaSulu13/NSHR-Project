
import { Link } from "react-router-dom";
import { ArrowRight, Users, BookOpen } from "lucide-react";

function Home() {
  return (
    <section className="relative flex min-h-[530px] items-center overflow-hidden bg-gradient-to-br from-[#EAF3FB] via-[#F3F8FD] to-white">

      {/* DECORATIVE BACKGROUND */}

      <div className="pointer-events-none absolute -right-24 -top-32 h-[450px] w-[450px] rounded-full bg-blue-100/40 blur-3xl" />

      <div className="pointer-events-none absolute -bottom-40 right-[20%] h-[350px] w-[350px] rounded-full bg-sky-100/40 blur-3xl" />

      {/* HERO CONTENT */}

      <div className="relative mx-auto w-full max-w-[1148px] px-6 py-20 lg:px-8">

        <div className="max-w-[760px]">

          {/* EYEBROW */}

          <div className="mb-7 flex items-center gap-3">

            <span className="h-[2px] w-8 bg-[#2878B8]" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2878B8]">
              NSHR Connect
            </span>

          </div>

          {/* MAIN HEADING */}

          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#102E4D] sm:text-5xl lg:text-[58px]">

            Advancing Excellence.

            <span className="mt-1 block">
              Building Professional Futures.
            </span>

          </h1>

          {/* DESCRIPTION */}

          <p className="mt-7 max-w-[650px] text-base leading-8 text-slate-600 sm:text-lg">
            Welcome to NSHR. Explore our professional community,
            membership, education, research and organizational
            activities.
          </p>

          {/* ACTION BUTTONS */}

          <div className="mt-8 flex flex-wrap items-center gap-4">

            <Link
              to="/about"
              className="group inline-flex items-center gap-3 rounded-md bg-[#123B67] px-7 py-4 text-sm font-bold text-white shadow-md shadow-blue-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#0B2948] hover:shadow-lg"
            >
              Explore NSHR

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/membership"
              className="inline-flex items-center gap-2 rounded-md border border-slate-200 bg-white px-7 py-4 text-sm font-bold text-[#123B67] shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#123B67] hover:bg-blue-50"
            >
              <Users size={17} />
              Become a Member
            </Link>

          </div>

          {/* SMALL TRUST INDICATOR */}

          <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-blue-200/60 pt-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2878B8] shadow-sm">
                <Users size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#102E4D]">
                  Professional Community
                </p>
                <p className="text-xs text-slate-500">
                  Connecting professionals
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#2878B8] shadow-sm">
                <BookOpen size={19} />
              </div>

              <div>
                <p className="text-sm font-bold text-[#102E4D]">
                  Education & Research
                </p>
                <p className="text-xs text-slate-500">
                  Advancing professional excellence
                </p>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Home;
