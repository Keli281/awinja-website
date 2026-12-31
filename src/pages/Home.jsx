import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  HeartHandshake,
  Newspaper,
  ShieldCheck,
  Users,
} from 'lucide-react';
import ImageSlot from '../components/ImageSlot';
import { ACADEMIC_PROGRAMS, HERO_SLIDES, NEWS_ITEMS, SCHOOL_INFO } from '../data/schoolData';


export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <div>
      {/* Hero Section — Crisp, Centered, Clear Photos */}
      <section className="relative h-[540px] sm:h-[600px] overflow-hidden bg-slate-900 text-white">
        {HERO_SLIDES.map((slide, index) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.title}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
              index === activeSlide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        {/* Subtle neutral scrim (no heavy maroon tinge) */}
        <div className="absolute inset-0 bg-black/45" />

        {/* Centered Slide Content */}
        <div className="relative h-full max-w-4xl mx-auto px-6 flex flex-col items-center justify-center text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-gold/90 text-maroon text-xs font-bold uppercase tracking-widest mb-5 shadow-sm">
            {current.badge}
          </span>
          <h1
            key={current.title}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white drop-shadow-md"
          >
            {current.title}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/95 max-w-2xl leading-relaxed bg-black/25 backdrop-blur-[2px] px-5 py-2.5 rounded-xl">
            {current.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/apply"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-maroon font-semibold text-sm hover:bg-gold-soft transition-colors shadow-sm"
            >
              Enroll a Learner
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact?tab=partner#inquiry-form"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/70 bg-black/30 text-white font-semibold text-sm hover:bg-white/20 transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>

        {/* Left/Right Controls */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/35 hover:bg-black/60 text-white items-center justify-center transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Bottom Indicator Dots */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                idx === activeSlide ? 'w-8 bg-gold' : 'w-2.5 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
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
            Guided by our motto, <span className="font-semibold text-maroon">&ldquo;{SCHOOL_INFO.motto}&rdquo;</span>,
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

      {/* Latest News & Updates */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center gap-2 text-gold text-xs font-semibold uppercase tracking-widest mb-2">
          <Newspaper className="w-4 h-4" />
          Latest News &amp; Updates
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-maroon mb-10">
          Happening at Awinja
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {NEWS_ITEMS.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs flex flex-col"
            >
              <div className="aspect-[16/10] w-full bg-cream">
                <ImageSlot
                  src={item.image}
                  alt={item.title}
                  label={item.title}
                  rounded="rounded-none"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <span className="text-xs font-semibold text-gold uppercase tracking-wider">
                  {item.date}
                </span>
                <h3 className="font-display text-xl font-bold text-maroon mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 mt-2.5 leading-relaxed flex-1">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partner / Admissions Callout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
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
              Learn about our subsidized tuition model or reach out
              to discuss donor and investor partnerships for our campus growth.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/admissions"
              className="px-6 py-3 rounded-full bg-gold text-maroon text-sm font-semibold hover:bg-gold-soft transition-colors"
            >
              Admissions 2027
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