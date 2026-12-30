import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe, MessageCircle, Share2, Users } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export default function Footer() {
  return (
    <footer className="bg-maroon text-white border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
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
            <li><Link to="/admissions" className="hover:text-gold transition-colors">2027 Admissions &amp; Fees</Link></li>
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
            <a
              href="#facebook"
              aria-label="Facebook (coming soon)"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
            >
              <Users className="w-4 h-4" />
            </a>
            <a
              href="#instagram"
              aria-label="Instagram (coming soon)"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a
              href="#whatsapp"
              aria-label="WhatsApp (coming soon)"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
            <a
              href="#share"
              aria-label="LinkedIn (coming soon)"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-gold hover:text-maroon flex items-center justify-center transition-colors"
            >
              <Share2 className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/70">
          <p>&copy; 2027 {SCHOOL_INFO.name}. All rights reserved.</p>
          <p>Established {SCHOOL_INFO.launched}</p>
        </div>
      </div>
    </footer>
  );
}