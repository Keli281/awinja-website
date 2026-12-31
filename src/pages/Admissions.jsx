import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ClipboardList,
  Download,
  FileText,
  HeartHandshake,
  Mail,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  Users,
} from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

export default function Admissions() {
  const feeRequestText = `Hello ${SCHOOL_INFO.name}, I would like to request the official 2027 Fee Structure and admission details.`;
  const whatsappUrl = `https://wa.me/254722951183?text=${encodeURIComponent(feeRequestText)}`;
  const mailtoUrl = `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(
    'Request for 2027 Fee Structure'
  )}&body=${encodeURIComponent(feeRequestText)}`;

  return (
    <div>
      {/* Subtle Background Banner */}
      <section className="relative bg-maroon text-white py-16 border-b-4 border-gold overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: "url('/images/students-writing.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Admissions 2027
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
            Enrollment &amp; Tuition Model
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl leading-relaxed">
            Vacancies are now open for Academic Year 2027 across Day Care, Playgroup, PP1, PP2, and
            Grades 1 through 5.
          </p>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-display text-3xl font-bold text-maroon mb-8">
          Simple 3-Step Enrollment Process
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-7 border border-slate-200 border-t-4 border-t-gold">
            <ClipboardList className="w-7 h-7 text-maroon mb-3" />
            <span className="text-xs font-bold uppercase tracking-widest text-gold">Step 1</span>
            <h3 className="font-display text-xl font-bold text-maroon mt-1">Inquiry &amp; Visit</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Call or visit the school office along Kantafu - Misuuni Road to meet our team and tour
              the classrooms.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-7 border border-slate-200 border-t-4 border-t-gold">
            <FileText className="w-7 h-7 text-maroon mb-3" />
            <span className="text-xs font-bold uppercase tracking-widest text-gold">Step 2</span>
            <h3 className="font-display text-xl font-bold text-maroon mt-1">Submit Form &amp; Docs</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Complete the official admission form and attach the learner&apos;s required documents
              at the administration office.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-7 border border-slate-200 border-t-4 border-t-gold">
            <UserCheck className="w-7 h-7 text-maroon mb-3" />
            <span className="text-xs font-bold uppercase tracking-widest text-gold">Step 3</span>
            <h3 className="font-display text-xl font-bold text-maroon mt-1">Placement &amp; Orientation</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              Receive class placement confirmation, uniform details, and Term reporting dates.
            </p>
          </div>
        </div>
      </section>

      {/* Subsidized Tuition & Shared-Impact Model */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Accessible Quality Education
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon mt-1">
              Our Subsidized Tuition &amp; Shared-Impact Model
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed">
              At {SCHOOL_INFO.name}, we believe strong foundational CBC education should never be
              out of reach. To keep learning accessible for families in Matungulu West while
              maintaining high teaching standards, our tuition operates on a dignified shared cost
              model.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-cream rounded-2xl p-7 border border-slate-200 border-t-4 border-t-maroon">
              <Users className="w-7 h-7 text-maroon mb-3" />
              <h3 className="font-display text-xl font-bold text-maroon">Family Contribution</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Parents and guardians actively invest in their children&apos;s education through
                affordable, structured termly fees—building shared ownership and dignity.
              </p>
            </div>
            <div className="bg-cream rounded-2xl p-7 border border-slate-200 border-t-4 border-t-gold">
              <ShieldCheck className="w-7 h-7 text-maroon mb-3" />
              <h3 className="font-display text-xl font-bold text-maroon">School Subsidy</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                To keep classrooms small and standards high, the school absorbs a meaningful share of
                actual delivery costs rather than pricing out local families.
              </p>
            </div>
            <div className="bg-cream rounded-2xl p-7 border border-slate-200 border-t-4 border-t-maroon">
              <HeartHandshake className="w-7 h-7 text-maroon mb-3" />
              <h3 className="font-display text-xl font-bold text-maroon">Partner &amp; Sponsor Support</h3>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                Donations, sponsorships, and institutional partnerships help bridge the remaining
                gap—funding classroom expansion, learning materials, and scholarships.
              </p>
            </div>
          </div>

          {/* Request Fee Structure Box */}
          <div className="bg-maroon rounded-2xl p-8 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-gold/40">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold">Request the 2027 Fee Structure</h3>
              <p className="text-sm text-white/85 mt-2 leading-relaxed">
                Official grade-by-grade fee schedules are shared directly through our Admissions
                Office. Reach out via WhatsApp or email to receive the current breakdown.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gold text-maroon text-sm font-semibold hover:bg-gold-soft transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Request on WhatsApp
              </a>
              <a
                href={mailtoUrl}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/40 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                <Mail className="w-4 h-4" />
                Request via Email
              </a>
            </div>
          </div>

          {/* Parent Downloads */}
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            <div className="bg-cream rounded-2xl p-7 border border-slate-200 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-maroon">
                  2027 Admission Form
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  Download, print, and complete the official learner registration form before
                  visiting the school office.
                </p>
              </div>
              <a
                href="/docs/admission-form-2027.pdf"
                download
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-maroon text-white text-xs font-semibold hover:bg-maroon-dark transition-colors"
              >
                <Download className="w-4 h-4 text-gold" />
                PDF
              </a>
            </div>

            <div className="bg-cream rounded-2xl p-7 border border-slate-200 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-maroon">
                  School Uniform Guide
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  View the approved maroon and gold uniform checklist and requirements for each
                  grade level.
                </p>
              </div>
              <a
                href="/docs/uniform-list-2027.pdf"
                download
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-maroon text-white text-xs font-semibold hover:bg-maroon-dark transition-colors"
              >
                <Download className="w-4 h-4 text-gold" />
                PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Required Documents */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-display text-3xl font-bold text-maroon">
            Required Admission Documents
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              Copy of the learner&apos;s Birth Certificate
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              Copy of parent or guardian National ID
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              Two recent passport-size photographs of the learner
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
              Previous school report / transfer letter (for Grades 1 - 5 transfers)
            </li>
          </ul>
        </div>
        <div className="bg-maroon rounded-2xl p-8 text-white border border-gold/40">
          <h3 className="font-display text-2xl font-bold">Ready to Apply?</h3>
          <p className="text-sm text-white/85 mt-2 leading-relaxed">
            Submit your child&apos;s 2027 application online or reach out to our office to schedule
            a campus visit.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/apply"
              className="px-6 py-3 rounded-full bg-gold text-maroon text-sm font-semibold hover:bg-gold-soft transition-colors"
            >
              Apply for 2027
            </Link>
            <Link
              to="/contact?tab=partner#inquiry-form"
              className="px-6 py-3 rounded-full border border-white/40 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}