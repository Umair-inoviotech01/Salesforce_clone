import { Outlet, useLocation } from 'react-router-dom';
import Footer from '../components/layout/Footer.jsx';
import Header from '../components/layout/Header.jsx';
import PromoBar from '../components/layout/PromoBar.jsx';

function MainLayout() {
  const isHomepage = useLocation().pathname === '/';

  return (
    <div className="app-shell flex min-h-screen flex-col">
      <a
        href="#main-content"
        className="bg-sf-navy text-sf-white focus:top-2 absolute top-[-40px] left-2 z-[100] rounded px-3 py-2 focus:absolute"
      >
        Skip to content
      </a>
      {/* Live salesforce.com order: global nav, then promo strip, then page content */}
      <Header />
      {!isHomepage && <PromoBar />}
      <div id="main-content" className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

export default MainLayout;
