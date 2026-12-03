import React from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant = 'primary' | 'secondary' | 'outline';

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
  id
}) => {
  const baseClasses =
    "inline-flex items-center justify-center px-8 py-3.5 uppercase tracking-[0.25em] text-[10px] font-bold transition-all duration-300 min-h-[44px] border active:scale-[0.98] select-none";

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      "bg-brand-primary text-white border-brand-primary hover:bg-stone-850 hover:border-stone-850 hover:text-white shadow-sm",
    secondary:
      "bg-white text-stone-850 border-stone-850 hover:bg-brand-bg",
    outline:
      "border-stone-850 text-stone-850 hover:bg-stone-850 hover:text-white bg-white"
  };

  const widthClass = fullWidth ? "w-full" : "w-auto";
  const disabledClass = disabled ? "opacity-60 cursor-not-allowed pointer-events-none" : "";
  const combined = `${baseClasses} ${variantClasses[variant]} ${widthClass} ${disabledClass} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combined} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    if (href.startsWith('#')) {
      return (
        <a href={href} className={combined} onClick={onClick}>
          {children}
        </a>
      );
    }
    return (
      <a
        href={href}
        target={target || "_blank"}
        rel={rel || "noopener noreferrer"}
        className={combined}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button id={id} type={type} onClick={onClick} disabled={disabled} className={combined}>
      {children}
    </button>
  );
};
