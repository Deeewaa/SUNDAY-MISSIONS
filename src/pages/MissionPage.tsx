import React from 'react';
import { Link } from 'react-router-dom';
import { MISSIONARY, MINISTRY_VISION_PILLARS } from '../data/missionaryData';
import { Button } from '../components/common/Button';

export const MissionPage: React.FC = () => {
  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-16 md:py-24 w-full overflow-x-hidden">
      
      {/* ── Page Header matching reference aesthetic ── */}
      <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-16 md:mb-24 w-full">
        <span className="text-[10px] text-brand-secondary/60 font-bold tracking-[0.3em] sm:tracking-[0.6em] uppercase block mb-4 sm:mb-6 italic">
          Missionary Pillars
        </span>
        <h1 className="serif text-[clamp(32px,8vw,56px)] md:text-6xl lg:text-7xl text-stone-850 mb-4 sm:mb-6 uppercase tracking-tight">
          My Vision for Ministry
        </h1>
        <div className="h-px w-16 sm:w-20 bg-brand-primary mx-auto mb-6 sm:mb-8"></div>
        <p className="text-stone-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-sans">
          {MISSIONARY.missionStatement}
        </p>
      </div>

      {/* ── Six Detailed Editorial Pillar Blocks ── */}
      <div className="space-y-12 sm:space-y-20 md:space-y-28 w-full">
        {MINISTRY_VISION_PILLARS.map((pillar, index) => {
          const isReversed = index % 2 === 1;
          return (
            <section
              key={pillar.id}
              id={pillar.id}
              className="bg-white border border-stone-200/80 shadow-2xl overflow-hidden w-full"
            >
              <div className={`grid grid-cols-1 lg:grid-cols-12 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Image Column */}
                <div className={`lg:col-span-6 relative aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:min-h-[480px] bg-stone-900 overflow-hidden ${isReversed ? 'lg:order-2' : ''}`}>
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover object-[center_20%] lg:absolute lg:inset-0 transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 bg-stone-850 text-white text-[9px] font-bold uppercase tracking-[0.3em] px-3.5 py-1.5 shadow">
                    Pillar 0{index + 1}
                  </div>
                </div>

                {/* Content Column */}
                <div className={`lg:col-span-6 p-6 sm:p-10 md:p-16 flex flex-col justify-between ${isReversed ? 'lg:order-1' : ''} w-full min-w-0`}>
                  <div>
                    <span className="text-[10px] text-brand-primary font-bold tracking-[0.25em] sm:tracking-[0.35em] uppercase block mb-2">
                      {pillar.subtitle}
                    </span>
                    <h2 className="serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-850 mb-3 sm:mb-4 tracking-tight">
                      {pillar.title}
                    </h2>
                    
                    <div className="w-12 h-px bg-brand-primary mb-5 sm:mb-6"></div>

                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                      {pillar.description}
                    </p>

                    <div className="p-4 bg-brand-bg border-l-2 border-brand-primary text-xs text-stone-700 italic serif">
                      {pillar.scripture}
                    </div>
                  </div>

                  <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-[9.5px] sm:text-[10px] uppercase font-bold tracking-[0.2em] sm:tracking-[0.25em] text-stone-500">
                      Sunday · Choma, Zambia
                    </span>
                    <Button to="/support" variant="primary">
                      Support This Work
                    </Button>
                  </div>
                </div>

              </div>
            </section>
          );
        })}
      </div>

      {/* ── Bottom Call to Action ── */}
      <div className="mt-12 sm:mt-20 md:mt-28 bg-brand-bg p-6 sm:p-10 md:p-16 text-center border border-brand-primary/10 max-w-3xl mx-auto w-full">
        <h3 className="serif text-2xl md:text-3xl text-stone-850 mb-4 uppercase tracking-tight">
          Walk Alongside Me in This Harvest
        </h3>
        <p className="text-stone-600 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed mb-8">
          {MISSIONARY.prayerAndExpectation}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button to="/support" variant="primary">
            Partner With Me
          </Button>
          <Button to="/contact" variant="outline">
            Get in Touch
          </Button>
        </div>
      </div>

    </div>
  );
};
