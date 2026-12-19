"use client";
import React from "react";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";
import { useConsultation } from "@/components/providers/ConsultationProvider";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "text" | "consultation";
  href?: string;
  children?: React.ReactNode;
  className?: string;
  serviceName?: string;
  icon?: boolean;
}

export function Button({
  variant = "primary",
  href,
  children,
  className,
  onClick,
  serviceName,
  icon = true,
  ...props
}: ButtonProps) {
  const { openConsultation } = useConsultation();

  const baseStyles =
    "group inline-flex items-center justify-center font-medium transition-[background-color,border-color,color,transform,opacity] duration-300 ease-luxury active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-brand focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian disabled:opacity-50 disabled:pointer-events-none";

  const variants = {
    primary:
      "bg-soft-white text-obsidian hover:bg-white px-7 py-3.5 text-[13px] font-semibold tracking-[0.06em] rounded-full min-h-[46px]",
    secondary:
      "border border-white/20 bg-transparent text-soft-white hover:border-soft-white hover:bg-white/[0.04] px-7 py-3.5 text-[13px] font-medium tracking-[0.06em] rounded-full min-h-[46px]",
    text:
      "text-silver hover:text-soft-white px-0 py-2 text-[13px] font-medium tracking-[0.04em] border-b border-white/20 hover:border-soft-white min-h-[44px]",
    consultation:
      "bg-soft-white text-obsidian hover:bg-white px-7 py-3.5 text-[13px] font-semibold tracking-[0.06em] rounded-full min-h-[46px]",
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (variant === "consultation" && !onClick) {
      openConsultation(serviceName);
    } else if (onClick) {
      onClick(e);
    }
  };

  const content = (
    <>
      <span>{variant === "consultation" && !children ? "Book consultation" : children}</span>
      {icon && (
        <ArrowRight className="w-4 h-4 ml-2.5 transition-transform duration-300 ease-luxury group-hover:translate-x-1" />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={cn(baseStyles, variants[variant], className)}>
        {content}
      </a>
    );
  }

  return (
    <button
      onClick={handleClick}
      className={cn(baseStyles, variants[variant], className)}
      {...props}
    >
      {content}
    </button>
  );
}
