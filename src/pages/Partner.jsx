import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  Mail,
  MessageCircle,
  ShieldCheck,
  ToyBrick,
  Users,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xbgybzyq';

const GIVING_OPTIONS = [
  {
    title: 'Sponsor a Learner (1 Full Year)',
    description:
      'Bridge the gap for one student for a full academic year, helping cover tuition, assessments, and essential classroom supplies.',
    icon: GraduationCap,
  },
  {
    title: 'Multi-Year Scholarship',
    description:
      'Walk alongside a learner across Lower or Upper Primary so they stay in school consistently with uninterrupted mentorship.',
    icon: Users,
  },
  {
    title: 'Library & Learning Materials',
    description:
      'Donate CBC textbooks, storybooks, exercise books, desks, and classroom teaching aids that serve every cohort.',
    icon: BookOpen,
  },
  {
    title: 'Early Years Play Equipment',
    description:
      'Support safe indoor and outdoor play structures and sensory materials for our Day Care, Playgroup, PP1, and PP2 learners.',
    icon: ToyBrick,
  },
  {
    title: 'Infrastructure & Teacher Support',
    description:
      'Partner with us on permanent classroom expansion and sustaining dedicated, well-trained educators.',
    icon: Building2,
  },
];

export default function Partner() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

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
        setErrorMsg('Could not submit right now. Please try again or email us directly.');
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = `https://wa.me/254722951183?text=${encodeURIComponent(
    `Hello ${SCHOOL_INFO.name}, I would like to discuss partnering or supporting a learner.`
  )}`;

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-maroon text-white py-16 border-b-4 border-gold overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: "url('/images/community-group.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Partner &amp; Give
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2 max-w-3xl">
            Invest in High Potential Learners in Matungulu West
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl leading-relaxed">
            Serving families of modest means in Koma, {SCHOOL_INFO.name} pairs dignified family
            contributions with school subsidies and donor partnerships to deliver strong Kenyan CBC
            education.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#pledge-form"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gold text-maroon text-sm font-semibold hover:bg-gold-soft transition-colors"
            >
              Partner With Us
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/50 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-gold" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* The Tuition Gap Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Why Your Support Matters
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon mt-2">
            Understanding the Real Cost &amp; Funding Gap
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Our community includes hardworking families who care deeply about their children&apos;s
            education, yet full private school tuition is out of reach. Instead of lowering our
            standards, the school absorbs the difference each term; covering teacher salaries,
            learning materials, and daily operations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-7 border border-slate-200 border-t-4 border-t-slate-400 shadow-xs">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
              Kenya Private CBC Benchmark
            </p>
            <p className="font-display text-3xl font-bold text-slate-800 mt-3">
              KES 20,000 – 40,000+
            </p>
            <p className="text-xs text-slate-500 mt-1">per term (typical private school)</p>
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              Reflects the real cost of quality instruction, classroom resources, play equipment,
              and well-supported teachers across Kenya.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-7 border border-slate-200 border-t-4 border-t-gold shadow-xs">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              Current Family Contribution
            </p>
            <p className="font-display text-3xl font-bold text-maroon mt-3">
              KES 2,000 – 4,500
            </p>
            <p className="text-xs text-slate-500 mt-1">
              per term (~KES 6,000 – 13,500 per year)
            </p>
            <p className="text-sm text-slate-600 mt-4 leading-relaxed">
              Families contribute what they can with dignity. Roughly a fraction of typical market
              tuition, ensuring shared ownership without excluding children.
            </p>
          </div>

          <div className="bg-maroon text-white rounded-2xl p-7 border border-gold/40 border-t-4 border-t-gold shadow-md">
            <p className="text-xs font-bold uppercase tracking-widest text-gold">
              Where Partners Step In
            </p>
            <p className="font-display text-3xl font-bold text-white mt-3">
              Bridging the Gap
            </p>
            <p className="text-xs text-white/75 mt-1">Local &amp; global support welcome</p>
            <p className="text-sm text-white/85 mt-4 leading-relaxed">
              Your sponsorship, equipment donation, or institutional grant eases the operational
              strain so we can retain great teachers and expand safely into Grade 5 and beyond.
            </p>
          </div>
        </div>

        {/* Visual Cost-Sharing Breakdown */}
        <div className="mt-10 bg-white rounded-2xl p-7 sm:p-9 border border-slate-200 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-maroon">
                Where Every Term&apos;s Cost Goes
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Illustrative breakdown against a typical KES 20,000/term private CBC benchmark.
              </p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gold">
              Per Learner / Term
            </span>
          </div>

          {/* Stacked Bar */}
          <div className="w-full h-11 rounded-xl overflow-hidden flex shadow-inner bg-slate-100">
            <div
              className="bg-gold text-maroon flex items-center justify-center text-xs font-bold px-2"
              style={{ width: '20%' }}
              title="Family Contribution (~15% - 22%)"
            >
              ~20%
            </div>
            <div
              className="bg-maroon text-white flex items-center justify-center text-xs font-bold px-2"
              style={{ width: '80%' }}
              title="School Subsidy & Partner Funding Gap (~80%)"
            >
              ~80% Funding Gap (School &amp; Partners)
            </div>
          </div>

          {/* Legend */}
          <div className="mt-5 grid sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <span className="w-3.5 h-3.5 rounded-sm bg-gold shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-maroon">Family Contribution (~KES 2,000 – 4,500)</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Affordable termly fees paid with dignity by parents and guardians.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="w-3.5 h-3.5 rounded-sm bg-maroon shrink-0 mt-1" />
              <div>
                <p className="font-semibold text-maroon">
                  School Subsidy &amp; Partner Support (~KES 15,500 – 18,000+)
                </p>
                <p className="text-xs text-slate-600 mt-0.5">
                  Covers teachers, learning supplies, play equipment, and campus growth—where donor
                  and investor partnerships make the biggest impact.
                </p>
              </div>
            </div>
          </div>
        </div>
        
      </section>

      {/* Ways to Give */}
      <section className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Impact Opportunities
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon mt-2">
              Ways You Can Partner With Us
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GIVING_OPTIONS.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="bg-cream rounded-2xl p-7 border border-slate-200 border-t-4 border-t-maroon flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-maroon text-gold flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-maroon">{title}</h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed flex-1">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Pledge Form */}
      <section
        id="pledge-form"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-start scroll-mt-24"
      >
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            Stewardship &amp; Accountability
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon">
            Start a Conversation or Request Giving Details
          </h2>
          <p className="text-slate-600 leading-relaxed">
            Whether you are an individual sponsor in Kenya or abroad, a foundation, or an impact
            investor, we share official bank, wire, or M-Pesa giving details directly after your
            inquiry; alongside transparent updates on how your support is put to work.
          </p>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              Founded {SCHOOL_INFO.launched} by {SCHOOL_INFO.founder.name} (Kenyatta University)
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              Physical campus in Koma, Matungulu West with open visits
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              Direct email, phone, and WhatsApp communication with leadership
            </li>
          </ul>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={`mailto:${SCHOOL_INFO.email}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-maroon hover:text-maroon-dark"
            >
              <Mail className="w-4 h-4 text-gold" />
              {SCHOOL_INFO.email}
            </a>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs">
          <div className="flex items-center gap-2 text-maroon mb-4">
            <HeartHandshake className="w-5 h-5 text-gold" />
            <h3 className="font-display text-2xl font-bold">Partnership / Giving Form</h3>
          </div>

          {submitted ? (
            <div className="bg-cream border border-gold/60 rounded-xl p-6 text-center">
              <CheckCircle2 className="w-10 h-10 text-maroon mx-auto mb-3" />
              <h4 className="font-display text-xl font-bold text-maroon">Thank You!</h4>
              <p className="text-sm text-slate-600 mt-2">
                Your partnership inquiry has been sent to our leadership team. We will follow up
                shortly with official giving details and next steps.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 px-5 py-2 rounded-full bg-maroon text-white text-xs font-semibold hover:bg-maroon-dark"
              >
                Submit Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="inquiry_type" value="Partner / Donor Page Pledge" />
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Full Name / Organization
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name or organization"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Country / Location
                  </label>
                  <input
                    type="text"
                    name="country"
                    placeholder="e.g. Kenya, USA, UK"
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  How would you like to help?
                </label>
                <select
                  name="interest"
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon bg-white"
                >
                  <option>Sponsor a Learner (1 Full Year)</option>
                  <option>Multi-Year Scholarship</option>
                  <option>Library &amp; Learning Materials</option>
                  <option>Early Years Play Equipment</option>
                  <option>Infrastructure / Classroom Expansion</option>
                  <option>Institutional Grant / Investment</option>
                  <option>Request Bank / Wire / M-Pesa Details</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  required
                  placeholder="Share any questions or how you would like to partner with us..."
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
                {submitting ? 'Sending...' : 'Request Partnership & Giving Details'}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}