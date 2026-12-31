import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HeartHandshake } from 'lucide-react';
import ImageSlot from '../components/ImageSlot';
import { GALLERY_ITEMS, JOURNEY_MILESTONES } from '../data/schoolData';

export default function Journey() {
  return (
    <div>
      {/* Subtle Background Banner */}
      <section className="relative bg-maroon text-white py-16 border-b-4 border-gold overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
          style={{ backgroundImage: "url('/images/class-lineup.jpg')" }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Our Journey &amp; Partners
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold mt-2">
            Building a Lasting Legacy Together
          </h1>
          <p className="mt-4 text-white/85 max-w-2xl leading-relaxed">
            From our humble opening on January 1, 2025 to our 2027 expansion into Grade 5, every
            milestone reflects faith, community trust, and steady growth.
          </p>
        </div>
      </section>

      {/* Growth Timeline — Original vertical line & dots + Fixed Background */}
      <section
        className="relative py-20 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url('/images/community-group.jpg')" }}
      >
        <div className="absolute inset-0 bg-cream/90 pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-maroon mb-10 text-center">
            Growth Timeline
          </h2>
          <div className="space-y-6 border-l-2 border-gold pl-6 sm:pl-10">
            {JOURNEY_MILESTONES.map((step) => (
              <div
                key={step.year}
                className="relative bg-white/95 backdrop-blur-xs rounded-2xl p-6 border border-slate-200 shadow-xs"
              >
                <span className="absolute -left-[33px] sm:-left-[49px] top-7 w-4 h-4 rounded-full bg-maroon border-2 border-gold" />
                <span className="text-xs font-bold uppercase tracking-widest text-gold">
                  {step.year}
                </span>
                <h3 className="font-display text-xl font-bold text-maroon mt-1">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner With Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-maroon rounded-3xl p-8 sm:p-12 text-white border border-gold/40 shadow-md grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest mb-3">
              <HeartHandshake className="w-4 h-4" />
              Support Our Growth
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Partner With Awinja Education Centre
            </h2>
            <p className="text-white/85 mt-3 leading-relaxed">
              We welcome investors, donors, and well-wishers to partner with us as we expand
              classrooms, equip a library and learning resources, and support deserving learners with
              scholarships.
            </p>
            <ul className="mt-5 grid sm:grid-cols-2 gap-2.5 text-sm text-white/90">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                Infrastructure &amp; Classroom Expansion
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                CBC Textbooks &amp; Learning Materials
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                Learner Scholarships &amp; Nutrition
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                Transparent Stewardship &amp; Updates
              </li>
            </ul>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/contact?tab=partner#inquiry-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-maroon font-semibold text-sm hover:bg-gold-soft transition-colors"
            >
              Discuss a Partnership
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Curated Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="mb-10">
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Moments at Awinja
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon mt-1">
            Life &amp; Progress at Our School
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.src}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
            >
              <div className="aspect-[4/3] w-full bg-cream">
                <ImageSlot
                  src={item.src}
                  alt={item.title}
                  label={item.title}
                  rounded="rounded-none"
                />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-maroon">{item.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{item.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}