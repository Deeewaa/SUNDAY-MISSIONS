import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy } from 'lucide-react';
import { MISSIONARY, SUPPORT_OPTIONS, BANKING_DETAILS } from '../data/missionaryData';
import { Button } from '../components/common/Button';

export const SupportPage: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyAccount = () => {
    navigator.clipboard.writeText(BANKING_DETAILS.accountNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-12 md:py-24 w-full overflow-x-hidden">
      
      {/* ── Main 2-Column Partner With Me Container (Matching reference anitam.vercel.app) ── */}
      <div className="bg-white shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 border border-black/5 w-full">
        
        {/* Left Column: Monograph Title & Partnership Options */}
        <div className="p-6 sm:p-10 md:p-14 lg:p-20 border-b md:border-b-0 md:border-r border-brand-bg flex flex-col justify-between w-full min-w-0">
          <div>
            <h1 className="serif text-[clamp(36px,9vw,56px)] md:text-5xl lg:text-7xl text-stone-850 mb-4 sm:mb-6 md:mb-8 uppercase tracking-tighter leading-none">
              Partner<br />With Me
            </h1>

            <div className="text-[10px] text-brand-primary font-bold tracking-[0.25em] sm:tracking-[0.3em] uppercase mb-6 sm:mb-8 md:mb-14 space-y-1">
              <p>{MISSIONARY.name}</p>
              <p className="text-brand-secondary/70">Christian Missionary · {MISSIONARY.location}</p>
              <p className="text-stone-400">YWAM Graduate · {MISSIONARY.graduationDate}</p>
            </div>

            <div className="h-px w-16 bg-brand-primary/20 mb-6 sm:mb-8 md:mb-14"></div>

            <p className="text-[10.5px] sm:text-[11px] text-stone-850 font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-6 sm:mb-8 md:mb-14 leading-relaxed max-w-sm">
              Reaching People. Sharing Christ. Walking alongside youth and children in Zambia.
            </p>

            {/* Support Options List */}
            <div className="space-y-3 sm:space-y-4 md:space-y-6 mb-8 sm:mb-12">
              {SUPPORT_OPTIONS.map((opt) => (
                <div
                  key={opt.id}
                  className="group block p-4 sm:p-5 md:p-6 border border-brand-primary/10 hover:border-brand-primary transition-all duration-300 bg-[#faf7f5] hover:bg-white w-full"
                >
                  <div className="flex items-center justify-between mb-2 gap-2">
                    <span className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-[0.25em] sm:tracking-[0.4em] text-stone-850 group-hover:text-brand-primary transition-colors">
                      {opt.title}
                    </span>
                    <span className="text-[8px] font-bold uppercase tracking-wider text-brand-primary bg-brand-bg px-2 py-0.5 shrink-0">
                      {opt.actionText}
                    </span>
                  </div>
                  <p className="text-[11px] md:text-xs text-stone-500 font-normal leading-relaxed">
                    {opt.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-[9px] text-stone-400 font-bold tracking-[0.2em] sm:tracking-[0.25em] uppercase border-t border-stone-100 pt-5 sm:pt-6">
            Sustained by Faith · Supported by the Body of Christ
          </p>
        </div>

        {/* Right Column: Banking Details & Transfer Instructions */}
        <div className="p-6 sm:p-10 md:p-14 lg:p-20 bg-brand-bg flex flex-col justify-between w-full min-w-0">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] text-brand-primary block mb-2">
              Financial Stewardship
            </span>
            <h2 className="serif text-2xl sm:text-3xl md:text-4xl text-stone-850 uppercase tracking-tight mb-3 sm:mb-4 leading-tight">
              Direct Ministry Transfer
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8">
              Donations directly sustain youth addiction outreach, children's ministry materials, discipleship bibles, village transportation, and personal missionary living costs in Choma.
            </p>

            {/* Monograph Bank Account Register - Fully Responsive */}
            <div id="banking" className="bg-white p-5 sm:p-6 md:p-8 border border-brand-primary/20 shadow-md space-y-3 sm:space-y-4 font-mono text-xs w-full min-w-0">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-2.5 gap-1 sm:gap-2">
                <span className="text-stone-400 uppercase text-[9.5px] sm:text-[10px] shrink-0">Account Holder:</span>
                <span className="font-bold text-stone-850 break-words">{BANKING_DETAILS.accountHolder}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-2.5 gap-1 sm:gap-2">
                <span className="text-stone-400 uppercase text-[9.5px] sm:text-[10px] shrink-0">Bank Name:</span>
                <span className="font-bold text-stone-850 break-words">{BANKING_DETAILS.bankName}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-2.5 gap-1 sm:gap-2">
                <span className="text-stone-400 uppercase text-[9.5px] sm:text-[10px] shrink-0">Account Type:</span>
                <span className="text-stone-700 break-words">{BANKING_DETAILS.accountType}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-2.5 gap-1 sm:gap-2">
                <span className="text-stone-400 uppercase text-[9.5px] sm:text-[10px] shrink-0">Account Number:</span>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-brand-primary tracking-wider break-all">{BANKING_DETAILS.accountNumber}</span>
                  <button
                    onClick={handleCopyAccount}
                    className="p-1 text-stone-400 hover:text-stone-850 transition-colors shrink-0"
                    title="Copy Account Number"
                    aria-label="Copy Account Number"
                  >
                    {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-2.5 gap-1 sm:gap-2">
                <span className="text-stone-400 uppercase text-[9.5px] sm:text-[10px] shrink-0">Branch:</span>
                <span className="text-stone-700 break-words">{BANKING_DETAILS.branchLocation} ({BANKING_DETAILS.branchCode})</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-2.5 gap-1 sm:gap-2">
                <span className="text-stone-400 uppercase text-[9.5px] sm:text-[10px] shrink-0">Swift Code:</span>
                <span className="text-stone-700 break-words">{BANKING_DETAILS.swiftCode}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center border-b border-stone-100 pb-2.5 gap-1 sm:gap-2">
                <span className="text-stone-400 uppercase text-[9.5px] sm:text-[10px] shrink-0">Currency:</span>
                <span className="text-stone-700 break-words">{BANKING_DETAILS.currency}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center pt-1 gap-1 sm:gap-2">
                <span className="text-stone-400 uppercase text-[9.5px] sm:text-[10px] shrink-0">Reference:</span>
                <span className="font-bold text-stone-850 uppercase break-words">{BANKING_DETAILS.reference}</span>
              </div>
            </div>

            {/* Note on Transparency */}
            <div className="mt-6 sm:mt-8 p-4 sm:p-5 bg-white border border-stone-200/80 text-xs text-stone-600 space-y-2">
              <span className="text-[9px] font-bold uppercase tracking-wider text-stone-850 block">
                Partner Notice &amp; Confirmation
              </span>
              <p>
                After making a direct gift or setting up regular monthly giving, please send a short confirmation note through the{' '}
                <Link to="/contact" className="text-brand-primary font-bold hover:underline">
                  Contact page
                </Link>{' '}
                so Sunday can send a personal acknowledgment and prayer receipt.
              </p>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 pt-5 sm:pt-6 border-t border-brand-primary/15">
            <Button to="/contact" variant="primary" fullWidth>
              Send Giving Confirmation or Question
            </Button>
          </div>
        </div>

      </div>

    </div>
  );
};
