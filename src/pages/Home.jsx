import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, HeartHandshake, ShieldCheck, Users } from 'lucide-react';
import ImageSlot from '../components/ImageSlot';
import { ACADEMIC_PROGRAMS, SCHOOL_INFO } from '../data/schoolData';

const HERO_SLIDES = [
  { src: '/images/hero-classroom.jpg', alt: 'Learners with the Principal in class' },
  { src: '/images/community-group.jpg', alt: 'Awinja Education Centre community' },
  { src: '/images/students-writing.jpg', alt: 'Focused classroom learning' },
  { src: '/images/class-lineup.jpg', alt: 'Learners in maroon and gold uniform' },
  { src: '/images/graduation.jpg', alt: 'Celebrating learner milestones' },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-maroon-dark text-white">
        <div className="absolute inset-0">
            {HERO_SLIDES.map((slide, index) => (
                <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                onError={(e) => {
                    e.currentTarget.style.display = 'none';
                }}
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
                    index === activeSlide ? 'opacity-85' : 'opacity-0'
                }`}
                />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-maroon-dark/75 via-maroon/45 to-maroon/15" />
            </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold/20 border border-gold/50 text-gold-soft text-xs font-semibold uppercase tracking-widest mb-6">
              2027 Admissions Now Open
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
              Nurturing Confident, Future-Ready Learners
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/85 leading-relaxed">
              {SCHOOL_INFO.name} provides values-driven Kenyan Competency-Based Curriculum (CBC)
              education from Day Care through Grade 5 in Koma, Matungulu West.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-maroon font-semibold text-sm hover:bg-gold-soft transition-colors shadow-sm"
              >
                Enroll a Learner
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/journey"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/40 bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
              >
                Partner With Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-maroon border-y border-gold/40 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          <div>
            <Calendar className="w-5 h-5 text-gold mx-auto mb-1.5" />
            <p className="font-display text-xl font-bold">Est. 2025</p>
            <p className="text-xs text-white/75 uppercase tracking-wider mt-0.5">Launched Jan 1</p>
          </div>
          <div>
            <BookOpen className="w-5 h-5 text-gold mx-auto mb-1.5" />
            <p className="font-display text-xl font-bold">Day Care - Grade 5</p>
            <p className="text-xs text-white/75 uppercase tracking-wider mt-0.5">CBC Curriculum</p>
          </div>
          <div>
            <Users className="w-5 h-5 text-gold mx-auto mb-1.5" />
            <p className="font-display text-xl font-bold">Small Classes</p>
            <p className="text-xs text-white/75 uppercase tracking-wider mt-0.5">Individual Attention</p>
          </div>
          <div>
            <ShieldCheck className="w-5 h-5 text-gold mx-auto mb-1.5" />
            <p className="font-display text-xl font-bold">Growing Strong</p>
            <p className="text-xs text-white/75 uppercase tracking-wider mt-0.5">Koma, Matungulu West</p>
          </div>
        </div>
      </section>

      {/* Welcome & Legacy Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-semibold uppercase tracking-widest text-gold">
            Welcome to Awinja
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon mt-2">
            Built on Legacy, Faith &amp; Academic Excellence
          </h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            Founded on {SCHOOL_INFO.launched} by {SCHOOL_INFO.founder.name} in honour of her mother,
            Awinja Education Centre was established to give families in Matungulu West a caring,
            disciplined, and forward-looking foundation for their children.
          </p>
          <p className="mt-4 text-slate-600 leading-relaxed">
            Guided by our motto, <span className="font-semibold text-maroon">"{SCHOOL_INFO.motto}"</span>,
            we pair close teacher mentorship with structured learner progress tracking so every child is
            known, supported, and challenged to thrive.
          </p>
          <div className="mt-8">
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-semibold text-maroon hover:text-maroon-dark"
            >
              Read Our Founding Story &amp; Leadership
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>
        </div>
        <div className="aspect-[4/3] w-full">
          <ImageSlot
            src="/images/community-group.jpg"
            alt="Awinja Education Centre community"
            label="Community & Learners"
            className="shadow-md border border-slate-200"
          />
        </div>
      </section>

      {/* Academic Levels Preview */}
      <section className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Academics
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon mt-2">
                Our CBC Learning Pathway
              </h2>
            </div>
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 text-sm font-semibold text-maroon hover:text-maroon-dark"
            >
              Explore All Programs
              <ArrowRight className="w-4 h-4 text-gold" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACADEMIC_PROGRAMS.map((prog) => (
              <div
                key={prog.title}
                className="bg-cream rounded-2xl p-6 border border-slate-200 border-t-4 border-t-gold shadow-xs flex flex-col"
              >
                <span className="text-xs font-semibold text-maroon/70 uppercase tracking-wider">
                  {prog.ages}
                </span>
                <h3 className="font-display text-xl font-bold text-maroon mt-2">
                  {prog.title}
                </h3>
                <p className="text-sm text-slate-600 mt-3 leading-relaxed flex-1">
                  {prog.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner / Admissions Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-maroon rounded-3xl p-8 sm:p-12 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 border border-gold/40 shadow-md">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest mb-3">
              <HeartHandshake className="w-4 h-4" />
              2027 Intake &amp; Partnerships
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold">
              Ready to Join or Support Our Growing School?
            </h2>
            <p className="text-white/85 mt-3 leading-relaxed">
              View the transparent 2027 fee structure (including our new Grade 5 class) or reach out
              to discuss donor and investor partnerships for our campus growth.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/admissions"
              className="px-6 py-3 rounded-full bg-gold text-maroon text-sm font-semibold hover:bg-gold-soft transition-colors"
            >
              View 2027 Fees
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-full border border-white/40 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
            >
              Contact Office
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}