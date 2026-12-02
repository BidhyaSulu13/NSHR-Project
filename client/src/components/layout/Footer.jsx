import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-about">
          <Link className="footer-brand" to="/">NSHR<span>.</span></Link>
          <p>Connecting professionals through education, research, collaboration and service to the community.</p>
          <a className="footer-email" href="mailto:info@nshr.org">info@nshr.org<ArrowUpRight size={15} /></a>
        </div>
        <div className="footer-links"><h2>Explore</h2><Link to="/about">About NSHR</Link><Link to="/membership">Membership</Link><Link to="/education-events">Education</Link><Link to="/events">Events</Link></div>
        <div className="footer-links"><h2>Resources</h2><Link to="/research">Research & publications</Link><Link to="/elections">Governance</Link><Link to="/public-relations">Community</Link><Link to="/news">News & updates</Link></div>
        <div className="footer-join"><p className="eyebrow">Together, we grow</p><h2>Be part of the community.</h2><Link className="button button-light" to="/membership/apply">Join NSHR<ArrowUpRight size={16} /></Link></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} NSHR. All rights reserved.</span><span>Professional excellence. Public service.</span><Link to="/contact">Contact the Secretariat</Link></div>
    </footer>
  );
}

export default Footer;