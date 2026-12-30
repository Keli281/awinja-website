import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ClipboardList, FileText, Search, UserCheck } from 'lucide-react';
import { FEE_STRUCTURE_2027 } from '../data/schoolData';

const LEVELS = ['All', 'Early Years', 'Pre-Primary', 'Lower Primary', 'Upper Primary'];

export default function Admissions() {
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [query, setQuery] = useState('');

  const filteredFees = FEE_STRUCTURE_2027.filter((row) => {
    const matchesLevel = selectedLevel === 'All' || row.level === selectedLevel;
    const matchesQuery = row.grade.toLowerCase().includes(query.trim().toLowerCase());
    return matchesLevel && matchesQuery;
  });

  const formatKsh = (num) => `KSh ${num.toLocaleString('en-KE')}`;

  return (
    <div>
      <section className="bg-maroon text-white py-16 border-b-4 border-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Admissions 2027
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
            Enrollment &amp; 2027 Fee Structure
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl leading-relaxed">
            Vacancies are now open for Academic Year 2027 across Day Care, Playgroup, PP1, PP2, and
            Grades 1 through 5 (Grade 5 newly incorporated for 2027).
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
              Receive class placement confirmation, uniform details, and Term 1 reporting dates.
            </p>
          </div>
        </div>
      </section>

      {/* Fee Structure Table */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Transparent Tuition
              </span>
              <h2 className="font-display text-3xl font-bold text-maroon mt-1">
                2027 Fee Structure (KSh)
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search grade..."
                  className="pl-9 pr-4 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-maroon"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setSelectedLevel(lvl)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      selectedLevel === lvl
                        ? 'bg-maroon text-white'
                        : 'bg-cream text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
            <table className="w-full text-left border-collapse">
              <thead className="bg-maroon text-white text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-4 px-5">Grade / Level</th>
                  <th className="py-4 px-5">Admission Fee</th>
                  <th className="py-4 px-5">Term 1</th>
                  <th className="py-4 px-5">Term 2</th>
                  <th className="py-4 px-5">Term 3</th>
                  <th className="py-4 px-5">Annual Tuition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm bg-white">
                {filteredFees.map((row) => (
                  <tr key={row.grade} className={row.isNew ? 'bg-gold/10' : 'hover:bg-cream'}>
                    <td className="py-4 px-5 font-semibold text-maroon">
                      <span>{row.grade}</span>
                      {row.isNew && (
                        <span className="ml-2 inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-full bg-gold text-maroon">
                          New 2027
                        </span>
                      )}
                      <span className="block text-xs font-normal text-slate-500">{row.level}</span>
                    </td>
                    <td className="py-4 px-5 text-slate-700">{formatKsh(row.admission)}</td>
                    <td className="py-4 px-5 text-slate-700">{formatKsh(row.term1)}</td>
                    <td className="py-4 px-5 text-slate-700">{formatKsh(row.term2)}</td>
                    <td className="py-4 px-5 text-slate-700">{formatKsh(row.term3)}</td>
                    <td className="py-4 px-5 font-bold text-maroon">{formatKsh(row.annual)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-500 mt-4">
            * Admission fee is payable once upon initial enrollment. Please contact the school office
            for uniform and additional activity details.
          </p>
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
          <h3 className="font-display text-2xl font-bold">Ready to Begin?</h3>
          <p className="text-sm text-white/85 mt-2 leading-relaxed">
            Reach out to our School Manager to schedule a campus visit or request an admission form.
          </p>
          <Link
            to="/contact"
            className="inline-block mt-6 px-6 py-3 rounded-full bg-gold text-maroon text-sm font-semibold hover:bg-gold-soft transition-colors"
          >
            Submit an Admission Inquiry
          </Link>
        </div>
      </section>
    </div>
  );
}