import React, { useState } from 'react';
import { Mail, RefreshCw, X } from 'lucide-react';
import { SurprisesContent } from '../types/gift';
import { useFlowerBurst } from './FlowerBurstOverlay';

interface LittleSurprisesSectionProps {
  surprises: SurprisesContent;
  isEditMode: boolean;
  onUpdateSurprises: (patch: Partial<SurprisesContent>) => void;
}

export const LittleSurprisesSection: React.FC<LittleSurprisesSectionProps> = ({
  surprises,
  isEditMode,
  onUpdateSurprises,
}) => {
  const [loveNoteIdx, setLoveNoteIdx] = useState(0);
  const [proudIdx, setProudIdx] = useState<number | null>(null);
  const [missMeOpen, setMissMeOpen] = useState(false);
  const [difficultOpen, setDifficultOpen] = useState(false);
  const [chooseIdx, setChooseIdx] = useState<number | null>(null);
  const { spreadFlowers } = useFlowerBurst();

  const nextLoveNote = (e: React.MouseEvent<HTMLButtonElement>) => {
    spreadFlowers(e);
    if (surprises.loveNotes.length <= 1) return;
    setLoveNoteIdx((prev) => (prev + 1) % surprises.loveNotes.length);
  };

  const nextProudReason = (e: React.MouseEvent<HTMLButtonElement>) => {
    spreadFlowers(e);
    if (surprises.proudReasons.length === 0) return;
    setProudIdx((prev) =>
      prev === null ? 0 : (prev + 1) % surprises.proudReasons.length
    );
  };

  const nextChooseReason = (e: React.MouseEvent<HTMLButtonElement>) => {
    spreadFlowers(e);
    if (surprises.chooseYouReasons.length === 0) return;
    setChooseIdx((prev) =>
      prev === null ? 0 : (prev + 1) % surprises.chooseYouReasons.length
    );
  };

  return (
    <section
      id="surprises"
      className="py-24 sm:py-32 px-6 sm:px-10 bg-gradient-to-b from-[#8A2939]/82 via-[#983141]/78 to-[#822434]/82 backdrop-blur-[2px] border-t border-[#E7C28D]/25"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <p className="text-xs tracking-[0.2em] uppercase text-[#E7C28D] font-medium mb-3">
            09 · Little Surprises
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#F6DFC0] tracking-tight mb-4">
            Small Reminders, Whenever You Need One.
          </h2>
          <p className="text-base sm:text-lg text-[#FAF0EA]/90">
            Five quiet things you can open whenever the day feels long or you just want to smile.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Random Love Message Generator */}
          <div className="romantic-card bg-[#5B1824]/82 border border-[#E7C28D]/35 rounded-2xl p-7 flex flex-col justify-between shadow-[0_14px_34px_-18px_rgba(32,6,11,0.55)] hover:-translate-y-1.5 hover:-rotate-[0.8deg] hover:scale-[1.015] hover:border-[#E7C28D]/80 hover:shadow-[0_24px_46px_-16px_rgba(32,6,11,0.7)]">
            <div>
              <p className="text-xs tracking-wider uppercase text-[#E7C28D] font-medium mb-3">
                01 · Random Love Note
              </p>
              {isEditMode ? (
                <textarea
                  aria-label="Love notes (one per line)"
                  rows={6}
                  value={surprises.loveNotes.join('\n')}
                  onChange={(e) =>
                    onUpdateSurprises({
                      loveNotes: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full text-sm text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded p-2.5"
                />
              ) : (
                <p
                  key={loveNoteIdx}
                  className="animate-gentle-fade font-serif text-2xl leading-snug text-[#F6DFC0] mb-6 min-h-[5.5rem]"
                >
                  “{surprises.loveNotes[loveNoteIdx] ?? ''}”
                </p>
              )}
            </div>

            {!isEditMode && (
              <button
                type="button"
                onClick={nextLoveNote}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-[#E7C28D] text-[#F6DFC0] text-xs font-medium hover:bg-[#E7C28D] hover:text-[#4A141D] transition-colors whitespace-nowrap"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Draw Another Note</span>
              </button>
            )}
          </div>

          {/* 2. Why I Am Proud of You */}
          <div className="romantic-card bg-[#5B1824]/82 border border-[#E7C28D]/35 rounded-2xl p-7 flex flex-col justify-between shadow-[0_14px_34px_-18px_rgba(32,6,11,0.55)] hover:-translate-y-1.5 hover:rotate-[0.8deg] hover:scale-[1.015] hover:border-[#E7C28D]/80 hover:shadow-[0_24px_46px_-16px_rgba(32,6,11,0.7)]">
            <div>
              <p className="text-xs tracking-wider uppercase text-[#E7C28D] font-medium mb-3">
                02 · Why I Am Proud of You
              </p>
              {isEditMode ? (
                <textarea
                  aria-label="Proud of you reasons (one per line)"
                  rows={6}
                  value={surprises.proudReasons.join('\n')}
                  onChange={(e) =>
                    onUpdateSurprises({
                      proudReasons: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full text-sm text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded p-2.5"
                />
              ) : proudIdx === null ? (
                <p className="text-[15px] leading-relaxed text-[#FAF0EA]/88 mb-6 min-h-[5.5rem]">
                  In case nobody told you today—tap below to read why I admire the way you carry your days.
                </p>
              ) : (
                <p
                  key={proudIdx}
                  className="animate-gentle-fade font-serif text-2xl leading-snug text-[#F6DFC0] mb-6 min-h-[5.5rem]"
                >
                  {surprises.proudReasons[proudIdx]}
                </p>
              )}
            </div>

            {!isEditMode && (
              <button
                type="button"
                onClick={nextProudReason}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-[#E7C28D] text-[#F6DFC0] text-xs font-medium hover:bg-[#E7C28D] hover:text-[#4A141D] transition-colors whitespace-nowrap"
              >
                {proudIdx === null ? 'Why I Am Proud of You' : 'Show Another Reason'}
              </button>
            )}
          </div>

          {/* 3. Open When You Miss Me Digital Letter */}
          <div className="romantic-card bg-[#5B1824]/82 border border-[#E7C28D]/35 rounded-2xl p-7 flex flex-col justify-between shadow-[0_14px_34px_-18px_rgba(32,6,11,0.55)] hover:-translate-y-1.5 hover:-rotate-[0.8deg] hover:scale-[1.015] hover:border-[#E7C28D]/80 hover:shadow-[0_24px_46px_-16px_rgba(32,6,11,0.7)]">
            <div>
              <p className="text-xs tracking-wider uppercase text-[#E7C28D] font-medium mb-3">
                03 · Sealed For Distance
              </p>
              <h3 className="font-serif text-2xl text-[#F6DFC0] mb-2">
                {surprises.missMeLetter.title}
              </h3>
              {isEditMode ? (
                <textarea
                  aria-label="Miss me letter body"
                  rows={5}
                  value={surprises.missMeLetter.body}
                  onChange={(e) =>
                    onUpdateSurprises({
                      missMeLetter: {
                        ...surprises.missMeLetter,
                        body: e.target.value,
                      },
                    })
                  }
                  className="w-full text-sm text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded p-2.5"
                />
              ) : (
                <p className="text-[15px] leading-relaxed text-[#FAF0EA]/88 mb-6">
                  A short digital letter waiting for the evenings when the miles feel extra quiet.
                </p>
              )}
            </div>

            {!isEditMode && (
              <button
                type="button"
                onClick={(e) => {
                  spreadFlowers(e);
                  setMissMeOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#E7C28D] text-[#4A141D] text-xs font-medium hover:bg-[#F6DFC0] transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open Letter</span>
              </button>
            )}
          </div>

          {/* 4. For Your Difficult Days */}
          <div className="romantic-card bg-[#5B1824]/82 border border-[#E7C28D]/35 rounded-2xl p-7 flex flex-col justify-between shadow-[0_14px_34px_-18px_rgba(32,6,11,0.55)] hover:-translate-y-1.5 hover:rotate-[0.8deg] hover:scale-[1.015] hover:border-[#E7C28D]/80 hover:shadow-[0_24px_46px_-16px_rgba(32,6,11,0.7)]">
            <div>
              <p className="text-xs tracking-wider uppercase text-[#E7C28D] font-medium mb-3">
                04 · Encouragement Card
              </p>
              <h3 className="font-serif text-2xl text-[#F6DFC0] mb-2">
                {surprises.difficultDaysCard.title}
              </h3>
              {isEditMode ? (
                <textarea
                  aria-label="Difficult days encouragement"
                  rows={5}
                  value={surprises.difficultDaysCard.paragraphs.join('\n\n')}
                  onChange={(e) =>
                    onUpdateSurprises({
                      difficultDaysCard: {
                        ...surprises.difficultDaysCard,
                        paragraphs: e.target.value
                          .split(/\n\s*\n/)
                          .map((p) => p.trim())
                          .filter(Boolean),
                      },
                    })
                  }
                  className="w-full text-sm text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded p-2.5"
                />
              ) : difficultOpen ? (
                <div className="animate-gentle-fade space-y-3 text-sm leading-relaxed text-[#FAF0EA]/95 mb-5">
                  {surprises.difficultDaysCard.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              ) : (
                <p className="text-[15px] leading-relaxed text-[#FAF0EA]/88 mb-6">
                  For heavy workdays when you feel tired or stretched thin. Open whenever you need gentle grounding.
                </p>
              )}
            </div>

            {!isEditMode && (
              <button
                type="button"
                onClick={(e) => {
                  if (!difficultOpen) spreadFlowers(e);
                  setDifficultOpen((prev) => !prev);
                }}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full border border-[#E7C28D] text-[#F6DFC0] text-xs font-medium hover:bg-[#E7C28D] hover:text-[#4A141D] transition-colors whitespace-nowrap"
              >
                {difficultOpen ? 'Fold Card' : 'Read Encouragement'}
              </button>
            )}
          </div>

          {/* 5. One More Reason I Choose You */}
          <div className="romantic-card bg-gradient-to-br from-[#641A28]/90 to-[#47101B]/92 border border-[#E7C28D]/45 text-[#FAF0EA] rounded-2xl p-7 flex flex-col justify-between shadow-[0_18px_40px_-18px_rgba(32,6,11,0.65)] hover:-translate-y-1.5 hover:-rotate-[0.45deg] hover:scale-[1.01] hover:border-[#E7C28D]/85 hover:shadow-[0_26px_52px_-16px_rgba(32,6,11,0.72)] md:col-span-2 lg:col-span-2">
            <div>
              <div className="flex items-center justify-between gap-4 mb-3">
                <p className="text-xs tracking-wider uppercase text-[#E7C28D] font-medium">
                  05 · One More Reason I Choose You
                </p>
                {chooseIdx !== null && !isEditMode && (
                  <span className="text-xs text-[#F4DDD3]/85 tabular-nums">
                    Reason {String(chooseIdx + 1).padStart(2, '0')} /{' '}
                    {String(surprises.chooseYouReasons.length).padStart(2, '0')}
                  </span>
                )}
              </div>

              {isEditMode ? (
                <textarea
                  aria-label="Reasons I choose you (one per line)"
                  rows={5}
                  value={surprises.chooseYouReasons.join('\n')}
                  onChange={(e) =>
                    onUpdateSurprises({
                      chooseYouReasons: e.target.value
                        .split('\n')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  className="w-full text-sm text-[#32161B] bg-[#FDF6EE] rounded p-3"
                />
              ) : chooseIdx === null ? (
                <p className="font-serif text-2xl sm:text-3xl leading-snug text-[#F6DFC0] mb-6 max-w-xl">
                  Even after almost five years, choosing you is still the easiest part of my life.
                </p>
              ) : (
                <p
                  key={chooseIdx}
                  className="animate-gentle-fade font-serif italic text-2xl sm:text-3xl leading-snug text-[#F6DFC0] mb-6 max-w-xl"
                >
                  “{surprises.chooseYouReasons[chooseIdx]}”
                </p>
              )}
            </div>

            {!isEditMode && (
              <div>
                <button
                  type="button"
                  onClick={nextChooseReason}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#E7C28D] text-[#4A141D] text-xs sm:text-sm font-medium hover:bg-[#F6DFC0] transition-colors whitespace-nowrap"
                >
                  {chooseIdx === null
                    ? 'Reveal a Reason'
                    : 'Reveal One More Reason'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal for "Open When You Miss Me" Letter */}
      {missMeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={surprises.missMeLetter.title}
          className="fixed inset-0 z-50 bg-[#2E0A12]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setMissMeOpen(false)}
        >
          <div
            className="relative max-w-xl w-full bg-gradient-to-b from-[#FFFDF7] to-[#FAF0E2] border border-[#D4A36A]/65 rounded-2xl p-8 sm:p-12 shadow-2xl animate-letter-unfold"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 sm:inset-4 border border-[#D4A36A]/30 rounded-xl"
            />
            <button
              type="button"
              aria-label="Close letter"
              onClick={() => setMissMeOpen(false)}
              className="relative z-10 float-right p-2 rounded-full text-[#6B3B41] hover:text-[#762235] hover:bg-[#EAD6D2]/40 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10">
              <p className="text-xs tracking-[0.2em] uppercase text-[#762235] mb-2">
                Open When You Miss Me
              </p>
              <h3 className="font-serif text-3xl text-[#32161B] mb-6">
                {surprises.missMeLetter.title}
              </h3>

              <div className="space-y-4 text-base leading-[1.8] text-[#32161B] mb-8">
                {surprises.missMeLetter.body
                  .split(/\n\s*\n/)
                  .map((p) => p.trim())
                  .filter(Boolean)
                  .map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
              </div>

              <p className="font-serif italic text-2xl text-[#762235]">
                {surprises.missMeLetter.signOff}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
