import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FinalMessageSectionProps {
  headline: string;
  paragraphs: string[];
  signature: string;
  isEditMode: boolean;
  onUpdate: (patch: {
    headline?: string;
    paragraphs?: string[];
    signature?: string;
  }) => void;
  onOpenStudio: () => void;
}

const STAR_COORDS = [
  { top: '12%', left: '14%', delay: '0s', size: 2 },
  { top: '20%', left: '78%', delay: '1.2s', size: 3 },
  { top: '34%', left: '28%', delay: '2.1s', size: 2 },
  { top: '18%', left: '52%', delay: '0.7s', size: 2 },
  { top: '44%', left: '88%', delay: '1.8s', size: 2 },
  { top: '65%', left: '16%', delay: '2.9s', size: 3 },
  { top: '72%', left: '72%', delay: '0.4s', size: 2 },
  { top: '82%', left: '42%', delay: '1.6s', size: 2 },
  { top: '55%', left: '62%', delay: '3.2s', size: 2 },
  { top: '28%', left: '9%', delay: '2.5s', size: 2 },
];

export const FinalMessageSection: React.FC<FinalMessageSectionProps> = ({
  headline,
  paragraphs,
  signature,
  isEditMode,
  onUpdate,
  onOpenStudio,
}) => {
  return (
    <footer
      id="forever"
      className="relative py-28 sm:py-36 px-6 sm:px-10 bg-gradient-to-b from-[#5B1927]/88 via-[#3B1019]/86 to-[#24090E]/92 text-[#FBF4E7] overflow-hidden"
    >
      {/* Subtle warm champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 35%, rgba(197, 164, 109, 0.14) 0%, rgba(29, 7, 14, 0) 65%)',
        }}
      />

      {/* Quiet starlight dots */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STAR_COORDS.map((star, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#F6DFC0] star-twinkle"
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-2xl mx-auto text-center">
        <p className="text-xs tracking-[0.22em] uppercase text-[#E7C28D] font-medium mb-4">
          10 · Until Forever Feels Like Every Day
        </p>

        {isEditMode ? (
          <div className="space-y-4">
            <input
              type="text"
              aria-label="Final message headline"
              value={headline}
              onChange={(e) => onUpdate({ headline: e.target.value })}
              className="w-full text-center font-serif text-3xl sm:text-5xl text-[#32161B] bg-[#FDF6EE] rounded-lg px-4 py-2"
            />
            <textarea
              aria-label="Final message paragraphs"
              rows={9}
              value={paragraphs.join('\n\n')}
              onChange={(e) =>
                onUpdate({
                  paragraphs: e.target.value
                    .split(/\n\s*\n/)
                    .map((p) => p.trim())
                    .filter(Boolean),
                })
              }
              className="w-full text-center text-base text-[#32161B] bg-[#FDF6EE] rounded-lg p-4"
            />
            <input
              type="text"
              aria-label="Final signature"
              value={signature}
              onChange={(e) => onUpdate({ signature: e.target.value })}
              className="w-full text-center font-serif italic text-2xl text-[#32161B] bg-[#FDF6EE] rounded-lg px-4 py-2"
            />
          </div>
        ) : (
          <>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-[3.35rem] leading-[1.12] font-medium tracking-tight text-[#F6DFC0] mb-10">
              {headline}
            </h2>

            <div className="space-y-5 text-base sm:text-lg leading-[1.85] text-[#FAF0EA]/92 mb-12">
              {paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="flex items-center justify-center gap-3 mb-8" aria-hidden="true">
              <span className="w-10 h-[1px] bg-[#E7C28D]/65" />
              <span className="w-1.5 h-1.5 rotate-45 bg-[#E7C28D]" />
              <span className="w-10 h-[1px] bg-[#E7C28D]/65" />
            </div>

            <p className="font-serif italic text-3xl sm:text-4xl text-[#F6DFC0] mb-16">
              {signature}
            </p>
          </>
        )}

        {/* Quiet Footer Actions */}
        <div className="pt-8 border-t border-[#E7C28D]/20 flex flex-wrap items-center justify-center gap-6 text-xs text-[#F4DDD3]/80">
          <a
            href="#opening"
            className="inline-flex items-center gap-1.5 hover:text-[#F8F3EB] transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Back to the Beginning</span>
          </a>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={onOpenStudio}
            className="hover:text-[#F8F3EB] transition-colors"
          >
            Customize Gift & Photos
          </button>
        </div>
      </div>
    </footer>
  );
};
