import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbgybzyq';
const GOOGLE_MAPS_PIN_URL = 'https://maps.app.goo.gl/B6e6rGHBdumde3tG8';

export default function Contact() {
  const location = useLocation();
  const [tab, setTab] = useState(() =>
    new URLSearchParams(location.search).get('tab') === 'partner' ? 'partner' : 'parent'
  );
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('tab') === 'partner') {
      setTab('partner');
    }
    if (location.hash === '#inquiry-form') {
      const el = document.getElementById('inquiry-form');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    const formData = new FormData(e.target);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (res.ok) {
        setSubmitted(true);
        e.target.reset();
      } else {
        setErrorMsg('Something went wrong sending your message. Please try again or call/WhatsApp us directly.');
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <section className="relative bg-maroon text-white py-16 border-b-4 border-gold overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: "url('/images/hero-classroom.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Contact Us
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
            Visit or Reach Out Today
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl leading-relaxed">
            Whether you are inquiring about 2027 admissions or exploring a donor/investor
            partnership, our administration office is ready to assist you.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-12">
        {/* Contact Details + Map */}
        <div className="space-y-8">
          <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs space-y-5">
            <h2 className="font-display text-2xl font-bold text-maroon">School Office Details</h2>
            <div className="flex items-start gap-3 text-sm text-slate-700">
              <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-maroon">Physical &amp; Postal Address</p>
                <p>{SCHOOL_INFO.location}</p>
                <p>{SCHOOL_INFO.postalAddress}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-700">
              <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-maroon">Telephone</p>
                <p>
                  <a href="tel:+254722951183" className="hover:text-maroon underline-offset-2 hover:underline">
                    0722 951 183
                  </a>{' '}
                  /{' '}
                  <a href="tel:+254723359082" className="hover:text-maroon underline-offset-2 hover:underline">
                    0723 359 082
                  </a>
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-700">
              <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-maroon">Email</p>
                <a
                  href={`mailto:${SCHOOL_INFO.email}`}
                  className="hover:text-maroon underline-offset-2 hover:underline break-all"
                >
                  {SCHOOL_INFO.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-700">
              <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-maroon">Operating Hours</p>
                {SCHOOL_INFO.hours.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-xs h-72 bg-slate-100">
              <iframe
                title="Awinja Education Centre Location Map"
                src="https://www.google.com/maps?q=Koma,+Matungulu+West,+Machakos,+Kenya&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href={GOOGLE_MAPS_PIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-maroon hover:text-maroon-dark"
            >
              <MapPin className="w-4 h-4 text-gold" />
              Open exact school pin in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Inquiry Form */}
        <div
          id="inquiry-form"
          className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs h-fit scroll-mt-24"
        >
          <h2 className="font-display text-2xl font-bold text-maroon mb-4">Send an Inquiry</h2>
          <div className="flex gap-2 mb-6">
            <button
              type="button"
              onClick={() => {
                setTab('parent');
                setSubmitted(false);
                setErrorMsg('');
              }}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors ${
                tab === 'parent'
                  ? 'bg-maroon text-white'
                  : 'bg-cream text-slate-700 hover:bg-slate-200'
              }`}
            >
              Parent Admission Inquiry
            </button>
            <button
              type="button"
              onClick={() => {
                setTab('partner');
                setSubmitted(false);
                setErrorMsg('');
              }}
              className={`flex-1 py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors ${
                tab === 'partner'
                  ? 'bg-maroon text-white'
                  : 'bg-cream text-slate-700 hover:bg-slate-200'
              }`}
            >
              Investor / Donor Partnership
            </button>
          </div>

          {submitted ? (
            <div className="bg-cream border border-gold/60 rounded-xl p-6 text-center">
              <CheckCircle2 className="w-10 h-10 text-maroon mx-auto mb-3" />
              <h3 className="font-display text-xl font-bold text-maroon">Message Received!</h3>
              <p className="text-sm text-slate-600 mt-2">
                Thank you for reaching out. Your inquiry has been sent directly to our school
                office. For urgent assistance, call{' '}
                <a href="tel:+254722951183" className="font-semibold text-maroon">
                  0722 951 183
                </a>{' '}
                or email{' '}
                <a href={`mailto:${SCHOOL_INFO.email}`} className="font-semibold text-maroon">
                  {SCHOOL_INFO.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 px-5 py-2 rounded-full bg-maroon text-white text-xs font-semibold hover:bg-maroon-dark"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="hidden"
                name="inquiry_type"
                value={tab === 'parent' ? 'Parent Admission Inquiry' : 'Investor / Donor Partnership'}
              />
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder={tab === 'parent' ? 'Parent / Guardian Name' : 'Your Name / Organization'}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="07XX XXX XXX"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
              </div>
              {tab === 'parent' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Intended Grade for 2027
                  </label>
                  <select
                    name="grade"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon bg-white"
                  >
                    <option>Day Care</option>
                    <option>Playgroup</option>
                    <option>PP1</option>
                    <option>PP2</option>
                    <option>Grade 1</option>
                    <option>Grade 2</option>
                    <option>Grade 3</option>
                    <option>Grade 4</option>
                    <option>Grade 5 (New for 2027)</option>
                  </select>
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder={
                    tab === 'parent'
                      ? 'Ask about admissions, reporting dates, or school visits...'
                      : 'Tell us how you would like to partner with Awinja Education Centre...'
                  }
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                />
              </div>
              {errorMsg && (
                <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {errorMsg}
                </p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-full bg-maroon text-white text-sm font-semibold hover:bg-maroon-dark transition-colors disabled:opacity-60"
              >
                {submitting
                  ? 'Sending...'
                  : tab === 'parent'
                  ? 'Submit Admission Inquiry'
                  : 'Submit Partnership Inquiry'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}