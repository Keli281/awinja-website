import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export default function Footer() {
  return (
    <footer className="relative bg-maroon text-white border-t-4 border-gold overflow-hidden">
      {/* Subtle fixed background image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: "url('/images/community-group.jpg')" }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            {SCHOOL_INFO.name}
          </h3>
          <p className="text-gold-soft text-sm font-medium italic mt-2">
            &ldquo;{SCHOOL_INFO.motto}&rdquo;
          </p>
          <p className="text-white/80 text-sm mt-4 leading-relaxed">
            Delivering nurturing, values-based Kenyan CBC education from Day Care through Grade 5 in Koma, Matungulu West.
          </p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm text-white/85">
            <li><Link to="/" className="hover:text-gold transition-colors">Home</Link></li>
            <li><Link to="/about" className="hover:text-gold transition-colors">About Us &amp; Leadership</Link></li>
            <li><Link to="/academics" className="hover:text-gold transition-colors">CBC Academics</Link></li>
            <li><Link to="/admissions" className="hover:text-gold transition-colors">2027 Admissions &amp; Downloads</Link></li>
            <li><Link to="/journey" className="hover:text-gold transition-colors">Our Journey &amp; Partners</Link></li>
            <li><Link to="/contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
            Contact Details
          </h4>
          <ul className="space-y-3 text-sm text-white/85">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span>
                {SCHOOL_INFO.location}
                <br />
                {SCHOOL_INFO.postalAddress}
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <span className="flex flex-col">
                <a href="tel:+254722951183" className="hover:text-gold transition-colors">0722 951 183</a>
                <a href="tel:+254723359082" className="hover:text-gold transition-colors">0723 359 082</a>
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              <a
                href={`mailto:${SCHOOL_INFO.email}`}
                className="hover:text-gold transition-colors break-all"
              >
                {SCHOOL_INFO.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-gold mb-4">
            Connect With Us
          </h4>
          <p className="text-sm text-white/80 mb-4">
            Official social media pages coming soon. Follow our growth and term updates.
          </p>
          <div className="flex items-center gap-3">
            <a href="#facebook" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99H7.9v-2.89h2.54V9.8c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.89h-2.33v6.99C18.34 21.12 22 16.99 22 12z" /></svg>
            </a>
             <a href="#instagram" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
            </a>
            <a
              href="https://wa.me/254723359082"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0012.04 2zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.264 8.264 0 01-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.183 8.183 0 012.41 5.83c.02 4.54-3.68 8.23-8.22 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.84-.86 2.06s.88 2.39 1 2.56c.12.17 1.73 2.65 4.2 3.71.59.25 1.05.41 1.4.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
              </svg>
            </a>
            <a
              href={`mailto:${SCHOOL_INFO.email}`}
              aria-label="Email"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/70">
          <p>&copy; 2027 {SCHOOL_INFO.name}. All rights reserved.</p>
          <p>Established {SCHOOL_INFO.launched}</p>
        </div>
      </div>
    </footer>
  );
}