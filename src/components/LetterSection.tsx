import React, { useState } from 'react';
import { MailOpen, RotateCcw } from 'lucide-react';
import { useFlowerBurst } from './FlowerBurstOverlay';

interface LetterSectionProps {
  headline: string;
  salutation: string;
  body: string;
  signOff: string;
  isEditMode: boolean;
  onUpdate: (patch: {
    headline?: string;
    salutation?: string;
    body?: string;
    signOff?: string;
  }) => void;
}

export const LetterSection: React.FC<LetterSectionProps> = ({
  headline,
  salutation,
  body,
  signOff,
  isEditMode,
  onUpdate,
}) => {
  const [isOpened, setIsOpened] = useState(false);
  const [handwritten, setHandwritten] = useState(false);
  const { spreadFlowers } = useFlowerBurst();

  const showLetter = isOpened || isEditMode;

  return (
    <section
      id="letter"
      className="py-24 sm:py-32 px-6 sm:px-10 bg-gradient-to-b from-[#8A2939]/82 via-[#983141]/78 to-[#822434]/82 backdrop-blur-[2px] border-y border-[#E7C28D]/25"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs tracking-[0.2em] uppercase text-[#E7C28D] font-medium mb-3">
            07 · A Letter You Can Keep
          </p>
          {isEditMode ? (
            <input
              type="text"
              aria-label="Letter headline"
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

        {/* Closed Wax-Sealed Envelope State */}
        {!showLetter ? (
          <div className="max-w-xl mx-auto">
            <button
              type="button"
              onClick={(e) => {
                spreadFlowers(e);
                setIsOpened(true);
              }}
              className="group relative w-full text-center bg-gradient-to-br from-[#F9EAE0] via-[#F2D9CC] to-[#E6C0B4] border border-[#E7C28D]/85 rounded-2xl p-10 sm:p-16 shadow-[0_24px_56px_-22px_rgba(32,6,11,0.58)] hover:shadow-[0_28px_64px_-20px_rgba(32,6,11,0.68)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#E7C28D]"
            >
              {/* Decorative Envelope Flap Lines */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 120"
                className="w-full h-auto max-w-sm mx-auto mb-4 text-[#A94957]/40"
                fill="none"
              >
                <path
                  d="M10 10 L200 105 L390 10"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
              </svg>

              {/* Wax Seal */}
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br from-[#9E2B3E] to-[#741A29] text-[#F6DFC0] flex items-center justify-center shadow-[0_10px_24px_rgba(92,20,32,0.48)] ring-4 ring-[#8D2436]/20 ring-offset-2 ring-offset-[#F4DCD1] group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                <MailOpen className="w-6 h-6" />
              </div>

              <p className="font-serif text-2xl sm:text-3xl text-[#3A161C] mb-2">
                {salutation}
              </p>
              <p className="text-sm text-[#6B3B41] mb-6">
                Tap to unseal and read a letter written just for you
              </p>
              <span className="inline-block px-6 py-2.5 rounded-full bg-[#8D2436] text-[#F6DFC0] text-xs font-medium tracking-wide shadow-sm group-hover:bg-[#741A29] transition-colors">
                Open Letter
              </span>
            </button>
          </div>
        ) : (
          /* Unfolded Stationery State */
          <div className="animate-letter-unfold">
            {/* Controls Bar above stationery */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="inline-flex items-center p-1 rounded-lg bg-[#5B1824]/75 border border-[#E7C28D]/35">
                <button
                  type="button"
                  onClick={() => setHandwritten(false)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    !handwritten
                      ? 'bg-[#E7C28D] text-[#4A141D] shadow-sm'
                      : 'text-[#F5E4DC] hover:text-[#F6DFC0]'
                  }`}
                >
                  Editorial Print
                </button>
                <button
                  type="button"
                  onClick={() => setHandwritten(true)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    handwritten
                      ? 'bg-[#E7C28D] text-[#4A141D] shadow-sm'
                      : 'text-[#F5E4DC] hover:text-[#F6DFC0]'
                  }`}
                >
                  Handwritten Script
                </button>
              </div>

              {!isEditMode && (
                <button
                  type="button"
                  onClick={() => setIsOpened(false)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#F4DDD3] hover:text-[#F6DFC0] transition-colors py-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Fold Envelope</span>
                </button>
              )}
            </div>

            {/* Heirloom Stationery Paper */}
            <article className="relative bg-gradient-to-b from-[#FFFDF7] to-[#FAF0E2] border border-[#D4A36A]/55 rounded-xl px-7 py-10 sm:px-14 sm:py-14 shadow-[0_24px_56px_-22px_rgba(32,6,11,0.55)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#D4A36A]/30 rounded-lg"
              />
              {isEditMode ? (
                <div className="relative z-10 space-y-4">
                  <input
                    type="text"
                    aria-label="Salutation"
                    value={salutation}
                    onChange={(e) => onUpdate({ salutation: e.target.value })}
                    className="w-full font-serif italic text-2xl text-[#641E32] bg-[#F8F3EB] border border-[#C5A46D]/40 rounded px-3 py-2"
                  />
                  <textarea
                    aria-label="Letter body"
                    rows={16}
                    value={body}
                    onChange={(e) => onUpdate({ body: e.target.value })}
                    className="w-full text-base leading-relaxed text-[#292323] bg-[#F8F3EB] border border-[#C5A46D]/40 rounded p-4"
                  />
                  <input
                    type="text"
                    aria-label="Letter sign-off"
                    value={signOff}
                    onChange={(e) => onUpdate({ signOff: e.target.value })}
                    className="w-full font-serif italic text-2xl text-[#641E32] bg-[#F8F3EB] border border-[#C5A46D]/40 rounded px-3 py-2"
                  />
                </div>
              ) : (
                <div className="max-w-prose mx-auto">
                  <p
                    className={`mb-7 text-[#641E32] ${
                      handwritten
                        ? 'font-handwritten text-3xl sm:text-4xl'
                        : 'font-serif italic text-2xl sm:text-3xl'
                    }`}
                  >
                    {salutation}
                  </p>

                  <div className="space-y-5">
                    {body
                      .split(/\n\s*\n/)
                      .map((para) => para.trim())
                      .filter(Boolean)
                      .map((para, idx) => (
                        <p
                          key={idx}
                          className={
                            handwritten
                              ? 'font-handwritten text-[1.55rem] sm:text-[1.7rem] leading-[1.45] text-[#292323]'
                              : 'font-serif text-[1.1875rem] sm:text-[1.25rem] leading-[1.8] text-[#292323]'
                          }
                        >
                          {para}
                        </p>
                      ))}
                  </div>

                  <p
                    className={`mt-10 text-[#641E32] ${
                      handwritten
                        ? 'font-handwritten text-3xl sm:text-4xl'
                        : 'font-serif italic text-2xl sm:text-3xl'
                    }`}
                  >
                    {signOff}
                  </p>
                </div>
              )}
            </article>
          </div>
        )}
      </div>
    </section>
  );
};
