import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { MISSIONARY, REAL_STORIES } from '../data/missionaryData';
import { Button } from '../components/common/Button';
import { sendContactMessage } from '../utils/sendContactMessage';

export const HomePage: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    setErrorMessage(null);
    setFallbackMailto(null);

    const formElement = e.currentTarget;
    const result = await sendContactMessage(formElement, formData);
    setIsSending(false);

    if (result.ok) {
      setFormSent(true);
      formElement.reset();
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => {
        setFormSent(false);
      }, 6000);
    } else {
      setErrorMessage(result.errorMessage || 'Sorry, your message could not be sent. Please try again.');
      setFallbackMailto(result.mailtoUrl);
    }
  };

  const featuredStory = REAL_STORIES[0];

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-hidden">
      
      {/* ── 1. BESPOKE EDITORIAL HERO SECTION (Matching anitam.vercel.app) ── */}
      <section className="px-4 sm:px-6 md:px-8 lg:px-12 py-4 sm:py-8 md:py-20 max-w-screen-xl mx-auto w-full">
        <div className="bg-white shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-black/5 w-full">
          
          {/* Left Column: Monograph Introduction */}
          <div className="p-6 sm:p-10 md:p-14 lg:p-20 flex flex-col justify-between w-full min-w-0">
            <header className="w-full">
              <span className="text-[10px] sm:text-[11px] text-brand-primary font-bold tracking-[0.25em] md:tracking-[0.4em] uppercase block mb-2 sm:mb-3">
                Hello, I am
              </span>
              <h1 className="serif text-[clamp(44px,11vw,68px)] md:text-6xl lg:text-7xl text-stone-850 mb-2 leading-none uppercase tracking-tight">
                Sunday
              </h1>
              <div className="text-[9.5px] sm:text-[10px] md:text-[10px] text-stone-500 font-bold tracking-wider sm:tracking-[0.2em] md:tracking-[0.35em] uppercase mb-6 sm:mb-8 md:mb-12 border-b border-brand-primary/20 pb-4 sm:pb-5 space-y-1">
                <p>{MISSIONARY.role} — {MISSIONARY.homeTown}</p>
                <p className="text-brand-secondary/70">YWAM Missionary Graduate · {MISSIONARY.graduationDate}</p>
              </div>
            </header>

            <div className="w-full max-w-none md:max-w-sm lg:max-w-md mb-6 sm:mb-8 md:mb-12">
              <h2 className="text-[11px] text-slate-900 font-bold tracking-[0.2em] md:tracking-[0.35em] uppercase mb-3 sm:mb-4 md:mb-6">
                A Clear Calling
              </h2>
              <p className="text-sm md:text-xs lg:text-[12px] text-slate-600 font-normal tracking-normal leading-relaxed">
                {MISSIONARY.supportingText}
              </p>
            </div>

            {/* Action Buttons matching reference */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-6 pt-2 w-full">
              <Button to="/support" variant="primary" cosmic fullWidth className="sm:w-auto">
                Support My Mission
              </Button>
              <Button to="/about" variant="outline" fullWidth className="sm:w-auto">
                My Story
              </Button>
            </div>
          </div>

          {/* Right Column: Multi-Cell Photographic Composition */}
          <div className="flex flex-col md:grid md:grid-rows-2 md:min-h-0 w-full min-w-0 border-t md:border-t-0 md:border-l border-black/5">
            
            {/* Top Cell: Hero Portrait with Subtle Tint */}
            <div className="relative overflow-hidden aspect-[4/3] sm:aspect-[16/10] md:aspect-auto md:h-full min-h-[260px] sm:min-h-[300px] bg-stone-900 w-full">
              <img
                src="/images/hero-sunday.jpg"
                alt="Sunday — Christian Missionary in Choma, Zambia"
                className="w-full h-full object-cover object-[center_20%] opacity-95 transition-transform duration-700 hover:scale-105"
                loading="eager"
              />
              <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>
              <div className="absolute bottom-4 left-4 bg-stone-850/90 backdrop-blur-sm text-white px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.3em]">
                Choma, Zambia Missions Field
              </div>
            </div>

            {/* Bottom 2-Cell Split: Grayscale Photo & Warm Linen (#fff7ed) Scripture Card */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:h-full w-full">
              
              {/* Grayscale-to-Color Photo Cell */}
              <div className="relative overflow-hidden border-t sm:border-t-0 sm:border-r border-white/10 bg-stone-900 aspect-[4/3] sm:aspect-auto min-h-[200px] sm:min-h-0 w-full">
                <img
                  src="/images/sunday-worship-guitar.jpg"
                  alt="Sunday leading acoustic worship and youth ministry"
                  className="w-full h-full object-cover object-[center_15%] grayscale hover:grayscale-0 transition-all duration-700 scale-100 hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-white/5 pointer-events-none"></div>
                <div className="absolute bottom-3 left-3 bg-white/95 px-2.5 py-1 text-[8px] font-bold uppercase tracking-wider text-stone-850">
                  Street &amp; Youth Ministry
                </div>
              </div>

              {/* Warm Linen Quote Cell */}
              <div className="bg-brand-bg p-6 sm:p-8 md:p-10 flex flex-col justify-center border-t sm:border-t-0 border-brand-primary/10 w-full">
                <p className="serif text-xs md:text-sm italic text-stone-700 leading-relaxed mb-3 sm:mb-4 md:mb-5">
                  “{MISSIONARY.scripture.text}”
                </p>
                <span className="text-[8px] md:text-[9px] font-bold tracking-[0.25em] text-brand-primary uppercase">
                  — {MISSIONARY.scripture.reference}
                </span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ── 2. THE CALLING MANIFESTO SECTION (Matching reference's "The Mission") ── */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-8 border-t border-black/5 bg-white w-full" aria-label="My Calling">
        <div className="max-w-4xl mx-auto text-center w-full">
          <span className="text-[10px] text-brand-secondary/60 font-bold tracking-[0.3em] md:tracking-[0.6em] uppercase block mb-4 sm:mb-6 md:mb-10 italic">
            My Calling
          </span>
          <h2 className="serif text-2xl sm:text-3xl md:text-5xl lg:text-6xl text-stone-850 mb-4 sm:mb-6 md:mb-10 leading-tight uppercase px-2">
            From the Streets<br />
            to the Harvest.
          </h2>
          <div className="h-px w-16 md:w-24 bg-brand-primary mx-auto mb-5 sm:mb-6 md:mb-10"></div>
          <p className="text-stone-600 font-medium text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto mb-6 sm:mb-8 md:mb-10">
            {MISSIONARY.missionStatement}
          </p>
          <Link
            to="/about"
            className="group inline-flex items-center gap-3 sm:gap-4 md:gap-6 text-[10px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.5em] text-brand-primary hover:text-stone-850 transition-colors"
          >
            <span>Read My Story</span>
            <div className="w-8 md:w-10 h-px bg-brand-primary group-hover:w-16 transition-all duration-300"></div>
          </Link>
        </div>
      </section>

      {/* ── 3. FEATURED STORY FROM THE FIELD (Editorial Asymmetric Layout) ── */}
      <section className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-8 border-y border-black/5 bg-white w-full" aria-label="Field Stories">
        <div className="max-w-screen-xl mx-auto w-full">
          
          <div className="mb-8 sm:mb-12">
            <span className="text-[10px] text-brand-secondary/60 font-bold tracking-[0.3em] sm:tracking-[0.6em] uppercase block mb-2 italic">
              Field Journal
            </span>
            <h2 className="serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-stone-850 uppercase tracking-tight">
              Stories From the Field
            </h2>
          </div>

          <div className="bg-[#faf7f5] border border-stone-200/80 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 w-full">
            
            {/* Left Photo Column */}
            <div className="lg:col-span-5 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-full min-h-[240px] sm:min-h-[280px] bg-stone-900 overflow-hidden w-full">
              <img
                src={featuredStory.image}
                alt={featuredStory.title}
                className="w-full h-full object-cover object-[center_20%] lg:absolute lg:inset-0"
                loading="lazy"
              />
              <div className="absolute top-4 left-4 bg-brand-primary text-white text-[9px] font-bold uppercase tracking-[0.3em] px-3 py-1.5 shadow">
                {featuredStory.location}
              </div>
            </div>

            {/* Right Narrative Column */}
            <div className="lg:col-span-7 p-6 sm:p-8 md:p-12 lg:p-16 flex flex-col justify-between w-full min-w-0">
              <div>
                <span className="text-[9px] text-stone-400 font-bold tracking-[0.3em] sm:tracking-[0.4em] uppercase block mb-3">
                  {featuredStory.date}
                </span>

                <h3 className="serif text-xl sm:text-2xl md:text-3xl lg:text-4xl text-stone-850 font-bold tracking-tight mb-4 leading-tight">
                  {featuredStory.title}
                </h3>

                <div className="w-16 h-px bg-brand-primary mb-5 sm:mb-6"></div>

                <blockquote className="serif text-sm sm:text-base md:text-lg italic text-brand-secondary leading-relaxed border-l-2 border-brand-primary/30 pl-4 mb-5 sm:mb-6">
                  {featuredStory.quote}
                </blockquote>

                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                  {featuredStory.summary}
                </p>
              </div>

              <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[9.5px] sm:text-[10px] uppercase font-bold tracking-[0.2em] sm:tracking-[0.25em] text-stone-500">
                  Journal of Sunday
                </span>
                <Link
                  to="/stories"
                  className="inline-flex items-center justify-center space-x-2 text-[10px] font-bold uppercase tracking-[0.25em] sm:tracking-[0.3em] text-white bg-stone-850 hover:bg-brand-primary px-5 sm:px-6 py-3 transition-colors active:scale-98"
                >
                  <span>Read Field Journal</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ── 4. CONTACT SECTION (Matching anitam.vercel.app #contact form) ── */}
      <section id="contact" className="py-12 sm:py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-3xl mx-auto w-full" aria-label="Contact Sunday">
        <div className="bg-white p-6 sm:p-10 md:p-16 shadow-2xl border border-stone-200/80 w-full min-w-0">
          
          <span className="text-[10px] text-brand-primary font-bold tracking-[0.3em] sm:tracking-[0.4em] uppercase block mb-2 sm:mb-3 text-center">
            Get in Touch
          </span>
          <h2 className="serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-stone-850 mb-3 text-center uppercase tracking-tight">
            Send a Message
          </h2>
          <p className="text-stone-500 text-xs sm:text-sm text-center max-w-md mx-auto mb-8 sm:mb-10 leading-relaxed">
            I welcome notes from praying brothers and sisters, churches interested in partnership, or anyone seeking to know more about this work in Choma, Zambia.
          </p>

          {formSent ? (
            <div className="text-center py-10 sm:py-12 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-brand-primary mx-auto animate-bounce" />
              <p id="form-status" className="text-[11px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em]" style={{ color: '#21834a' }}>
                Your message has been sent successfully!
              </p>
              <p className="text-xs text-stone-600">
                Thank you in Christ. I will respond to your email as soon as field duties permit.
              </p>
            </div>
          ) : (
            <form id="contact-form" onSubmit={handleContactSubmit} className="space-y-6 sm:space-y-8 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                
                <div className="border-b-2 border-slate-100 focus-within:border-brand-primary transition-colors">
                  <label htmlFor="name" className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase block mb-1">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full py-2 text-sm tracking-wide font-medium outline-none bg-transparent text-stone-850 placeholder:text-stone-300"
                  />
                </div>

                <div className="border-b-2 border-slate-100 focus-within:border-brand-primary transition-colors">
                  <label htmlFor="email" className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase block mb-1">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full py-2 text-sm tracking-wide font-medium outline-none bg-transparent text-stone-850 placeholder:text-stone-300"
                  />
                </div>

              </div>

              <div className="border-b-2 border-slate-100 focus-within:border-brand-primary transition-colors">
                <label htmlFor="message" className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase block mb-1">
                  Your Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share a word of encouragement, prayer request, or partnership inquiry..."
                  className="w-full py-2 text-sm tracking-wide font-medium outline-none bg-transparent text-stone-850 resize-none placeholder:text-stone-300"
                ></textarea>
              </div>

              <div className="text-center pt-2 sm:pt-4">
                <Button id="submit-btn" type="submit" variant="primary" fullWidth disabled={isSending}>
                  {isSending ? 'Sending...' : 'Send Message to Sunday'}
                </Button>
              </div>

              <p id="form-status" className="text-xs text-center font-medium" style={{ color: '#d93636' }}>
                {errorMessage || ''}
              </p>

              {fallbackMailto && (
                <div className="p-4 bg-brand-bg border border-brand-primary/30 text-xs text-stone-700 text-center space-y-2">
                  <a
                    href={fallbackMailto}
                    className="inline-block font-bold uppercase tracking-wider text-brand-primary hover:underline"
                  >
                    Open in Email App &rarr;
                  </a>
                </div>
              )}
            </form>
          )}

        </div>
      </section>

    </div>
  );
};
