import { ArrowDownRight, ArrowRight, BookOpen, CalendarDays, GraduationCap, UsersRound } from 'lucide-react';
import { Link } from 'react-router-dom';

import { statistics } from '../data/statistics';

const programs = [
  ['Webinar', 'Clinical Update Webinar Series', 'Multidisciplinary case review focused on coordinated care.', '18 Dec 2026 · Online'],
  ['Workshop', 'Evidence Appraisal for Busy Clinicians', 'Hands-on practice evaluating study design, bias and applicability.', '5 Dec 2026 · Secretariat Hall'],
  ['Conference', 'Annual Professional Conference', 'Keynotes, abstract presentations and practical workshops.', '12 Feb 2027 · National Convention Centre'],
];

const events = [
  ['24', 'JAN', 'Annual General Meeting and Professional Forum', 'Members review annual activities and the programme for the coming term.', '2027 · Secretariat, Main Auditorium'],
  ['13', 'DEC', 'Community Health Screening Day', 'Volunteer members offer screening, counselling and referral guidance.', '2026 · Community Hall, District 4'],
  ['10', 'JAN', 'Blood Donation Drive with Partner Hospitals', 'A coordinated donation drive supported by member volunteers.', '2027 · Partner Hospital Campus'],
];

const publications = [
  ['Research article', 'Practice Patterns in Multidisciplinary Care', 'A national survey identifying opportunities for coordinated care and continuing education.', '2 Nov 2026'],
  ['Journal', 'NSHR Professional Journal, Volume 1', 'Peer-reviewed articles, reviews and commentary contributed by members.', '15 Oct 2026'],
  ['Newsletter', 'Quarterly Newsletter', 'Organizational updates, member achievements and upcoming educational activities.', '30 Sep 2026'],
];

function SectionHeading({ eyebrow, title, description, href, linkLabel }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="section-intro">{description}</p>
      </div>
      {href && <Link className="text-link" to={href}>{linkLabel}<ArrowRight size={17} aria-hidden="true" /></Link>}
    </div>
  );
}

