import { Award, CheckCircle2, Eye, Heart, Shield, Target } from 'lucide-react';
import ImageSlot from '../components/ImageSlot';
import { SCHOOL_INFO } from '../data/schoolData';

const CORE_VALUES = [
  {
    title: 'Faith & Godly Character',
    description: 'Guided by our motto, we nurture reverence, honesty, humility, and gratitude in every learner.',
    icon: Heart,
  },
  {
    title: 'Integrity & Respect',
    description: 'We teach learners to respect themselves, their elders, their peers, and shared community spaces.',
    icon: Shield,
  },
  {
    title: 'Excellence & Diligence',
    description: 'Every child is encouraged to give their best effort through structured, supportive CBC instruction.',
    icon: Award,
  },
  {
    title: 'Dignity & Service',
    description: 'We believe every family deserves quality education delivered with warmth, fairness, and compassion.',
    icon: CheckCircle2,
  },
];

export default function About() {
  return (
    <div>
      {/* Subtle Background Banner */}
      <section className="relative bg-maroon text-white py-16 border-b-4 border-gold overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: "url('/images/hero-classroom.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            About Us
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
            Our Story, Purpose &amp; Leadership
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl leading-relaxed">
            Launched on {SCHOOL_INFO.launched}, {SCHOOL_INFO.name} honours a family legacy of
            service, faith, and accessible, high value education in Koma, Matungulu West.
          </p>
        </div>
      </section>

       {/* Founding Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="aspect-[4/3] w-full">
          <ImageSlot
            src="/images/hero-classroom.jpg"
            alt="Awinja Education Centre learners in class"
            label="Learners in Uniform"
            className="shadow-md border border-slate-200"
          />
        </div>
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Our Founding Legacy
          </span>
          <h2 className="font-display text-3xl font-bold text-maroon mt-2">
            Opened in Honour of a Mother&apos;s Legacy
          </h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            {SCHOOL_INFO.name} opened its doors on {SCHOOL_INFO.launched} along Kantafu - Misuuni
            Road in Koma, Matungulu West. The school was established by {SCHOOL_INFO.founder.name}{' '}
            in honour of her mother; celebrating the enduring power of education, faith, and service.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Starting with a small, dedicated founding cohort, we chose quality over haste: personal
            attention in every classroom, clear academic record keeping, and strong partnerships with
            parents. Today, our school continues to grow steadily toward full primary and future
            campus expansion.
          </p>
        </div>
      </section>

      {/* Mission & Vision — Infographic Cards */}
      <section className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              Purpose &amp; Direction
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon mt-2">
              Our Mission &amp; Vision
            </h2>
            <div className="flex items-center justify-center gap-1.5 mt-3">
              <span className="h-1 w-8 rounded-full bg-gold" />
              <span className="h-1 w-8 rounded-full bg-maroon" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-stretch">
            {/* 01 — Mission Card (Gold Cradle) */}
            <div id="mission" className="scroll-mt-28 relative pb-10 pt-4 px-5 flex flex-col">
              {/* Outer Gold U-Shaped Ribbon */}
              <div
                className="absolute inset-x-0 bottom-4 top-20 bg-gold rounded-b-[2.5rem] shadow-md"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, 8% 12%, 8% 82%, 92% 82%, 92% 12%, 8% 12%)',
                }}
                aria-hidden="true"
              />
              {/* Bottom Number Tab (01) */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-9 bg-gold-soft shadow-sm flex items-center justify-center"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 82% 100%, 18% 100%)',
                }}
              >
                <span className="font-display text-base font-bold text-maroon tracking-wider">
                  01
                </span>
              </div>

              {/* Floating White Inner Card */}
              <div className="relative z-10 bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-slate-100 text-center flex-1 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center mb-5">
                  <Target className="w-8 h-8 text-maroon" />
                </div>
                <h3 className="font-display text-2xl font-bold text-maroon uppercase tracking-wide">
                  Mission
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
                  To provide holistic, values based Kenyan CBC education in a safe, nurturing
                  environment that builds academic competence, strong character, and lifelong
                  confidence in every learner.
                </p>
              </div>
            </div>

            {/* 02 — Vision Card (Maroon Cradle) */}
            <div id="vision" className="scroll-mt-28 relative pb-10 pt-4 px-5 flex flex-col">
              {/* Outer Maroon U-Shaped Ribbon */}
              <div
                className="absolute inset-x-0 bottom-4 top-20 bg-maroon rounded-b-[2.5rem] shadow-md"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 0, 8% 12%, 8% 82%, 92% 82%, 92% 12%, 8% 12%)',
                }}
                aria-hidden="true"
              />
              {/* Bottom Number Tab (02) */}
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-9 bg-maroon-dark shadow-sm flex items-center justify-center"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 82% 100%, 18% 100%)',
                }}
              >
                <span className="font-display text-base font-bold text-gold tracking-wider">
                  02
                </span>
              </div>

              {/* Floating White Inner Card */}
              <div className="relative z-10 bg-white rounded-2xl p-8 sm:p-10 shadow-lg border border-slate-100 text-center flex-1 flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-maroon/10 border border-maroon/25 flex items-center justify-center mb-5">
                  <Eye className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-display text-2xl font-bold text-maroon uppercase tracking-wide">
                  Vision
                </h3>
                <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed">
                  To be a leading community rooted centre of educational excellence in Machakos
                  County and beyond; raising responsible, God-fearing, future-ready leaders who
                  transform their communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Section: Core Values */}
      <section id="core-values" className="scroll-mt-28 bg-maroon text-white py-20 relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
          style={{ backgroundImage: "url('/images/students-writing.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-widest text-gold">
              What Guides Us
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              Our Core Values
            </h2>
            <p className="text-white/80 mt-3 text-sm leading-relaxed">
              Every classroom lesson, morning assembly, and parent partnership is anchored in four
              enduring pillars.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map(({ title, description, icon: Icon }) => (
              <div
                key={title}
                className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-6 hover:bg-white/15 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-gold text-maroon flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-white">{title}</h3>
                <p className="text-sm text-white/80 mt-2 leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

       {/* Leadership */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-12">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Leadership
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon mt-2">
            Stewarding Excellence
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="aspect-[4/3] w-full bg-cream">
              <ImageSlot
                src="/images/founder-prof.jpg"
                alt={SCHOOL_INFO.founder.name}
                label="Prof. Rubai Mandela Ochieng"
                imgClassName="object-cover object-top"
                rounded="rounded-none"
              />
            </div>
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                {SCHOOL_INFO.founder.role}
              </p>
              <h3 className="font-display text-2xl font-bold text-maroon mt-1">
                {SCHOOL_INFO.founder.name}
              </h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {SCHOOL_INFO.founder.bio}
              </p>
              <blockquote className="mt-5 pl-4 border-l-2 border-gold text-sm italic text-slate-700">
                &ldquo;Every child deserves a strong, loving foundation where excellence is nurtured
                from the earliest years. At Awinja, we are building a legacy of learning that will
                shape generations.&rdquo;
              </blockquote>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="aspect-[4/3] w-full bg-cream">
              <ImageSlot
                src="/images/manager.jpg"
                alt={SCHOOL_INFO.manager.name}
                label="School Manager / Admin"
                imgClassName="object-cover object-top"
                rounded="rounded-none"
              />
            </div>
            <div className="p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-gold">
                {SCHOOL_INFO.manager.role}
              </p>
              <h3 className="font-display text-2xl font-bold text-maroon mt-1">
                {SCHOOL_INFO.manager.name}
              </h3>
              <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                {SCHOOL_INFO.manager.bio}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}