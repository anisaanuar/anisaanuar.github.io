import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteHeader from './SiteHeader.jsx';
import SocialLinks from './SocialLinks.jsx';

// A new page starts at the top (or at the part its link names, such as #guest-appearances).
function ScrollToPart() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to the content
      </a>
      <ScrollToPart />
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <SocialLinks />
      </footer>
    </>
  );
}
