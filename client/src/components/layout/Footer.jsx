
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowUpRight
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-[#0D2B49] text-white">

      <div className="mx-auto grid max-w-[1240px] grid-cols-1 gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-4">

        {/* ABOUT */}

        <div>
          <Link
            to="/"
            className="inline-block text-3xl font-extrabold tracking-wide text-white"
          >
            NSHR
          </Link>

          <p className="mt-6 max-w-xs text-sm leading-7 text-blue-100/80">
            Advancing professional excellence through
            education, research, collaboration and
            professional development.
          </p>

          <div className="mt-6 flex items-center gap-3">

            <span
              aria-label="Website"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-blue-100"
            >
              <Globe size={18} />
            </span>

            <span
              aria-label="External resources"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-blue-100"
            >
              <ArrowUpRight size={18} />
            </span>

          </div>
        </div>

        {/* QUICK LINKS */}

        <div>
          <h3 className="mb-7 text-base font-bold text-white">
            Quick Links
          </h3>

          <div className="flex flex-col gap-4">

            <Link to="/about" className="footer-link">
              About Us
            </Link>

            <Link to="/membership" className="footer-link">
              Membership
            </Link>

            <Link to="/education" className="footer-link">
              Education
            </Link>

            <Link to="/education-events" className="footer-link">
              Education Events
            </Link>

            <Link to="/events" className="footer-link">
              Events
            </Link>

          </div>
        </div>

        {/* RESOURCES */}

        <div>
          <h3 className="mb-7 text-base font-bold text-white">
            Resources
          </h3>

          <div className="flex flex-col gap-4">

            <Link to="/research" className="footer-link">
              Research
            </Link>

            <Link to="/publication" className="footer-link">
              Publication
            </Link>

            <Link to="/elections" className="footer-link">
              Governance
            </Link>

            <Link to="/resources" className="footer-link">
              Document Library
            </Link>

            <Link to="/news" className="footer-link">
              News & Updates
            </Link>

          </div>
        </div>

        {/* CONTACT */}

        <div>
          <h3 className="mb-7 text-base font-bold text-white">
            Contact Us
          </h3>

          <div className="flex flex-col gap-5 text-sm text-blue-100/80">

            <div className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0" />
              <span>NSHR Secretariat Office</span>
            </div>

            <div className="flex items-center gap-3">
              <Phone size={18} className="shrink-0" />
              <span>Official Contact Number</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={18} className="shrink-0" />
              <span>Official Email Address</span>
            </div>

          </div>

          <Link
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 rounded-md bg-white px-5 py-3 text-xs font-bold text-nshr-primary transition hover:bg-blue-100"
          >
            Contact Us
            <ArrowUpRight size={15} />
          </Link>
        </div>

      </div>

      {/* COPYRIGHT */}

      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-4 px-6 py-6 text-center text-xs text-blue-100/60 sm:flex-row sm:text-left">

          <p>
            © {new Date().getFullYear()} NSHR.
            All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center gap-6">

            <Link
              to="/privacy"
              className="transition hover:text-white"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="transition hover:text-white"
            >
              Terms & Conditions
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
