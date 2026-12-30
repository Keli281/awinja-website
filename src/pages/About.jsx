import { Award, Compass, Heart, Target } from 'lucide-react';
import ImageSlot from '../components/ImageSlot';
import { SCHOOL_INFO } from '../data/schoolData';

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-maroon text-white py-16 border-b-4 border-gold">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            About Us
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
            Our Story &amp; Leadership
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl leading-relaxed">
            Awinja Education Centre was founded on {SCHOOL_INFO.launched} with a deep commitment to
            academic excellence, character formation, and community transformation.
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
            in honour of her mother—celebrating the enduring power of education, faith, and service.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Starting with a small, dedicated founding cohort, we chose quality over haste: personal
            attention in every classroom, clear academic record-keeping, and strong partnerships with
            parents. Today, our school continues to grow steadily toward full primary and future
            campus expansion.
          </p>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <div className="bg-cream rounded-2xl p-8 border border-slate-200 border-t-4 border-t-gold">
            <Target className="w-7 h-7 text-maroon mb-4" />
            <h3 className="font-display text-2xl font-bold text-maroon">Our Mission</h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              To provide holistic, values-based CBC education that nurtures curiosity, integrity,
              and competence in every learner.
            </p>
          </div>
          <div className="bg-cream rounded-2xl p-8 border border-slate-200 border-t-4 border-t-gold">
            <Compass className="w-7 h-7 text-maroon mb-4" />
            <h3 className="font-display text-2xl font-bold text-maroon">Our Vision</h3>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              To be a centre of educational excellence in Matungulu West and beyond, raising
              confident leaders who honour God and serve their communities.
            </p>
          </div>
          <div className="bg-cream rounded-2xl p-8 border border-slate-200 border-t-4 border-t-gold">
            <Heart className="w-7 h-7 text-maroon mb-4" />
            <h3 className="font-display text-2xl font-bold text-maroon">Core Values</h3>
            <ul className="mt-3 text-sm text-slate-600 space-y-1.5">
              <li className="flex items-center gap-2"><Award className="w-3.5 h-3.5 text-gold" /> Excellence &amp; Discipline</li>
              <li className="flex items-center gap-2"><Award className="w-3.5 h-3.5 text-gold" /> Faith &amp; Integrity</li>
              <li className="flex items-center gap-2"><Award className="w-3.5 h-3.5 text-gold" /> Compassion &amp; Care</li>
              <li className="flex items-center gap-2"><Award className="w-3.5 h-3.5 text-gold" /> Community Partnership</li>
            </ul>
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