import React from 'react';
import { Link } from 'react-router-dom';
import { MISSIONARY } from '../data/missionaryData';
import { Button } from '../components/common/Button';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-16 md:py-24 w-full overflow-x-hidden">
      
      {/* ── Editorial Header (Matching anitam.vercel.app My Story) ── */}
      <header className="mb-10 sm:mb-14 md:mb-24 w-full">
        <span className="text-[10px] text-brand-secondary/60 font-bold tracking-[0.3em] sm:tracking-[0.6em] uppercase block mb-4 sm:mb-6 italic">
          My Story
        </span>
        <h1 className="serif text-[clamp(36px,9vw,64px)] md:text-7xl lg:text-8xl text-stone-850 mb-6 sm:mb-10 md:mb-16 uppercase leading-tight tracking-tighter italic">
          Faith born on<br />
          the streets.
        </h1>

        {/* Asymmetric Overlapping Photo Composition from Reference */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-16 items-start w-full">
          <div className="overflow-hidden shadow-2xl bg-stone-900 aspect-[4/3] sm:aspect-auto w-full">
            <img
              src="/images/sunday-worship-portrait.jpg"
              alt="Sunday — Personal Testimony & Missionary Calling"
              className="w-full h-full sm:h-auto object-cover object-[center_20%]"
            />
          </div>

          <div className="bg-white p-6 sm:p-8 md:p-14 shadow-2xl md:-ml-20 mt-2 sm:mt-4 md:mt-24 relative z-10 border border-brand-bg w-full">
            <p className="serif text-base sm:text-lg md:text-2xl italic text-brand-secondary leading-relaxed">
              “My past does not define my future. Instead, I desire to allow God to use my testimony to demonstrate that transformation is possible through Jesus Christ.”
            </p>
            <div className="h-px w-12 bg-brand-primary mt-4 sm:mt-6 md:mt-8"></div>
          </div>
        </div>
      </header>

      {/* ── Balanced Two-Column Editorial Layout ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 w-full items-start">
        
        {/* Left Column: Monograph Sidebar & Visual Area */}
        <aside className="lg:col-span-5 space-y-10 w-full">
          {/* Monograph Details Card */}
          <div className="bg-white p-6 sm:p-8 border border-stone-200/80 shadow-md space-y-8 w-full">
            <div>
              <h4 className="text-[10px] font-bold tracking-[0.4em] uppercase text-stone-850 mb-2">
                Missionary
              </h4>
              <p className="text-[11px] font-bold tracking-[0.2em] text-brand-primary uppercase">
                {MISSIONARY.name}
              </p>
            </div>

            <div>
              <h4 className="text-[10px] font-bold tracking-[0.4em] uppercase text-stone-850 mb-2">
                Origin & Field
              </h4>
              <p className="text-[11px] font-bold tracking-[0.2em] text-stone-700 uppercase">
                {MISSIONARY.homeTown}
              </p>
            </div>

            <div>
              <h4 className="text-[10px] font-bold tracking-[0.4em] uppercase text-stone-850 mb-2">
                Family & Background
              </h4>
              <p className="text-[11px] font-bold tracking-[0.2em] text-stone-700 uppercase leading-relaxed">
                Born {MISSIONARY.birthYear}<br />{MISSIONARY.familyContext}
              </p>
            </div>

            <div>
              <h4 className="text-[10px] font-bold tracking-[0.4em] uppercase text-stone-850 mb-2">
                Missionary Training
              </h4>
              <p className="text-[11px] font-bold tracking-[0.2em] text-stone-700 uppercase leading-relaxed">
                {MISSIONARY.trainingOrg}<br />Graduated {MISSIONARY.graduationDate}
              </p>
            </div>

            <div>
              <h4 className="text-[10px] font-bold tracking-[0.4em] uppercase text-stone-850 mb-2">
                Key Scripture
              </h4>
              <p className="serif text-xs italic text-brand-primary leading-relaxed">
                {MISSIONARY.scripture.reference}
              </p>
            </div>

            <div className="pt-4 border-t border-black/5">
              <Button to="/support" variant="primary" fullWidth>
                Partner With Sunday
              </Button>
            </div>
          </div>

          {/* Visual Area: Existing Missionary Photographs */}
          {/* Visual Card 1: YWAM Fellowship & Commissioning */}
          <div className="bg-white border border-stone-200/80 shadow-md overflow-hidden w-full">
            <div className="relative aspect-[4/3] bg-stone-900 overflow-hidden w-full">
              <img
                src="/images/sunday-missionary-team.jpg"
                alt="Sunday with fellow missionaries during YWAM commissioning"
                className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-3 left-3 bg-stone-850 text-white text-[8px] font-bold uppercase tracking-[0.25em] px-2.5 py-1">
                YWAM Missions
              </div>
            </div>
            <div className="p-5 sm:p-6 bg-[#faf7f5]">
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-primary block mb-1">
                Commissioned for Service
              </span>
              <p className="text-xs text-stone-600 leading-relaxed">
                Fellowship, missionary training, and commissioning with Youth With A Mission (YWAM), equipping Sunday for discipleship and field evangelism.
              </p>
            </div>
          </div>

          {/* Visual Card 2: Outreach on the Field */}
          <div className="bg-white border border-stone-200/80 shadow-md overflow-hidden w-full">
            <div className="relative aspect-[4/3] bg-stone-900 overflow-hidden w-full">
              <img
                src="/images/sunday-field-ministry.jpg"
                alt="Sunday in field ministry in Zambia"
                className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-3 left-3 bg-stone-850 text-white text-[8px] font-bold uppercase tracking-[0.25em] px-2.5 py-1">
                Field Ministry
              </div>
            </div>
            <div className="p-5 sm:p-6 bg-[#faf7f5]">
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-primary block mb-1">
                Choma, Southern Province
              </span>
              <p className="text-xs text-stone-600 leading-relaxed">
                Walking the streets and rural paths of Choma, offering hope, prayer, and discipleship to young people in need of Christ's love.
              </p>
            </div>
          </div>

          {/* Visual Card 3: Teaching & Mentoring Next Generation */}
          <div className="bg-white border border-stone-200/80 shadow-md overflow-hidden w-full">
            <div className="relative aspect-[4/3] bg-stone-900 overflow-hidden w-full">
              <img
                src="/images/sunday-reach-for-life.jpg"
                alt="Sunday mentoring youth and working with the next generation"
                className="w-full h-full object-cover object-[center_35%] transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-3 left-3 bg-stone-850 text-white text-[8px] font-bold uppercase tracking-[0.25em] px-2.5 py-1">
                Next Generation
              </div>
            </div>
            <div className="p-5 sm:p-6 bg-[#faf7f5]">
              <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-primary block mb-1">
                Youth Mentorship &amp; Discipleship
              </span>
              <p className="text-xs text-stone-600 leading-relaxed">
                Walking alongside young people with biblical values, mentorship, and life-building guidance to prepare them for the future.
              </p>
            </div>
          </div>
        </aside>

        {/* Narrative Article (Right Column) */}
        <article className="lg:col-span-7 space-y-16 w-full min-w-0">
          
          {/* Section 1: Personal Background & Early Struggles */}
          <div>
            <h2 className="text-[12px] font-black tracking-[0.5em] uppercase text-slate-900 mb-8 border-b border-black/5 pb-4">
              01. Personal Background &amp; Testimony
            </h2>
            <div className="space-y-5 text-base text-slate-700 leading-relaxed font-normal">
              {MISSIONARY.testimonyFull.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Section 2: Ministry Experience & Journey */}
          <div>
            <h2 className="text-[12px] font-black tracking-[0.5em] uppercase text-slate-900 mb-8 border-b border-black/5 pb-4">
              02. Ministry Experience &amp; Growth
            </h2>
            <div className="space-y-5 text-base text-slate-700 leading-relaxed font-normal">
              {MISSIONARY.ministryJourney.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Section 3: The Vision (Warm Linen Callout Box matching reference) */}
          <div className="bg-brand-bg p-8 sm:p-12 md:p-14 shadow-lg border border-brand-primary/10">
            <h2 className="text-[12px] font-black tracking-[0.5em] uppercase text-brand-secondary mb-6 italic">
              03. My Vision for Ministry
            </h2>
            <p className="text-base md:text-lg text-stone-700 leading-relaxed font-normal mb-8">
              {MISSIONARY.missionStatement}
            </p>
            <div className="flex items-center gap-6">
              <span className="serif text-3xl text-brand-primary/40 font-bold">2026</span>
              <div className="h-px flex-grow bg-brand-primary/20"></div>
              <span className="text-[9px] font-bold tracking-[0.35em] uppercase text-brand-secondary">
                YWAM Commissioned · Choma, Zambia
              </span>
            </div>
          </div>

          {/* Section 4: Heart for Youth and Children */}
          <div>
            <h2 className="text-[12px] font-black tracking-[0.5em] uppercase text-slate-900 mb-8 border-b border-black/5 pb-4">
              04. Heart for Youth and Children
            </h2>
            
            <div className="space-y-8">
              <div className="bg-white p-6 sm:p-8 border border-stone-200/80 shadow-sm">
                <h3 className="serif text-xl font-bold text-stone-850 mb-3">
                  Reaching Young People in Addiction
                </h3>
                <p className="text-sm md:text-base text-stone-600 leading-relaxed">
                  {MISSIONARY.heartForYouth}
                </p>
              </div>

              <div className="bg-white p-6 sm:p-8 border border-stone-200/80 shadow-sm">
                <h3 className="serif text-xl font-bold text-stone-850 mb-3">
                  Nurturing the Next Generation of Children
                </h3>
                <p className="text-sm md:text-base text-stone-600 leading-relaxed">
                  {MISSIONARY.heartForChildren}
                </p>
              </div>
            </div>
          </div>

          {/* Section 5: Prayer and Expectation */}
          <div>
            <h2 className="text-[12px] font-black tracking-[0.5em] uppercase text-slate-900 mb-8 border-b border-black/5 pb-4">
              05. Prayer &amp; Expectation
            </h2>
            <div className="space-y-5 text-base text-slate-700 leading-relaxed font-normal mb-8">
              <p>{MISSIONARY.prayerAndExpectation}</p>
            </div>

            {/* Anchor Scripture Display */}
            <div className="p-8 bg-[#faf7f5] border-l-4 border-brand-primary space-y-3">
              <p className="serif text-lg md:text-xl italic text-stone-850 leading-relaxed">
                “{MISSIONARY.scripture.text}”
              </p>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-brand-primary block">
                — {MISSIONARY.scripture.reference}
              </span>
            </div>
          </div>

          {/* Section 6: Fellowship & Accountability */}
          <div className="p-8 bg-white border border-stone-200 shadow-sm space-y-4">
            <h3 className="serif text-xl font-bold text-stone-850">
              Christian Fellowship &amp; Integrity
            </h3>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              I believe that serving in missions requires biblical humility, accountability to the local church, and faithful stewardship of every prayer and financial resource provided. I remain connected with fellow believers, mentors, and local church leaders in Choma to ensure all outreach is grounded in Christ.
            </p>
            <div className="pt-2">
              <Link to="/contact" className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-primary hover:text-stone-850">
                Send a Message or Connect Directly &rarr;
              </Link>
            </div>
          </div>

        </article>

      </div>

    </div>
  );
};
