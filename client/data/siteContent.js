export const navigation = [
  { label: 'About', to: '/about' },
  { label: 'Membership', to: '/membership' },
  { label: 'Education', to: '/education-events' },
  { label: 'Events', to: '/events' },
  { label: 'Research', to: '/research' },
  { label: 'Governance', to: '/elections' },
  { label: 'Community', to: '/public-relations' },
  { label: 'News', to: '/news' },
  { label: 'Contact', to: '/contact' },
];

const page = (eyebrow, title, description, items, action) => ({
  eyebrow,
  title,
  description,
  items,
  action,
});

export const sitePages = {
  '/about': page(
    'Who we are',
    'A professional association built around collaboration and public trust',
    'NSHR brings healthcare professionals across specialties together around shared standards of practice, continuing education, research and public service.',
    [
      { title: 'Our mission', description: 'Advance professional excellence through education, research, ethical practice and collaboration among members.', href: '/about/mission-vision', label: 'Mission & vision' },
      { title: 'Executive committee', description: 'Meet the leadership guiding the association’s programmes, standards and governance.', href: '/about/committee', label: 'Leadership' },
      { title: 'Organizational structure', description: 'Learn how NSHR is organized and how decisions are made on behalf of members.', href: '/about/structure', label: 'Governance' },
      { title: 'Our history', description: 'Discover the people and milestones behind the association.', href: '/about/history', label: 'About NSHR' },
    ],
  ),
  '/about/mission-vision': page(
    'Our purpose',
    'Mission & vision',
    'We connect practitioners, educators and researchers to strengthen professional practice and improve public wellbeing.',
    [
      { title: 'Our mission', description: 'To advance professional excellence through education, research, ethical practice and collaboration among members.' },
      { title: 'Our vision', description: 'A connected professional community recognised for its contribution to health, knowledge and public wellbeing.' },
      { title: 'Our commitments', description: 'Continuing education, research support, ethical standards and meaningful community health engagement.' },
    ],
  ),
  '/about/committee': page(
    'Leadership',
    'Executive committee',
    'The committee guides NSHR programmes, standards and governance. Profiles and terms are published after confirmation by the Secretariat.',
    [
      { title: 'President', description: 'Profile and tenure will be published by the Secretariat once confirmed.', label: 'P' },
      { title: 'Vice President', description: 'Profile and tenure will be published by the Secretariat once confirmed.', label: 'VP' },
      { title: 'General Secretary', description: 'Profile and tenure will be published by the Secretariat once confirmed.', label: 'GS' },
      { title: 'Secretary', description: 'Profile and tenure will be published by the Secretariat once confirmed.', label: 'S' },
      { title: 'Treasurer', description: 'Profile and tenure will be published by the Secretariat once confirmed.', label: 'T' },
    ],
    { label: 'View former committees', href: '/about/former-committees' },
  ),
  '/about/former-committees': page(
    'Leadership archive',
    'Former committees',
    'Previous committee records are preserved here to support transparency and the continuity of the association.',
    [{ title: 'Committee archive', description: 'Committee names, qualifications and tenure will be added after records are verified by the Secretariat.' }],
  ),
  '/about/structure': page(
    'Governance',
    'Organizational structure',
    'NSHR works through elected leadership, committees and member participation to guide its professional and public-service programmes.',
    [
      { title: 'Executive committee', description: 'Provides organizational leadership and oversees approved programmes.' },
      { title: 'Member participation', description: 'Members contribute through education, research, community and governance activities.' },
      { title: 'Transparent processes', description: 'Policies, terms and election information are published for member access.' },
    ],
  ),
  '/about/history': page(
    'Our story',
    'The NSHR community',
    'NSHR is a national platform for collaboration across healthcare specialties, education and public service.',
    [{ title: 'A shared professional purpose', description: 'The association brings practitioners, educators and researchers together to support professional learning and community wellbeing.' }],
  ),
  '/membership': page(
    'Membership',
    'Two routes into the professional community',
    'Choose the membership category that matches your stage of practice. Requirements and fees are set by the Secretariat and published here.',
    [
      { title: 'Life membership', description: 'A single enrolment for members who wish to support the association for the long term.', label: 'Life', href: '/membership/life', details: ['No annual renewal', 'Priority programme registration', 'Directory recognition', 'Governance and election eligibility'] },
      { title: 'General membership', description: 'Annual membership for professionals in active practice, teaching or research.', label: 'General', href: '/membership/general', details: ['Webinars, workshops and conferences', 'Member resources and publications', 'Professional networking', 'Member communications'] },
    ],
    { label: 'Apply for membership', href: '/membership/apply' },
  ),
  '/membership/life': page(
    'Membership category',
    'Life membership',
    'A single enrolment for professionals who wish to support NSHR for the long term.',
    [{ title: 'Member benefits', description: 'Life members receive directory recognition, access to member resources and eligibility to participate in association governance.', label: 'Fee', meta: 'Published by the Secretariat' }],
    { label: 'Membership information', href: '/membership/apply' },
  ),
  '/membership/general': page(
    'Membership category',
    'General membership',
    'Annual membership for professionals in active practice, teaching or research.',
    [{ title: 'Member benefits', description: 'General members can take part in educational programmes, access publications and connect with professional committees.', label: 'Fee', meta: 'Published by the Secretariat' }],
    { label: 'Membership information', href: '/membership/apply' },
  ),
  '/membership/benefits': page(
    'Member resources',
    'Membership benefits',
    'Connect with colleagues, keep learning and contribute to the profession.',
    [
      { title: 'Continuing education', description: 'Member access to webinars, workshops and conferences.' },
      { title: 'Professional resources', description: 'Publications, guidelines and member announcements in one place.' },
      { title: 'Community and governance', description: 'Opportunities to contribute to committees, elections and public-service activities.' },
    ],
    { label: 'Explore membership', href: '/membership' },
  ),
  '/membership/directory': page(
    'Member network',
    'Member directory',
    'A directory helps members connect across specialties. Public member details are shared only with permission and after verification.',
    [{ title: 'Directory access', description: 'Directory information will be available to verified members when the Secretariat publishes the member access process.' }],
  ),
  '/membership/apply': page(
    'Join NSHR',
    'Become part of the professional community',
    'Membership requirements and fees are confirmed by the Secretariat. Contact the team for current application guidance and required documents.',
    [
      { title: 'Choose a category', description: 'Review life and general membership to find the option that suits your professional stage.', href: '/membership', label: 'Membership' },
      { title: 'Request application guidance', description: 'The Secretariat can share current eligibility criteria, fees and submission instructions.', href: '/contact', label: 'Contact' },
    ],
    { label: 'Contact the Secretariat', href: '/contact' },
  ),
  '/education': page(
    'Education & professional development',
    'Learning that keeps practice current',
    'Webinars, workshops, conferences and training programmes designed with the professional community across specialties.',
    [
      { title: 'Clinical Update Webinar Series: Multidisciplinary Case Review', description: 'A moderated case-based session exploring coordinated care pathways.', label: 'Webinar', meta: '18 Dec 2026 · Online' },
      { title: 'Practical Workshop: Evidence Appraisal for Busy Clinicians', description: 'Guided practice in evaluating study design, bias and applicability.', label: 'Workshop', meta: '5 Dec 2026 · Secretariat Hall' },
      { title: 'Annual Professional Conference', description: 'Keynotes, abstract presentations and practical workshops for the community.', label: 'Conference', meta: '12 Feb 2027 · National Convention Centre' },
    ],
    { label: 'Browse all education events', href: '/education-events' },
  ),
  '/education-events': page(
    'Education & professional development',
    'Programmes for every stage of practice',
    'Explore upcoming webinars, workshops, conferences and training programmes from NSHR.',
    [
      { title: 'Clinical Update Webinar Series: Multidisciplinary Case Review', description: 'A moderated case-based session where specialists discuss complex presentations and coordinated care.', label: 'Webinar', meta: '18 Dec 2026 · Online' },
      { title: 'Practical Workshop: Evidence Appraisal for Busy Clinicians', description: 'Hands-on training in appraising study design, bias and applicability.', label: 'Workshop', meta: '5 Dec 2026 · Secretariat Hall' },
      { title: 'Annual Professional Conference', description: 'The flagship gathering of the professional community.', label: 'Conference', meta: '12 Feb 2027 · National Convention Centre' },
      { title: 'Professional Training Programme', description: 'Structured learning created with experienced practitioners and educators.', label: 'Training', meta: 'Registration details from the Secretariat' },
    ],
    { label: 'Ask about a programme', href: '/contact' },
  ),
  '/events': page(
    'Events & activities',
    'Where the community meets',
    'Annual programmes, professional gatherings and community activities organised by NSHR and its committees.',
    [
      { title: 'Annual General Meeting and Professional Forum', description: 'Members review annual activities, reporting and the programme for the coming term.', label: '24 Jan', meta: '24 Jan 2027 · Secretariat, Main Auditorium' },
      { title: 'Community Health Screening Day', description: 'Volunteer members provide screening, counselling and referral guidance.', label: '13 Dec', meta: '13 Dec 2026 · Community Hall, District 4' },
      { title: 'Blood Donation Drive with Partner Hospitals', description: 'A coordinated donation drive supported by member volunteers.', label: '10 Jan', meta: '10 Jan 2027 · Partner Hospital Campus' },
    ],
    { label: 'View education programmes', href: '/education-events' },
  ),
  '/research': page(
    'Research & publications',
    'Knowledge the profession can rely on',
    'Peer-reviewed articles, journals, newsletters and professional guidelines published by NSHR.',
    [
      { title: 'Practice Patterns in Multidisciplinary Care: A National Survey', description: 'A survey identifying opportunities for coordinated care and continuing education.', label: 'Research article', meta: '2 Nov 2026' },
      { title: 'NSHR Professional Journal, Volume 1', description: 'Peer-reviewed articles, reviews and commentary contributed by members.', label: 'Journal', meta: '15 Oct 2026' },
      { title: 'Quarterly Newsletter', description: 'Organizational updates, member achievements and upcoming educational activities.', label: 'Newsletter', meta: '30 Sep 2026' },
      { title: 'Professional guidelines and resources', description: 'Guidance and learning resources for the professional community.', label: 'Guidelines' },
    ],
    { label: 'Browse publications', href: '/publications' },
  ),
  '/publications': page(
    'Research & publications',
    'Publications and professional resources',
    'Browse journals, research, newsletters and practical guidance from the NSHR community.',
    [
      { title: 'NSHR Professional Journal, Volume 1', description: 'Peer-reviewed articles, reviews and commentary contributed by members.', label: 'Journal', meta: '15 Oct 2026' },
      { title: 'Quarterly Newsletter', description: 'Organizational updates, member achievements and upcoming educational activities.', label: 'Newsletter', meta: '30 Sep 2026' },
      { title: 'Hand Fellowship Programme: Application and Curriculum Outline', description: 'Eligibility, rotation structure and supervision arrangements.', label: 'Publication', meta: '18 Aug 2026' },
      { title: 'CSTS Training Series: Course Schedule and Registration Guide', description: 'Course dates, venue details and registration steps.', label: 'Publication', meta: '5 Jul 2026' },
    ],
  ),
  '/elections': page(
    'Election & governance',
    'Transparent processes, published outcomes',
    'Organizational elections and governance information are documented openly. Public election information is separate from any private voting process.',
    [
      { title: 'Election notices', description: 'Official notices, schedules and nomination announcements from the Election Committee.', href: '/elections/notices', label: 'Notices' },
      { title: 'Election results', description: 'Published outcomes and archived results from previous organizational elections.', href: '/elections/results', label: 'Results' },
      { title: 'Governance', description: 'Committee structure, terms of office and procedures that guide decision-making.', href: '/about/structure', label: 'Governance' },
      { title: 'Eligibility & procedure', description: 'Information about nominations, eligibility checks and election procedures.', href: '/elections/procedure', label: 'Procedure' },
    ],
  ),
  '/elections/notices': page(
    'Election information',
    'Election notices',
    'Official schedules, nomination announcements and guidance are published here when confirmed by the Election Committee.',
    [{ title: 'Coming notices', description: 'There are no confirmed election notices to display right now. Please check back for updates from the Election Committee.' }],
  ),
  '/elections/results': page(
    'Election information',
    'Election results',
    'Published outcomes and archived results are maintained for transparent organizational records.',
    [{ title: 'Published results', description: 'Results will be posted after they are verified and formally released by the Election Committee.' }],
  ),
  '/elections/procedure': page(
    'Election information',
    'Eligibility & procedure',
    'Eligibility, nominations and election procedures are governed by the association’s approved rules.',
    [{ title: 'Member guidance', description: 'Contact the Secretariat for current eligibility criteria and approved election procedures.' }],
    { label: 'Contact the Secretariat', href: '/contact' },
  ),
  '/public-relations': page(
    'Public relations & community',
    'Professional expertise in service of the community',
    'Health awareness programmes, blood donation drives, outreach and public campaigns organised with members and partner institutions.',
    [
      { title: 'Community Blood Donation Programme', description: 'Member volunteers support a coordinated donation drive with partner hospitals.', label: 'Blood donation', meta: '8 Nov 2026 · Partner Hospital Campus' },
      { title: 'Public Health Awareness Campaign', description: 'Community outreach and practical health information delivered with local partners.', label: 'Health awareness', meta: '22 Oct 2026 · District Community Centres' },
      { title: 'Community screening and referral', description: 'Volunteer-led screening, counselling and referral guidance for local communities.', label: 'Outreach' },
    ],
  ),
  '/news': page(
    'News & updates',
    'Announcements from the Secretariat',
    'Organizational notices, membership updates, professional achievements and educational announcements.',
    [
      { title: 'Membership renewal window opens for the coming term', description: 'General members can renew through the member dashboard. Renewal guidance is published by the Secretariat.', label: 'Membership', meta: '20 Nov 2026' },
      { title: 'Call for abstracts: Annual Professional Conference', description: 'Abstract submissions are invited across specialties for the upcoming conference programme.', label: 'Education', meta: '12 Nov 2026' },
      { title: 'Election notice: nominations for Executive Committee positions', description: 'The Election Committee publishes the nomination timeline and eligibility requirements.', label: 'Governance', meta: '4 Nov 2026' },
    ],
  ),
  '/jobs': page(
    'Careers',
    'Professional opportunities',
    'Explore career announcements shared with the NSHR community. Listings are published when verified by the Secretariat.',
    [{ title: 'No current listings', description: 'There are no verified vacancies to display at the moment. Contact NSHR to share an opportunity with members.' }],
    { label: 'Contact the Secretariat', href: '/contact' },
  ),
  '/contact': page(
    'Get in touch',
    'Contact the NSHR Secretariat',
    'For membership, programmes, publications and organizational enquiries, contact the Secretariat.',
    [
      { title: 'Email', description: 'info@nshr.org', label: 'Email us', href: 'mailto:info@nshr.org' },
      { title: 'Telephone', description: '+000 000 0000', label: 'Call the Secretariat', href: 'tel:+0000000000' },
      { title: 'Office hours', description: 'Contact the Secretariat for current office hours and appointment information.', label: 'Secretariat' },
    ],
  ),
  '/member-login': page(
    'Member access',
    'Member login',
    'Member access details will be shared by the Secretariat. For help with your account, get in touch with the membership team.',
    [{ title: 'Need help signing in?', description: 'Contact the Secretariat to confirm your member account and access instructions.', href: '/contact', label: 'Contact support' }],
  ),
};

export const contentForPath = (pathname) => {
  if (sitePages[pathname]) return sitePages[pathname];

  if (pathname.startsWith('/events/')) {
    return page('Events & activities', 'Event details', 'Programme details are confirmed by the Secretariat. Contact NSHR for the latest schedule and registration information.', [
      { title: 'Programme information', description: 'Event dates, venues and registration guidance are published when confirmed.' },
    ], { label: 'All events', href: '/events' });
  }

  if (pathname.startsWith('/education-events/')) {
    return page('Education programme', 'Programme details', 'Programme details are confirmed by the Secretariat. Contact NSHR for the latest schedule and registration information.', [
      { title: 'Programme information', description: 'Session details and registration guidance are published when confirmed.' },
    ], { label: 'All education events', href: '/education-events' });
  }

  if (pathname.startsWith('/research/')) {
    return page('Research & publications', 'Publication details', 'Publication files and citation information are provided on each item when available.', [
      { title: 'Publication information', description: 'Contact the Secretariat for access to this resource.' },
    ], { label: 'Browse research', href: '/research' });
  }

  return null;
};
