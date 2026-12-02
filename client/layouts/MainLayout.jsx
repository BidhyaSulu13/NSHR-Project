
import { Outlet } from 'react-router-dom';

import Footer from '../src/components/layout/Footer';
import Header from '../src/components/layout/Header';

function MainLayout() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
}

export default MainLayout;
