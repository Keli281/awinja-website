import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MessageCircle, ArrowLeft } from 'lucide-react';
import { FEE_STRUCTURE_2027, SCHOOL_INFO } from '../data/schoolData';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbgybzyq';

const INITIAL_FORM = {
  learnerName: '',
  dob: '',
  gender: '',
  grade: 'Playgroup',
  previousSchool: '',
  parentName: '',
  phone: '',
  email: '',
  notes: '',
};

export default function Apply() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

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
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setErrorMsg(
          'Could not submit your application right now. Please try again or reach us on WhatsApp / phone.'
        );
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const summaryText = [
    `2027 Admission Application - ${SCHOOL_INFO.name}`,
    `Learner Name: ${form.learnerName}`,
    `Date of Birth: ${form.dob || 'Not provided'}`,
    `Gender: ${form.gender || 'Not provided'}`,
    `Intended Grade (2027): ${form.grade}`,
    `Previous School: ${form.previousSchool || 'None / First Time'}`,
    `Parent/Guardian: ${form.parentName}`,
    `Phone: ${form.phone}`,
    `Email: ${form.email || 'Not provided'}`,
    `Additional Notes: ${form.notes || 'None'}`,
  ].join('\n');

  const whatsappUrl = `https://wa.me/254722951183?text=${encodeURIComponent(summaryText)}`;
  const mailtoUrl = `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(
    `2027 Admission Application: ${form.learnerName} (${form.grade})`
  )}&body=${encodeURIComponent(summaryText)}`;

  return (
    <div>
      {/* Header */}
      <section className="relative bg-maroon text-white py-16 border-b-4 border-gold overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: "url('/images/hero-classroom.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/admissions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-gold hover:text-gold-soft mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Admissions &amp; Fees
          </Link>
          <h1 className="font-display text-4xl sm:text-5xl font-bold">
            Apply for 2027 Admission
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl leading-relaxed">
            Complete the form below to submit your child&apos;s application for Academic Year 2027
            at {SCHOOL_INFO.name}.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {submitted ? (
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gold/60 shadow-sm text-center">
            <CheckCircle2 className="w-14 h-14 text-maroon mx-auto mb-4" />
            <h2 className="font-display text-3xl font-bold text-maroon">
              Application Received!
            </h2>
            <p className="text-slate-600 mt-3 max-w-xl mx-auto leading-relaxed">
              Thank you, <span className="font-semibold text-maroon">{form.parentName}</span>. Your
              application for <span className="font-semibold text-maroon">{form.learnerName}</span>{' '}
              ({form.grade}) has been sent to our admissions office. You can also follow up directly
              using either button below:
            </p>

            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-maroon text-white text-sm font-semibold hover:bg-maroon-dark transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold" />
                Follow Up on WhatsApp
              </a>
              <a
                href={mailtoUrl}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-maroon text-maroon text-sm font-semibold hover:bg-maroon/5 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Send a Copy via Email
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap justify-center gap-4 text-xs">
              <button
                type="button"
                onClick={() => {
                  setForm(INITIAL_FORM);
                  setSubmitted(false);
                  setErrorMsg('');
                }}
                className="font-semibold text-maroon hover:underline"
              >
                Submit Another Application
              </button>
              <span className="text-slate-300">|</span>
              <Link to="/" className="font-semibold text-slate-600 hover:text-maroon">
                Return to Home
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl p-7 sm:p-10 border border-slate-200 shadow-xs space-y-8"
          >
            <input type="hidden" name="inquiry_type" value="2027 Admission Application" />

            {/* Learner Details */}
            <div>
              <h2 className="font-display text-2xl font-bold text-maroon pb-3 border-b border-slate-200">
                1. Learner Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-5 mt-5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Learner&apos;s Full Name *
                  </label>
                  <input
                    type="text"
                    name="learnerName"
                    required
                    value={form.learnerName}
                    onChange={handleChange}
                    placeholder="e.g. Jane Doe"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Date of Birth *
                  </label>
                  <input
                    type="date"
                    name="dob"
                    required
                    value={form.dob}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Gender *
                  </label>
                  <select
                    name="gender"
                    required
                    value={form.gender}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon bg-white"
                  >
                    <option value="">Select gender</option>
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Intended Grade for 2027 *
                  </label>
                  <select
                    name="grade"
                    required
                    value={form.grade}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon bg-white"
                  >
                    {FEE_STRUCTURE_2027.map((row) => (
                      <option key={row.grade} value={row.grade}>
                        {row.grade}
                        {row.isNew ? ' (New for 2027)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Previous School (if transferring)
                  </label>
                  <input
                    type="text"
                    name="previousSchool"
                    value={form.previousSchool}
                    onChange={handleChange}
                    placeholder="Leave blank if first school"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
              </div>
            </div>

            {/* Parent / Guardian Details */}
            <div>
              <h2 className="font-display text-2xl font-bold text-maroon pb-3 border-b border-slate-200">
                2. Parent / Guardian Details
              </h2>
              <div className="grid sm:grid-cols-2 gap-5 mt-5">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Parent / Guardian Full Name *
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    required
                    value={form.parentName}
                    onChange={handleChange}
                    placeholder="Full name"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="07XX XXX XXX"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Additional Notes or Questions (Optional)
                  </label>
                  <textarea
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Preferred visit date, special learning needs, or any questions..."
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
                {errorMsg}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-maroon text-white text-sm font-semibold hover:bg-maroon-dark transition-colors shadow-xs disabled:opacity-60"
              >
                {submitting ? 'Submitting Application...' : 'Submit 2027 Application'}
              </button>
              <p className="text-xs text-slate-500 text-center mt-3">
                Copies of the Birth Certificate, Parent ID, and passport photos will be requested at
                the school office during placement.
              </p>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}