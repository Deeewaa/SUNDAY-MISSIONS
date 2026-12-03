import React, { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { REAL_STORIES, FieldStory } from '../data/missionaryData';
import { Button } from '../components/common/Button';

export const StoriesPage: React.FC = () => {
  const [activeStory, setActiveStory] = useState<FieldStory | null>(null);

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-16 md:py-24 w-full overflow-x-hidden">
      
      {/* ── Page Header ── */}
      <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-16 md:mb-24 w-full">
        <span className="text-[10px] text-brand-secondary/60 font-bold tracking-[0.3em] sm:tracking-[0.6em] uppercase block mb-4 sm:mb-6 italic">
          Field Journal
        </span>
        <h1 className="serif text-[clamp(32px,8vw,56px)] md:text-6xl lg:text-7xl text-stone-850 mb-4 sm:mb-6 uppercase tracking-tight">
          Stories From the Field
        </h1>
        <div className="h-px w-16 sm:w-20 bg-brand-primary mx-auto mb-6 sm:mb-8"></div>
        <p className="text-stone-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-sans">
          Eyewitness reflections and personal testimonies of God's grace—from the streets of Choma to frontline missionary commissioning with YWAM.
        </p>
      </div>

      {/* ── Editorial Stories Feed ── */}
      <div className="space-y-12 sm:space-y-16 md:space-y-24 w-full">
        {REAL_STORIES.map((story, index) => {
          const isReversed = index % 2 === 1;
          return (
            <article
              key={story.id}
              className="bg-white border border-stone-200/80 shadow-2xl overflow-hidden w-full"
            >
              <div className={`grid grid-cols-1 lg:grid-cols-12 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Photo Column */}
                <div className={`lg:col-span-5 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-full min-h-[240px] sm:min-h-[280px] bg-stone-900 overflow-hidden w-full ${isReversed ? 'lg:order-2' : ''}`}>
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover object-[center_20%] lg:absolute lg:inset-0 transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-brand-primary text-white text-[9px] font-bold uppercase tracking-[0.3em] px-3.5 py-1.5 shadow">
                    {story.location}
                  </div>
                </div>

                {/* Narrative Column */}
                <div className={`lg:col-span-7 p-6 sm:p-10 md:p-16 flex flex-col justify-between ${isReversed ? 'lg:order-1' : ''} w-full min-w-0`}>
                  <div>
                    <div className="flex items-center gap-3 text-xs text-stone-500 mb-3">
                      <span className="text-[9px] font-bold tracking-[0.25em] sm:tracking-[0.35em] text-brand-primary uppercase">
                        ENTRY 0{index + 1}
                      </span>
                      <span>·</span>
                      <span className="text-[11px] font-medium text-stone-400">
                        {story.date}
                      </span>
                    </div>

                    <h2 className="serif text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-stone-850 mb-3 sm:mb-4 tracking-tight leading-tight">
                      {story.title}
                    </h2>

                    <div className="w-12 h-px bg-brand-primary mb-5 sm:mb-6"></div>

                    <blockquote className="serif text-sm sm:text-base md:text-lg italic text-brand-secondary leading-relaxed border-l-2 border-brand-primary/30 pl-4 mb-5 sm:mb-6">
                      {story.quote}
                    </blockquote>

                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                      {story.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 sm:pt-6 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-[9.5px] sm:text-[10px] uppercase font-bold tracking-[0.2em] sm:tracking-[0.25em] text-stone-400">
                      Journal of Sunday
                    </span>

                    <button
                      onClick={() => setActiveStory(story)}
                      className="inline-flex items-center space-x-2 text-[10px] font-bold uppercase tracking-[0.25em] sm:tracking-[0.3em] text-stone-850 hover:text-brand-primary transition-colors group"
                    >
                      <span>Read Full Entry</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>

              </div>
            </article>
          );
        })}
      </div>

      {/* ── Story Modal Reader ── */}
      {activeStory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-900/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 sm:p-12 shadow-2xl relative border border-stone-200">
            
            <button
              onClick={() => setActiveStory(null)}
              className="absolute top-6 right-6 p-2 text-stone-400 hover:text-stone-850 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-primary block mb-2">
              {activeStory.date} · {activeStory.location}
            </span>

            <h2 className="serif text-2xl sm:text-3xl text-stone-850 font-bold mb-4 pr-8 leading-tight">
              {activeStory.title}
            </h2>

            <div className="w-16 h-px bg-brand-primary mb-6"></div>

            <div className="relative aspect-[4/3] sm:aspect-[16/9] mb-8 overflow-hidden bg-stone-900">
              <img
                src={activeStory.image}
                alt={activeStory.title}
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>

            <blockquote className="serif text-base italic text-brand-secondary bg-[#faf7f5] p-5 border-l-2 border-brand-primary mb-8 leading-relaxed">
              {activeStory.quote}
            </blockquote>

            <div className="space-y-4 text-sm sm:text-base text-stone-700 leading-relaxed font-sans mb-10">
              {activeStory.fullStory.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-stone-200 flex flex-col sm:flex-row justify-between items-center gap-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-stone-400">
                Sunday · Choma, Zambia
              </span>
              <Button to="/support" variant="primary">
                Support This Ministry
              </Button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
