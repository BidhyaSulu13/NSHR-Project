import { ArrowRight, ChevronRight } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import { contentForPath } from '../data/siteContent';

function ContentPage() {
  const { pathname } = useLocation();
  const content = contentForPath(pathname);

  if (!content) {
    return (
      <main id="main-content" className="page-main">
        <section className="page-hero"><div className="container">
          <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={15} /><span>Page not found</span></nav>
          <p className="eyebrow">404 · Not found</p><h1>We couldn’t find that page.</h1>
          <p className="page-lead">The page may have moved, or the address may be incorrect.</p>
          <Link className="button button-primary" to="/">Return to the homepage<ArrowRight size={17} /></Link>
        </div></section>
      </main>
    );
  }

  return (
    <main id="main-content" className="page-main">
      <section className="page-hero"><div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link><ChevronRight size={15} /><span>{content.title}</span></nav>
        <p className="eyebrow">{content.eyebrow}</p><h1>{content.title}</h1><p className="page-lead">{content.description}</p>
        {content.action && <Link className="button button-primary" to={content.action.href}>{content.action.label}<ArrowRight size={17} /></Link>}
      </div></section>
      <section className="section page-content"><div className="container">
        <div className="page-card-grid">
          {content.items.map((item) => {
            const internal = item.href?.startsWith('/');
            const CardTag = internal ? Link : item.href ? 'a' : 'article';
            const cardProps = internal ? { to: item.href } : item.href ? { href: item.href } : {};
            return (
              <CardTag className="content-card detail-card" key={item.title} {...cardProps}>
                {item.label && <span className="card-kicker">{item.label}</span>}
                <h2>{item.title}</h2><p>{item.description}</p>
                {item.details && <ul className="detail-list">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>}
                {item.meta && <span className="card-meta">{item.meta}</span>}
                {item.href && <span className="card-link">Explore<ArrowRight size={16} /></span>}
              </CardTag>
            );
          })}
        </div>
        <aside className="page-support"><div><p className="eyebrow">Stay connected</p><h2>Have a question about NSHR?</h2><p>Our Secretariat can help with membership, events, publications and association information.</p></div><Link className="button button-outline" to="/contact">Contact the Secretariat<ArrowRight size={17} /></Link></aside>
      </div></section>
    </main>
  );
}

export default ContentPage;
