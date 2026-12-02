
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Search,
  ChevronDown,
  ChevronRight,
  UserRound
} from "lucide-react";

// COMPLETE NAVIGATION STRUCTURE
const navigation = [
  {
    label: "About Us",
    path: "/about",
    children: [
      { label: "About NSHR", path: "/about" },
      { label: "Current Executive", path: "/about/current-executive" },
      { label: "Former Committees", path: "/about/former-committees" },
      { label: "Job Description", path: "/about/job-description" },
      { label: "History", path: "/about/history" },
      { label: "Organizational Structure", path: "/about/structure" }
    ]
  },
  {
    label: "Membership",
    path: "/membership",
    children: [
      { label: "Life Membership", path: "/membership/life" },
      { label: "General Membership", path: "/membership/general" },
      { label: "Membership Benefits", path: "/membership/benefits" },
      { label: "Apply Now", path: "/membership/apply" },
      { label: "Member Directory", path: "/membership/directory" }
    ]
  },
  {
    label: "Education Events",
    path: "/education-events",
    children: [
      {
        label: "National",
        path: "/education-events/national"
      },
      {
        label: "International",
        path: "/education-events/international",
        children: [
          {
            label: "Webinar",
            path: "/education-events/international/webinar"
          },
          {
            label: "Workshop",
            path: "/education-events/international/workshop"
          },
          {
            label: "Conference",
            path: "/education-events/international/conference"
          },
          {
            label: "Others",
            path: "/education-events/international/others"
          }
        ]
      },
      {
        label: "Live Events",
        path: "/education-events/live-events"
      },
      {
        label: "All Education Events",
        path: "/education-events"
      }
    ]
  },
  {
    label: "Education",
    path: "/education",
    children: [
      {
        label: "Protocol",
        path: "/education/protocol"
      },
      {
        label: "Clinical Education",
        path: "/education/clinical"
      },
      {
        label: "Patient Education",
        path: "/education/patient"
      },
      {
        label: "Resources",
        path: "/education/resources",
        children: [
          {
            label: "Assessment",
            path: "/education/resources/assessment"
          },
          {
            label: "Product",
            path: "/education/resources/product"
          }
        ]
      }
    ]
  },
  {
    label: "Publication",
    path: "/publication",
    children: [
      {
        label: "NSHR Magazine & Bulletin",
        path: "/publication/magazine"
      },
      {
        label: "Specialized Journals",
        path: "/publication/journals"
      },
      {
        label: "Hand Fellowships",
        path: "/publication/fellowships"
      },
      {
        label: "CSTS Trainings",
        path: "/publication/csts-trainings"
      }
    ]
  },
  {
    label: "News",
    path: "/news"
  },
  {
    label: "Contact Us",
    path: "/contact"
  }
];

