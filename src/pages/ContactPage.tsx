import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MISSIONARY } from '../data/missionaryData';
import { Button } from '../components/common/Button';
import { sendContactMessage } from '../utils/sendContactMessage';

export const ContactPage: React.FC = () => {
  const [formSent, setFormSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fallbackMailto, setFallbackMailto] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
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
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => {
        setFormSent(false);
      }, 6000);
    } else {
      setErrorMessage(result.errorMessage || 'Sorry, your message could not be sent. Please try again.');
      setFallbackMailto(result.mailtoUrl);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 py-8 sm:py-16 md:py-24 w-full overflow-x-hidden">
      
      {/* ── Header ── */}
      <div className="text-center mb-10 sm:mb-16 md:mb-20 w-full">
        <span className="text-[10px] text-brand-secondary/60 font-bold tracking-[0.3em] sm:tracking-[0.6em] uppercase block mb-4 sm:mb-6 italic">
          Get in Touch
        </span>
        <h1 className="serif text-[clamp(32px,8vw,56px)] md:text-6xl lg:text-7xl text-stone-850 mb-4 sm:mb-6 uppercase tracking-tight">
          Contact Sunday
        </h1>
        <div className="h-px w-16 sm:w-20 bg-brand-primary mx-auto mb-6 sm:mb-8"></div>
        <p className="text-stone-600 text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto font-sans">
          I welcome messages from praying supporters, partner churches, or anyone desiring to connect about the Gospel work in Choma, Zambia.
        </p>
      </div>

      {/* ── Contact Card matching reference style ── */}
      <div className="bg-white p-6 sm:p-10 md:p-16 shadow-2xl border border-stone-200/80 w-full min-w-0">
        
        {formSent ? (
          <div className="text-center py-16 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-brand-primary mx-auto animate-bounce" />
            <h2 className="serif text-2xl font-bold text-stone-850">
              Message Received
            </h2>
            <p id="form-status" className="text-[11px] font-bold uppercase tracking-[0.35em]" style={{ color: '#21834a' }}>
              Your message has been sent successfully!
            </p>
            <p className="text-xs text-stone-600 max-w-sm mx-auto leading-relaxed">
              Thank you in Christ. Sunday will respond to your email as soon as field duties permit.
            </p>
          </div>
        ) : (
          <form id="contact-form" onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              
              <div className="border-b-2 border-slate-100 focus-within:border-brand-primary transition-colors">
                <label htmlFor="name" className="text-[9px] font-bold tracking-[0.3em] text-slate-400 uppercase block mb-1">
                  Full Name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full py-2 text-sm tracking-wide font-medium outline-none bg-transparent text-stone-850 placeholder:text-stone-300"
                />
              </div>

              <div className="border-b-2 border-slate-100 focus-within:border-brand-primary transition-colors">
                <label htmlFor="email" className="text-[9px] font-bold tracking-[0.3em] text-slate-400 uppercase block mb-1">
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
              <label htmlFor="subject" className="text-[9px] font-bold tracking-[0.3em] text-slate-400 uppercase block mb-1">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Church Partnership / Prayer / Encouragement / Support"
                className="w-full py-2 text-sm tracking-wide font-medium outline-none bg-transparent text-stone-850 placeholder:text-stone-300"
              />
            </div>

            <div className="border-b-2 border-slate-100 focus-within:border-brand-primary transition-colors">
              <label htmlFor="message" className="text-[9px] font-bold tracking-[0.3em] text-slate-400 uppercase block mb-1">
                Your Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share your thoughts, questions, or message..."
                className="w-full py-2 text-sm tracking-wide font-medium outline-none bg-transparent text-stone-850 resize-none placeholder:text-stone-300"
              ></textarea>
            </div>

            <div className="text-center pt-2">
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

        {/* Field Station */}
        <div className="mt-12 pt-8 border-t border-stone-100 text-xs text-stone-600 font-mono">
          <div>
            <span className="text-[9px] uppercase font-bold text-stone-400 tracking-wider block mb-1">
              Field Station:
            </span>
            <span className="text-stone-850 font-bold">
              {MISSIONARY.homeTown}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
};
