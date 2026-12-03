import React from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';

interface StarStyleVars extends React.CSSProperties {
  '--angle': number;
  '--duration': number;
  '--delay': number;
  '--alpha': number;
  '--size': number;
  '--distance': number;
}

// Deterministic particle configurations matching the cosmic 3D galaxy starfield
const STATIC_STARS: StarStyleVars[] = [
  { '--angle': 42, '--duration': 12, '--delay': 2, '--alpha': 0.85, '--size': 3, '--distance': 24 },
  { '--angle': 138, '--duration': 16, '--delay': 5, '--alpha': 0.75, '--size': 2, '--distance': 32 },
  { '--angle': 215, '--duration': 10, '--delay': 7, '--alpha': 0.9, '--size': 3, '--distance': 20 },
  { '--angle': 310, '--duration': 14, '--delay': 4, '--alpha': 0.7, '--size': 2, '--distance': 28 },
];

const ORBIT_STARS: StarStyleVars[] = [
  { '--angle': 18, '--duration': 7, '--delay': 1, '--alpha': 0.85, '--size': 2, '--distance': 24 },
  { '--angle': 54, '--duration': 11, '--delay': 3, '--alpha': 0.65, '--size': 3, '--distance': 36 },
  { '--angle': 90, '--duration': 9, '--delay': 5, '--alpha': 0.9, '--size': 2, '--distance': 48 },
  { '--angle': 126, '--duration': 14, '--delay': 2, '--alpha': 0.55, '--size': 4, '--distance': 60 },
  { '--angle': 162, '--duration': 8, '--delay': 7, '--alpha': 0.8, '--size': 2, '--distance': 30 },
  { '--angle': 198, '--duration': 12, '--delay': 4, '--alpha': 0.7, '--size': 3, '--distance': 42 },
  { '--angle': 234, '--duration': 15, '--delay': 8, '--alpha': 0.6, '--size': 2, '--distance': 54 },
  { '--angle': 270, '--duration': 6, '--delay': 6, '--alpha': 0.9, '--size': 3, '--distance': 28 },
  { '--angle': 306, '--duration': 13, '--delay': 9, '--alpha': 0.5, '--size': 4, '--distance': 66 },
  { '--angle': 342, '--duration': 10, '--delay': 1, '--alpha': 0.75, '--size': 2, '--distance': 34 },
  { '--angle': 28, '--duration': 17, '--delay': 3, '--alpha': 0.65, '--size': 3, '--distance': 46 },
  { '--angle': 74, '--duration': 8, '--delay': 7, '--alpha': 0.85, '--size': 2, '--distance': 22 },
  { '--angle': 112, '--duration': 19, '--delay': 5, '--alpha': 0.55, '--size': 3, '--distance': 58 },
  { '--angle': 148, '--duration': 9, '--delay': 2, '--alpha': 0.8, '--size': 2, '--distance': 40 },
  { '--angle': 184, '--duration': 14, '--delay': 8, '--alpha': 0.7, '--size': 4, '--distance': 52 },
  { '--angle': 220, '--duration': 11, '--delay': 4, '--alpha': 0.9, '--size': 2, '--distance': 26 },
  { '--angle': 256, '--duration': 16, '--delay': 6, '--alpha': 0.6, '--size': 3, '--distance': 64 },
  { '--angle': 292, '--duration': 7, '--delay': 9, '--alpha': 0.85, '--size': 2, '--distance': 38 },
  { '--angle': 328, '--duration': 13, '--delay': 1, '--alpha': 0.7, '--size': 3, '--distance': 50 },
  { '--angle': 355, '--duration': 18, '--delay': 4, '--alpha': 0.6, '--size': 2, '--distance': 72 },
];

const CosmicGalaxyLayers: React.FC = () => (
  <>
    <span className="galaxy-btn__spark" aria-hidden="true" />
    <span className="galaxy-btn__backdrop" aria-hidden="true" />
    <span className="galaxy-btn__container" aria-hidden="true">
      {STATIC_STARS.map((style, idx) => (
        <span key={`static-${idx}`} className="galaxy-btn__star galaxy-btn__star--static" style={style} />
      ))}
    </span>
    <span className="galaxy-btn__galaxy" aria-hidden="true">
      <span className="galaxy-btn__ring">
        {ORBIT_STARS.map((style, idx) => (
          <span key={`orbit-${idx}`} className="galaxy-btn__star" style={style} />
        ))}
      </span>
    </span>
  </>
);

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  target?: string;
  rel?: string;
  disabled?: boolean;
  id?: string;
  cosmic?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  to,
  href,
  onClick,
  className = '',
  type = 'button',
  target,
  rel,
  disabled = false,
  id,
  cosmic = false
}) => {
  const baseClasses =
    "inline-flex items-center justify-center px-8 py-3.5 uppercase tracking-[0.25em] text-[10px] font-bold transition-all duration-300 min-h-[44px] border active:scale-[0.98] select-none";

  const variantClasses: Record<ButtonVariant, string> = {
    primary: cosmic
      ? "galaxy-btn bg-brand-primary text-white border-transparent hover:text-white shadow-sm"
      : "bg-brand-primary text-white border-brand-primary hover:bg-stone-850 hover:border-stone-850 hover:text-white shadow-sm",
    secondary:
      "bg-white text-stone-850 border-stone-850 hover:bg-brand-bg",
    outline:
      "border-stone-850 text-stone-850 hover:bg-stone-850 hover:text-white bg-white"
  };

  const widthClass = fullWidth ? "w-full" : "w-auto";
  const disabledClass = disabled ? "opacity-60 cursor-not-allowed pointer-events-none" : "";
  const combined = `${baseClasses} ${variantClasses[variant]} ${widthClass} ${disabledClass} ${className}`;

  const content = cosmic ? (
    <>
      <CosmicGalaxyLayers />
      <span className="relative z-[3] inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </>
  ) : (
    children
  );

  if (to) {
    return (
      <Link id={id} to={to} className={combined} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a id={id} href={href} className={combined} onClick={onClick}>
          {content}
        </a>
      );
    }
    return (
      <a
        id={id}
        href={href}
        target={target || "_blank"}
        rel={rel || "noopener noreferrer"}
        className={combined}
        onClick={onClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button id={id} type={type} onClick={onClick} disabled={disabled} className={combined}>
      {content}
    </button>
  );
};
