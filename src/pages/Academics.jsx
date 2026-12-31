import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import ImageSlot from '../components/ImageSlot';
import { ACADEMIC_PROGRAMS } from '../data/schoolData';

export default function Academics() {
  return (
    <div>
      <section className="relative bg-maroon text-white py-16 border-b-4 border-gold overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: "url('/images/hero-classroom.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Academics
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
            Kenyan CBC Curriculum
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl leading-relaxed">
            A structured, learner centered pathway from Day Care through Grade 5; combining strong
            foundational literacy and numeracy with character formation and continuous assessment.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {ACADEMIC_PROGRAMS.map((program) => (
            <div
              key={program.title}
              className="bg-white rounded-2xl p-8 border border-slate-200 border-t-4 border-t-gold shadow-xs"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-maroon/5 text-maroon text-xs font-semibold">
                {program.ages}
              </span>
              <h2 className="font-display text-2xl font-bold text-maroon mt-4">
                {program.title}
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed mt-3">
                {program.summary}
              </p>
              <ul className="mt-5 space-y-2">
                {program.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Classroom Approach
            </span>
            <h2 className="font-display text-3xl font-bold text-maroon mt-2">
              Individualized Progress Tracking
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Unlike overcrowded schools, our small class sizes allow teachers to monitor every
              learner&apos;s strengths and areas for growth closely. We maintain structured CBC
              progressive assessment records and keep parents actively informed throughout each term.
            </p>
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 mt-7 px-6 py-3 rounded-full bg-maroon text-white text-sm font-semibold hover:bg-maroon-dark transition-colors"
            >
              View 2027 Admissions &amp; Fees
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
          <div className="aspect-[4/3] w-full">
            <ImageSlot
              src="/images/students-writing.jpg"
              alt="Learners actively writing in class"
              label="Focused Classroom Learning"
              className="shadow-md border border-slate-200"
            />
          </div>
        </div>
      </section>
    </div>
  );
}