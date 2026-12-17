import React from 'react';

interface EffortSectionProps {
  headline: string;
  paragraphs: string[];
  closingHighlight: string;
  isEditMode: boolean;
  onUpdate: (patch: {
    headline?: string;
    paragraphs?: string[];
    closingHighlight?: string;
  }) => void;
}

export const EffortSection: React.FC<EffortSectionProps> = ({
  headline,
  paragraphs,
  closingHighlight,
  isEditMode,
  onUpdate,
}) => {
  return (
    <section
      id="appreciation"
      className="relative py-24 sm:py-32 px-6 sm:px-10 bg-gradient-to-b from-[#74202E]/84 via-[#882837]/80 to-[#74202E]/84 backdrop-blur-[2px] overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(231, 194, 141, 0.14) 0%, rgba(116, 32, 46, 0) 68%)',
        }}
      />

      <div className="relative max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-xs tracking-[0.2em] uppercase text-[#E7C28D] font-medium mb-3">
            04 · I See Your Effort
          </p>
          {isEditMode ? (
            <input
              type="text"
              aria-label="Appreciation headline"
              value={headline}
              onChange={(e) => onUpdate({ headline: e.target.value })}
              className="w-full text-center font-serif text-3xl sm:text-5xl text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg px-4 py-2"
            />
          ) : (
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#F6DFC0] tracking-tight">
              {headline}
            </h2>
          )}
        </div>

        <div className="bg-[#5A1723]/78 border border-[#E7C28D]/35 rounded-2xl px-7 py-10 sm:px-14 sm:py-14 shadow-[0_18px_46px_-22px_rgba(32,6,11,0.55)]">
          {isEditMode ? (
            <div className="space-y-4">
              <label className="block text-xs font-medium text-[#E7C28D] uppercase tracking-wider">
                Message Paragraphs (separate paragraphs with a blank line)
              </label>
              <textarea
                rows={12}
                value={paragraphs.join('\n\n')}
                onChange={(e) =>
                  onUpdate({
                    paragraphs: e.target.value
                      .split(/\n\s*\n/)
                      .map((p) => p.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full text-base leading-relaxed text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg p-4"
              />
              <label className="block text-xs font-medium text-[#E7C28D] uppercase tracking-wider pt-2">
                Closing Line
              </label>
              <input
                type="text"
                value={closingHighlight}
                onChange={(e) => onUpdate({ closingHighlight: e.target.value })}
                className="w-full font-serif italic text-2xl text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg px-4 py-2"
              />
            </div>
          ) : (
            <div className="max-w-prose mx-auto space-y-6">
              {paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`text-base sm:text-[1.0625rem] leading-[1.85] text-[#FAF0EA]/95 ${
                    idx === 0
                      ? 'first-letter:font-serif first-letter:text-5xl first-letter:font-medium first-letter:text-[#F6DFC0] first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:mt-1'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-8 mt-8 border-t border-[#E7C28D]/30 text-center">
                <p className="font-serif italic text-2xl sm:text-3xl text-[#F6DFC0] font-medium">
                  {closingHighlight}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
