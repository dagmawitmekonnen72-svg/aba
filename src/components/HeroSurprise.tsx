import React from 'react';
import { ArrowDown } from 'lucide-react';
import { useFlowerBurst } from './FlowerBurstOverlay';

interface HeroSurpriseProps {
  headline: string;
  message: string;
  ctaLabel: string;
  hasEntered: boolean;
  onEnter: () => void;
  isEditMode: boolean;
  onUpdate: (field: 'headline' | 'message' | 'ctaLabel', value: string) => void;
}

export const HeroSurprise: React.FC<HeroSurpriseProps> = ({
  headline,
  message,
  ctaLabel,
  hasEntered,
  onEnter,
  isEditMode,
  onUpdate,
}) => {
  const { spreadFlowers } = useFlowerBurst();

  return (
    <section
      id="opening"
      className="relative min-h-[100dvh] flex items-center justify-center px-6 py-20 overflow-hidden"
    >
      {/* Warm rose-crimson & terracotta-amber scrim over the existing portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(146, 44, 58, 0.46) 0%, rgba(110, 28, 42, 0.44) 55%, rgba(62, 14, 24, 0.68) 100%)',
        }}
      />

      {/* Soft champagne-gold ambient halo behind the opening dedication */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, rgba(231, 194, 141, 0.16) 0%, rgba(231, 194, 141, 0) 52%)',
        }}
      />

      {/* Delicate champagne-gold hairline frame with corner brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-5 sm:inset-10 border border-[#E7C28D]/45 rounded-[2px]"
      >
        <span className="absolute -top-[1px] -left-[1px] w-5 h-5 border-t-2 border-l-2 border-[#E7C28D]" />
        <span className="absolute -top-[1px] -right-[1px] w-5 h-5 border-t-2 border-r-2 border-[#E7C28D]" />
        <span className="absolute -bottom-[1px] -left-[1px] w-5 h-5 border-b-2 border-l-2 border-[#E7C28D]" />
        <span className="absolute -bottom-[1px] -right-[1px] w-5 h-5 border-b-2 border-r-2 border-[#E7C28D]" />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-7 sm:inset-12 border border-[#FAF0EA]/20 rounded-[2px]"
      />

      <div className="relative z-10 max-w-2xl mx-auto text-center animate-gentle-fade">
        <p className="text-xs tracking-[0.22em] uppercase text-[#F4DFC2] mb-6 font-medium">
          No Special Occasion · Just For You
        </p>

        {isEditMode ? (
          <input
            type="text"
            aria-label="Opening headline"
            value={headline}
            onChange={(e) => onUpdate('headline', e.target.value)}
            className="w-full text-center font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-[#32161B] bg-[#FDF6EE]/95 border border-[#E7C28D] rounded-lg px-4 py-2 mb-8 focus:outline-none"
          />
        ) : (
          <h1 className="font-serif text-[clamp(2.65rem,5.4vw,4.5rem)] leading-[1.06] font-medium text-[#F6DFC0] tracking-tight mb-8 drop-shadow-[0_3px_22px_rgba(45,10,18,0.6)]">
            {headline}
          </h1>
        )}

        <div className="flex items-center justify-center gap-3 mb-8" aria-hidden="true">
          <span className="w-10 h-[1px] bg-[#E7C28D]/80" />
          <span className="w-1.5 h-1.5 rotate-45 bg-[#E7C28D]" />
          <span className="w-10 h-[1px] bg-[#E7C28D]/80" />
        </div>

        {isEditMode ? (
          <textarea
            aria-label="Opening message"
            rows={4}
            value={message}
            onChange={(e) => onUpdate('message', e.target.value)}
            className="w-full text-center text-base sm:text-lg leading-relaxed text-[#32161B] bg-[#FDF6EE]/95 border border-[#E7C28D] rounded-lg px-4 py-3 mb-10 focus:outline-none"
          />
        ) : (
          <p className="text-base sm:text-lg leading-[1.8] text-[#FAF0EA]/95 max-w-xl mx-auto mb-11 font-normal drop-shadow-[0_1px_12px_rgba(45,10,18,0.5)]">
            {message}
          </p>
        )}

        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={(e) => {
              spreadFlowers(e);
              onEnter();
            }}
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#6E1E2B]/88 border border-[#E7C28D] text-[#F6DFC0] text-sm sm:text-base font-medium tracking-wide shadow-[0_12px_34px_-10px_rgba(40,8,14,0.65)] hover:bg-[#E7C28D] hover:text-[#4A141D] hover:-translate-y-0.5 hover:shadow-[0_16px_38px_-8px_rgba(231,194,141,0.5)] transition-all duration-200 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E7C28D]"
          >
            <span>{ctaLabel}</span>
            <ArrowDown className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" />
          </button>

          {hasEntered && (
            <span className="text-xs text-[#F4DFC2]/90">
              Scroll down to continue through our story
            </span>
          )}
        </div>
      </div>
    </section>
  );
};
