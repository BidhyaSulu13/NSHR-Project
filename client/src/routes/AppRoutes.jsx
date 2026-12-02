
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/home/Home";
import ComingSoon from "../pages/ComingSoon";
import NotFound from "../pages/NotFound";
import Login from "../pages/ComingSoon";

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        {/* ABOUT NSHR */}
        <Route path="/about" element={<ComingSoon title="About NSHR" />} />
        <Route path="/about/committee" element={<ComingSoon title="Executive Committee" />} />
        <Route path="/about/current-executive" element={<ComingSoon title="Current Executive" />} />
        <Route path="/about/former-committees" element={<ComingSoon title="Former Committees" />} />
        <Route path="/about/job-description" element={<ComingSoon title="Job Description" />} />
        <Route path="/about/history" element={<ComingSoon title="History" />} />
        <Route path="/about/structure" element={<ComingSoon title="Organizational Structure" />} />

        {/* MEMBERSHIP */}
        <Route path="/membership" element={<ComingSoon title="Membership" />} />
        <Route path="/membership/life" element={<ComingSoon title="Life Membership" />} />
        <Route path="/membership/general" element={<ComingSoon title="General Membership" />} />
        <Route path="/membership/apply" element={<ComingSoon title="Apply for Membership" />} />
        <Route path="/membership/benefits" element={<ComingSoon title="Membership Benefits" />} />
        <Route path="/membership/directory" element={<ComingSoon title="Member Directory" />} />

        {/* EDUCATION EVENTS */}
        <Route path="/education-events" element={<ComingSoon title="Education Events" />} />
        <Route path="/education-events/national" element={<ComingSoon title="National Education Events" />} />
        <Route path="/education-events/international" element={<ComingSoon title="International Education Events" />} />
        <Route path="/education-events/international/webinar" element={<ComingSoon title="Webinar" />} />
        <Route path="/education-events/international/workshop" element={<ComingSoon title="Workshop" />} />
        <Route path="/education-events/international/conference" element={<ComingSoon title="Conference" />} />
        <Route path="/education-events/international/others" element={<ComingSoon title="Others" />} />
        <Route path="/education-events/live-events" element={<ComingSoon title="Education Event Details" />} />
        <Route path="/education-events" element={<ComingSoon title="Education Events" />} />


        {/* EDUCATION RESOURCES */}
        <Route path="/education" element={<ComingSoon title="Education Resources" />} />
        <Route path="/education/protocol" element={<ComingSoon title="Protocol" />} />
        <Route path="/education/clinical" element={<ComingSoon title="Clinical Education" />} />
        <Route path="/education/patient" element={<ComingSoon title="Patient Education" />} />
        <Route path="/education/resources" element={<ComingSoon title="Education Resources" />} />
        <Route path="/education/resources/assessment" element={<ComingSoon title="Assessment" />} />
        <Route path="/education/resources/product" element={<ComingSoon title="Product" />} />



        {/* EVENTS AND ACTIVITIES */}
        <Route path="/events" element={<ComingSoon title="Events and Activities" />} />
        <Route path="/events/:slug" element={<ComingSoon title="Event Details" />} />

        {/* RESEARCH */}
        <Route path="/research" element={<ComingSoon title="Research and Publications" />} />
        <Route path="/research/:slug" element={<ComingSoon title="Research Details" />} />



        {/* PUBLICATION */}
        <Route path="/publication" element={<ComingSoon title="Publication" />} />
        <Route path="/publication/magazine" element={<ComingSoon title="Magazine" />} />
        <Route path="/publication/journals" element={<ComingSoon title="Journals" />} />
        <Route path="/publication/fellowships" element={<ComingSoon title="Fellowships" />} />
        <Route path="/publication/csts-trainings" element={<ComingSoon title="CSTS Trainings" />} />



        {/* GOVERNANCE */}
        <Route path="/elections" element={<ComingSoon title="Election and Governance" />} />

        {/* COMMUNITY */}
        <Route path="/public-relations" element={<ComingSoon title="Public Relations" />} />

        {/* NEWS */}
        <Route path="/news" element={<ComingSoon title="News and Updates" />} />
        <Route path="/news/:slug" element={<ComingSoon title="News Details" />} />

        {/* DOCUMENT LIBRARY */}
        <Route path="/resources" element={<ComingSoon title="Document Library" />} />

        {/* CONTACT */}
        <Route path="/contact" element={<ComingSoon title="Contact Us" />} />

        {/* SEARCH */}
        <Route path="/search" element={<ComingSoon title="Search NSHR" />} />

        {/* LEGAL */}
        <Route path="/privacy" element={<ComingSoon title="Privacy Policy" />} />
        <Route path="/terms" element={<ComingSoon title="Terms and Conditions" />} />
      
      <Route
  path="/login"
  element={<Login title="Member Login" />}
/>

      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;
