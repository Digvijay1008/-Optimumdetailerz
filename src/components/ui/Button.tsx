'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useConsultation } from '../providers/ConsultationProvider';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'text' | 'consultation';
  href?: string;
  icon?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps>(
  ({ className, variant = 'primary', href, icon = true, children, ...props }, ref) => {
    const { openConsultation } = useConsultation();

    const baseStyles = "inline-flex items-center justify-center gap-3 text-[11px] font-bold uppercase tracking-[0.1em] transition-all duration-300";
    
    // We ensure comfortable touch target minimum heights for standard buttons
    const variants = {
      primary: "bg-orange-brand text-soft-white px-8 min-h-[44px] md:h-[52px] rounded-[4px] hover:bg-orange-hover shadow-sm",
      secondary: "bg-white/5 border border-white/10 text-white px-8 min-h-[44px] md:h-[52px] rounded-[4px] hover:bg-white/10",
      text: "text-soft-white hover:text-silver bg-transparent p-0 min-h-[44px] md:min-h-0",
      consultation: "bg-orange-brand text-soft-white px-8 min-h-[44px] md:h-[52px] rounded-[4px] hover:bg-orange-hover shadow-sm",
    };

    const combinedClassName = cn(baseStyles, variants[variant], className);

    const content = (
      <>
        <span>{children || (variant === 'consultation' ? 'Book a Consultation' : '')}</span>
        {icon && <ArrowRight className={cn("w-3.5 h-3.5", variant === 'text' ? "text-orange-brand group-hover:translate-x-1 transition-transform duration-300" : "group-hover:translate-x-1 transition-transform")} />}
      </>
    );

    if (href) {
      return (
        <a 
          href={href} 
          className={cn("group", combinedClassName)} 
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...(props as any)}
        >
          {content}
        </a>
      );
    }

    return (
      <button 
        ref={ref as React.Ref<HTMLButtonElement>}
        className={cn("group", combinedClassName)} 
        onClick={variant === 'consultation' ? (e) => { openConsultation(); if (props.onClick) props.onClick(e as any); } : props.onClick}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = 'Button';
