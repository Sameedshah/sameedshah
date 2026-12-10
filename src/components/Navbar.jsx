import config from '../config';
import { scrollToSection } from '../anim/smoothScroll';

/**
 * The label rides up on hover while a duplicate slides in beneath it — one
 * element, two lines, pure CSS (see .hover-link in main.css).
 */
export function HoverLink({ children, ...rest }) {
  return (
    <div className="hover-link" {...rest}>
      <div className="hover-in">
        {children}
        <div>{children}</div>
      </div>
    </div>
  );
}

// `target` scrolls within the page; `href` leaves the SPA (the blog is static HTML in /public/blog).
const LINKS = [
  { label: 'ABOUT', target: '#about' },
  { label: 'WORK', target: '#work' },
  { label: 'WRITING', href: '/blog/' },
  { label: 'CONTACT', target: '#contact' },
];

const go = (l) => (l.href ? window.location.assign(l.href) : scrollToSection(l.target));

export default function Navbar() {
  return (
    <header className="header">
      <div className="navbar-title" data-cursor="disable">
        <HoverLink>{config.developer.fullName}</HoverLink>
      </div>

      <a
        className="navbar-connect"
        href={`mailto:${config.contact.email}`}
        data-cursor="disable"
      >
        <HoverLink>{config.contact.email}</HoverLink>
      </a>

      <ul>
        {LINKS.map((l) => (
          <li key={l.label} data-cursor="disable" onClick={() => go(l)}>
            <HoverLink>{l.label}</HoverLink>
          </li>
        ))}
      </ul>
    </header>
  );
}