function Home() {
  return (
    <main id="main-content">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-rule" /> Welcome to NSHR</p>
            <h1>Connecting professionals. <span>Building a stronger community.</span></h1>
            <p className="hero-description">NSHR is committed to strengthening professional collaboration, education, research and community development.</p>
            <div className="hero-actions">
              <Link className="button button-primary" to="/about">Explore NSHR<ArrowRight size={17} /></Link>
              <Link className="button button-outline" to="/membership/apply">Become a member</Link>
            </div>
            <div className="hero-note"><ArrowDownRight size={18} /><span>A national platform for learning, leadership and public service.</span></div>
          </div>
          <div className="hero-panel" aria-label="NSHR focus areas">
            <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
            <div className="hero-panel-content"><span className="hero-monogram">N</span><p className="hero-panel-kicker">Our shared purpose</p><h2>Better connected.<br />Better equipped.<br /><em>Better together.</em></h2><div className="hero-panel-footer"><span>Professional community</span><span>Est. NSHR</span></div></div>
            <span className="hero-floating-tag"><span className="live-dot" /> Collaboration in action</span>
          </div>
        </div>
        <div className="container hero-bottom">
          <div><UsersRound size={20} /><span>Membership</span><strong>Life & general categories</strong></div>
          <div><GraduationCap size={21} /><span>Education</span><strong>Webinars & conferences</strong></div>
          <div><BookOpen size={20} /><span>Research</span><strong>Journals & guidelines</strong></div>
        </div>
      </section>

        <section className="section section-about"><div className="container about-grid">
          <div className="about-stamp"><span>NSHR</span><small>One community<br />many specialties</small><span className="stamp-line" /></div>
          <div className="about-copy"><p className="eyebrow">Established for the profession</p><h2>A professional association built around collaboration and public trust.</h2><p>NSHR brings practitioners, educators and researchers together around shared standards of practice, continuing education and public service.</p>
            <div className="mission-vision"><article><span>01</span><h3>Our mission</h3><p>Advance professional excellence through education, research, ethical practice and collaboration.</p></article><article><span>02</span><h3>Our vision</h3><p>A connected professional community recognised for its contribution to health and public wellbeing.</p></article></div>
            <Link className="text-link" to="/about">Learn more about NSHR<ArrowRight size={17} /></Link>
          </div>
        </div></section>

        <section className="section section-stats"><div className="container">
          <SectionHeading eyebrow="At a glance" title="A growing professional community" description="Demonstration figures shown until official totals are published by the Secretariat." />
          <div className="stats-grid">{statistics.map((stat, index) => <article className="stat-card" key={stat.id}><span className="stat-index">0{index + 1}</span><strong>{stat.value}<span>+</span></strong><p>{stat.title}</p></article>)}</div>
          <div className="stats-links"><Link to="/membership/directory">Member directory<ArrowRight size={16} /></Link><Link to="/about/committee">Executive committee<ArrowRight size={16} /></Link></div>
        </div></section>

        <section className="section section-leadership"><div className="container">
          <SectionHeading eyebrow="Leadership" title="Executive committee" description="The committee guiding the association’s programmes, standards and governance." href="/about/committee" linkLabel="Full committee" />
          <div className="leadership-grid">{['President', 'Vice President', 'General Secretary', 'Secretary', 'Treasurer'].map((role, index) => <article className="leader-card" key={role}><span className="leader-initial">{['P', 'VP', 'GS', 'S', 'T'][index]}</span><div><p className="card-kicker">Executive committee</p><h3>{role}</h3><p>Profile and tenure will be published once confirmed by the Secretariat.</p></div></article>)}</div>
          <p className="quiet-note">Committee profiles, qualifications and tenure are published only after confirmation. <Link to="/about/former-committees">Browse former committees.</Link></p>
        </div></section>

        <section className="section section-membership"><div className="container">
          <SectionHeading eyebrow="Membership" title="Two routes into the professional community" description="Choose the membership category that matches your stage of practice." href="/membership" linkLabel="Membership information" />
          <div className="membership-grid">
            <article className="membership-card membership-life"><div className="membership-top"><span className="membership-icon"><UsersRound size={22} /></span><span className="card-kicker">One-time enrolment</span></div><h3>Life membership</h3><p>A single enrolment for members who wish to support the association for the long term.</p><ul><li>Lifetime status without annual renewal</li><li>Priority registration for programmes</li><li>Eligibility to participate in governance</li></ul><div className="fee-row"><span>Fee</span><strong>Published by the Secretariat</strong></div><Link className="button button-light" to="/membership/apply">Apply now<ArrowRight size={16} /></Link></article>
            <article className="membership-card membership-general"><div className="membership-top"><span className="membership-icon"><CalendarDays size={22} /></span><span className="card-kicker">Annual membership</span></div><h3>General membership</h3><p>Annual membership for professionals in active practice, teaching or research.</p><ul><li>Webinars, workshops and conferences</li><li>Member resources and publications</li><li>Professional networking and committees</li></ul><div className="fee-row"><span>Fee</span><strong>Published by the Secretariat</strong></div><Link className="button button-outline-light" to="/membership/apply">Apply now<ArrowRight size={16} /></Link></article>
          </div>
        </div></section>

        <section className="section"><div className="container">
          <SectionHeading eyebrow="Education & professional development" title="Learning that keeps practice current" description="Webinars, workshops, conferences and training designed with the professional community." href="/education-events" linkLabel="All education events" />
          <div className="card-grid">{programs.map(([label, title, description, meta]) => <article className="content-card" key={title}><span className="card-kicker">{label}</span><h3>{title}</h3><p>{description}</p><div className="card-meta"><CalendarDays size={15} />{meta}</div><Link className="card-link" to="/education-events">View details<ArrowRight size={16} /></Link></article>)}</div>
        </div></section>

        <section className="section section-tint"><div className="container">
          <SectionHeading eyebrow="Events & activities" title="Where the community meets" description="Professional gatherings and community activities organised by NSHR and its committees." href="/events" linkLabel="Event calendar" />
          <div className="event-grid">{events.map(([day, month, title, description, meta]) => <article className="event-card" key={title}><div className="event-date"><strong>{day}</strong><span>{month}</span></div><div><p className="card-kicker">{meta}</p><h3>{title}</h3><p>{description}</p><Link className="card-link" to="/events">View event<ArrowRight size={16} /></Link></div></article>)}</div>
        </div></section>

        <section className="section"><div className="container">
          <SectionHeading eyebrow="Research & publications" title="Knowledge the profession can rely on" description="Peer-reviewed articles, journals, newsletters and professional guidelines published by NSHR." href="/research" linkLabel="Browse the repository" />
          <div className="card-grid">{publications.map(([label, title, description, meta]) => <article className="content-card publication-card" key={title}><span className="card-kicker">{label}</span><h3>{title}</h3><p>{description}</p><div className="card-meta">{meta}</div><Link className="card-link" to="/research">Read publication<ArrowRight size={16} /></Link></article>)}</div>
          <div className="resource-note"><BookOpen size={20} /><p>PDF downloads are available on publication pages. Guidelines and newsletters are archived by category.</p></div>
        </div></section>

        <section className="section section-governance"><div className="container governance-grid"><div><p className="eyebrow">Election & governance</p><h2>Transparent processes.<br /><span>Published outcomes.</span></h2><p>Organizational elections and governance information are documented openly, separate from any private voting process.</p><Link className="button button-primary" to="/elections">Election information<ArrowRight size={17} /></Link></div><div className="governance-links"><Link to="/elections/notices"><span>01</span><div><h3>Election notices</h3><p>Schedules, nomination announcements and official updates.</p></div><ArrowRight size={19} /></Link><Link to="/elections/results"><span>02</span><div><h3>Election results</h3><p>Published outcomes and archived results.</p></div><ArrowRight size={19} /></Link><Link to="/about/structure"><span>03</span><div><h3>Governance</h3><p>Committee structure and decision-making procedures.</p></div><ArrowRight size={19} /></Link></div></div></section>

        <section className="section"><div className="container community-band"><div><p className="eyebrow">Public relations & community</p><h2>Professional expertise in service of the community.</h2><p>Health awareness, blood donation, outreach and public campaigns organised with members and partners.</p><Link className="text-link" to="/public-relations">Explore community activities<ArrowRight size={17} /></Link></div><div className="community-tiles"><Link to="/public-relations"><span>01 / OUTREACH</span><strong>Community blood donation programme</strong><small>Partner Hospital Campus</small></Link><Link to="/public-relations"><span>02 / AWARENESS</span><strong>Public health awareness campaign</strong><small>District Community Centres</small></Link></div></div></section>

        <section className="section section-tint"><div className="container">
          <SectionHeading eyebrow="News & updates" title="Announcements from the Secretariat" description="Organizational notices, membership updates and educational announcements." href="/news" linkLabel="All news" />
          <div className="news-grid">{[['Membership', 'Membership renewal window opens for the coming term', '20 Nov 2026'], ['Education', 'Call for abstracts: Annual Professional Conference', '12 Nov 2026'], ['Governance', 'Election notice: nominations for Executive Committee positions', '4 Nov 2026']].map(([category, title, date]) => <article className="news-card" key={title}><span className="card-kicker">{category}</span><p className="news-date">{date}</p><h3>{title}</h3><Link className="card-link" to="/news">View details<ArrowRight size={16} /></Link></article>)}</div>
        </div></section>

        <section className="section section-cta"><div className="container cta-inner"><div><p className="eyebrow">Your community is here</p><h2>Be part of the NSHR professional community.</h2><p>Connect, collaborate, learn and contribute to the growth of your profession.</p></div><div className="cta-actions"><Link className="button button-light" to="/membership/apply">Apply for membership<ArrowRight size={17} /></Link><Link className="cta-secondary" to="/membership/benefits">Explore member benefits</Link></div></div></section>
    </main>
  );
}

export default Home;