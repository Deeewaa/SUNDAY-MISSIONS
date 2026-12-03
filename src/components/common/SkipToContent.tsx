import React from 'react';

export const SkipToContent: React.FC = () => {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-6 focus:py-3 focus:bg-stone-850 focus:text-white focus:font-bold focus:shadow-2xl focus:outline-none focus:ring-2 focus:ring-brand-primary"
    >
      Skip to main content
    </a>
  );
};
