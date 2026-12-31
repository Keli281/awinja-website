import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ChevronDown, Mail, Menu, Phone, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

function SocialIcons({ className = 'w-4 h-4' }) {
  const iconBtnClass =
    'w-6 h-6 flex items-center justify-center hover:text-gold transition-colors';

  return (
    <div className="flex items-center gap-2">
      <a href="#facebook" aria-label="Facebook" className={iconBtnClass}>
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12z" />
        </svg>
      </a>
      <a href="#instagram" aria-label="Instagram" className={iconBtnClass}>
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      </a>
      <a
        href="https://wa.me/254723359082"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp"
        className={iconBtnClass}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 012.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.06s.88 2.39 1 2.56c.12.17 1.73 2.65 4.2 3.71.59.25 1.05.41 1.4.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
        </svg>
      </a>
      <a href={`mailto:${SCHOOL_INFO.email}`} aria-label="Email" className={iconBtnClass}>
        <Mail className={className} strokeWidth={2.25} />
      </a>
    </div>
  );
}

const ABOUT_DROPDOWN = [
  { to: '/about', label: 'Our Story & Leadership' },
  { to: '/about#mission', label: 'Our Mission' },
  { to: '/about#vision', label: 'Our Vision' },
  { to: '/about#core-values', label: 'Core Values' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const linkClass = ({ isActive }) =>
    `inline-flex items-center text-sm font-medium border-b-2 pb-1 transition-colors ${
      isActive
        ? 'text-maroon font-semibold border-gold'
        : 'text-slate-700 hover:text-maroon border-transparent'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
      {/* Top Utility Bar */}
      <div className="bg-maroon text-white text-xs hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between">
          <SocialIcons className="w-4 h-4 text-gold-soft" />
          <div className="flex items-center gap-6">
            <a
              href="tel:+254722951183"
              className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              0722 951 183 / 0723 359 082
            </a>
            <a
              href={`mailto:${SCHOOL_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-gold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-gold" />
              {SCHOOL_INFO.email}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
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
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>

          {/* About Dropdown */}
          <div
            className="relative flex items-center"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 text-sm font-medium border-b-2 pb-1 transition-colors ${
                  isActive
                    ? 'text-maroon font-semibold border-gold'
                    : 'text-slate-700 hover:text-maroon border-transparent'
                }`
              }
            >
              About Us
              <ChevronDown className="w-3.5 h-3.5" />
            </NavLink>
            {aboutOpen && (
              <div className="absolute left-0 top-full pt-2 w-56">
                <div className="bg-white rounded-xl shadow-lg border border-slate-200 py-2 overflow-hidden">
                  {ABOUT_DROPDOWN.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      onClick={() => setAboutOpen(false)}
                      className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-maroon/5 hover:text-maroon font-medium transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/academics" className={linkClass}>
            Academics
          </NavLink>
          <NavLink to="/admissions" className={linkClass}>
            Admissions
          </NavLink>
          <NavLink to="/journey" className={linkClass}>
            Our Journey
          </NavLink>
          <NavLink to="/partner" className={linkClass}>
            Partner
          </NavLink>
          <NavLink to="/contact" className={linkClass}>
            Contact
          </NavLink>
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

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1.5">
          <NavLink to="/" end onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            Home
          </NavLink>
          <div className="pl-3 space-y-1 border-l-2 border-gold/50 ml-3 my-1">
            {ABOUT_DROPDOWN.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="block px-3 py-1.5 text-sm text-slate-600 hover:text-maroon"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <NavLink to="/academics" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            Academics
          </NavLink>
          <NavLink to="/admissions" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            Admissions
          </NavLink>
          <NavLink to="/journey" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            Our Journey
          </NavLink>
          <NavLink to="/partner" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            Partner
          </NavLink>
          <NavLink to="/contact" onClick={() => setOpen(false)} className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50">
            Contact
          </NavLink>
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