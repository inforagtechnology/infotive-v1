import useLegacy from '../useLegacy.js';
import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';
import '../site-pages.css';

const css = ['/style.css', '/responsive.css', '/footer-page.css', '/navbar.css'];
const js = [{ src: '/navbar.js' }];

export default function SiteLayout({ title, children }) {
  useLegacy({ title, css, js });
  return (
    <>
      <div id="navbar-container" style={{ zIndex: 9999, position: 'relative' }}><Navbar /></div>
      {children}
      <Footer />
    </>
  );
}