// RECURSIVE MOBILE DROPDOWN
function MobileMenuItem({ item, closeMenu, level = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const hasChildren = Boolean(item.children?.length);

  return (
    <div className={level > 0 ? "ml-4 border-l border-blue-100 pl-3" : ""}>

      <div className="flex items-center justify-between gap-2">

        <Link
          to={item.path}
          onClick={closeMenu}
          className={`flex-1 py-3 text-sm transition hover:text-nshr-blue ${
            level === 0
              ? "font-semibold text-slate-700"
              : "font-medium text-slate-500"
          }`}
        >
          {item.label}
        </Link>

        {hasChildren && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            aria-expanded={expanded}
            aria-label={`Toggle ${item.label} submenu`}
            className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-blue-50 hover:text-nshr-blue"
          >
            <ChevronDown
              size={17}
              className={`transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        )}

      </div>

      {hasChildren && expanded && (
        <div className="animate-in fade-in duration-200">
          {item.children.map((child) => (
            <MobileMenuItem
              key={child.path}
              item={child}
              closeMenu={closeMenu}
              level={level + 1}
            />
          ))}
        </div>
      )}

    </div>
  );
}

// DESKTOP RECURSIVE DROPDOWN
function DesktopMenuItem({ item, closeMenu, level = 0 }) {
  const hasChildren = Boolean(item.children?.length);

  if (!hasChildren) {
    return (
      <Link
        to={item.path}
        onClick={closeMenu}
        className="block px-5 py-3 text-sm font-medium text-slate-600 transition hover:bg-blue-50 hover:text-nshr-blue"
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className={`group/sub relative ${level === 0 ? "" : ""}`}>

      <div className="flex items-center justify-between">

        <Link
          to={item.path}
          onClick={closeMenu}
          className="flex-1 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-nshr-blue"
        >
          {item.label}
        </Link>

        <span className="px-3 text-slate-400">
          {level === 0 ? (
            <ChevronDown size={14} />
          ) : (
            <ChevronRight size={14} />
          )}
        </span>

      </div>

      <div
        className={`invisible absolute left-full top-0 z-50 w-64 translate-x-2 rounded-lg border border-slate-100 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover/sub:visible group-hover/sub:translate-x-0 group-hover/sub:opacity-100 ${
          level === 0
            ? "left-0 top-full translate-y-2 group-hover/sub:translate-y-0"
            : ""
        }`}
      >
        {item.children.map((child) => (
          <DesktopMenuItem
            key={child.path}
            item={child}
            closeMenu={closeMenu}
            level={level + 1}
          />
        ))}
      </div>

    </div>
  );
}

function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white shadow-sm">

      <div className="mx-auto flex min-h-[76px] max-w-[1440px] items-center justify-between gap-4 px-5 lg:px-8">

        {/* LOGO */}

        <Link
          to="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center"
        >
          <strong className="inline-block scale-y-125 text-4xl font-black uppercase leading-none tracking-[0.2em] text-slate-900 md:text-5xl">
            NSHR
          </strong>
        </Link>

        {/* DESKTOP NAVIGATION */}

        <nav className="hidden items-center lg:flex">

          {navigation.map((item) => (
            <div key={item.label} className="group relative">

              {item.children ? (
                <>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-1 px-3 py-7 text-[13px] font-semibold transition hover:text-nshr-blue ${
                        isActive
                          ? "text-nshr-blue"
                          : "text-slate-700"
                      }`
                    }
                  >
                    {item.label}
                    <ChevronDown
                      size={15}
                      className="transition-transform duration-200 group-hover:rotate-180"
                    />
                  </NavLink>

                  <div className="invisible absolute left-0 top-full z-50 w-64 translate-y-2 rounded-lg border border-slate-100 bg-white py-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

                    {item.children.map((child) => (
                      <DesktopMenuItem
                        key={child.path}
                        item={child}
                        closeMenu={closeMenu}
                        level={0}
                      />
                    ))}

                  </div>
                </>
              ) : (
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `px-3 py-7 text-[13px] font-semibold transition hover:text-nshr-blue ${
                      isActive
                        ? "text-nshr-blue"
                        : "text-slate-700"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              )}

            </div>
          ))}

        </nav>

        {/* DESKTOP ACTIONS */}

        <div className="hidden shrink-0 items-center gap-4 lg:flex">

          <Link
            to="/search"
            aria-label="Search"
            className="text-nshr-primary transition hover:text-nshr-blue"
          >
            <Search size={20} />
          </Link>

          <Link
            to="/login"
            className="flex items-center gap-2 whitespace-nowrap rounded-md bg-nshr-primary px-5 py-3 text-xs font-bold text-white transition hover:bg-nshr-dark"
          >
            <UserRound size={16} />
            BECOME A MEMBER
          </Link>

        </div>

        {/* MOBILE TOGGLE */}

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 text-nshr-primary transition hover:bg-blue-50 lg:hidden"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      </div>

      {/* MOBILE NAVIGATION */}

      {mobileOpen && (
        <div className="absolute left-0 top-full z-50 max-h-[calc(100vh-76px)] w-full overflow-y-auto border-t border-slate-100 bg-white px-5 py-4 shadow-xl lg:hidden">

          <nav className="flex flex-col">

            {navigation.map((item) => (
              <div key={item.label} className="border-b border-slate-100">

                <MobileMenuItem
                  item={item}
                  closeMenu={closeMenu}
                />

              </div>
            ))}

          </nav>

          <div className="mt-5 grid grid-cols-2 gap-3">

            <Link
              to="/search"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-md border border-slate-200 py-3 text-sm font-semibold text-nshr-primary"
            >
              <Search size={17} />
              Search
            </Link>

            <Link
              to="/login"
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 rounded-md bg-nshr-primary py-3 text-sm font-semibold text-white"
            >
              <UserRound size={17} />
              Become a Member
            </Link>

          </div>

        </div>
      )}

    </header>
  );
}

export default Header;
