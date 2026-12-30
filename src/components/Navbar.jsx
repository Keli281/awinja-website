import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/journey', label: 'Our Journey' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-maroon font-semibold border-b-2 border-gold pb-1'
        : 'text-slate-700 hover:text-maroon pb-1'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
        <div className="bg-maroon text-white text-xs hidden sm:block">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
                <div className="flex items-center gap-5">
                <a href="tel:+254722951183" className="hover:text-gold transition-colors">
                    0722 951 183 / 0723 359 082
                </a>
                <a href="mailto:awinjaeducationcentre@gmail.com" className="hover:text-gold transition-colors">
                    awinjaeducationcentre@gmail.com
                </a>
                </div>
                <span className="text-gold-soft font-medium">
                Koma, Matungulu West
                </span>
            </div>
            </div> 
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0">
          {!logoFailed ? (
            <img
              src="/images/logo.jpeg"
              alt={`${SCHOOL_INFO.name} Logo`}
              onError={() => setLogoFailed(true)}
              className="w-12 h-12 rounded-full object-cover border border-gold/40 bg-white"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-maroon text-gold flex items-center justify-center font-display font-bold text-lg border border-gold">
              A
            </div>
          )}
          <div className="leading-none">
            <span className="block font-sans text-2xl font-extrabold tracking-wide text-maroon uppercase">
                Awinja
            </span>
            <span className="block font-sans text-[11px] font-bold tracking-[0.14em] text-maroon uppercase mt-0.5">
                Education Centre
            </span>
            </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center">
          <Link
            to="/apply"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-maroon text-white text-sm font-semibold hover:bg-maroon-dark transition-colors border border-maroon shadow-xs"
          >
            Apply for 2027
          </Link>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden p-2 rounded-lg text-maroon hover:bg-maroon/5 transition-colors"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-maroon/5 text-maroon font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/apply"
            onClick={() => setOpen(false)}
            className="block mt-3 text-center px-5 py-2.5 rounded-full bg-maroon text-white text-sm font-semibold hover:bg-maroon-dark transition-colors"
          >
            Apply for 2027
          </Link>
        </div>
      )}
    </header>
  );
}