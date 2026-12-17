import React, { useState } from 'react';
import { ChevronDown, Plus, Trash2 } from 'lucide-react';
import { LoveCard } from '../types/gift';

interface ThingsILoveSectionProps {
  headline: string;
  subtitle: string;
  cards: LoveCard[];
  isEditMode: boolean;
  onUpdateIntro: (field: 'headline' | 'subtitle', value: string) => void;
  onUpdateCard: (id: string, patch: Partial<LoveCard>) => void;
  onAddCard: () => void;
  onRemoveCard: (id: string) => void;
}

export const ThingsILoveSection: React.FC<ThingsILoveSectionProps> = ({
  headline,
  subtitle,
  cards,
  isEditMode,
  onUpdateIntro,
  onUpdateCard,
  onAddCard,
  onRemoveCard,
}) => {
  const [openCardIds, setOpenCardIds] = useState<Record<string, boolean>>({
    'lc-1': true,
  });

  const toggleCard = (id: string) => {
    setOpenCardIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="things-i-love"
      className="py-24 sm:py-32 px-6 sm:px-10 bg-gradient-to-b from-[#782230]/84 via-[#872938]/80 to-[#782230]/84 backdrop-blur-[2px]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <p className="text-xs tracking-[0.2em] uppercase text-[#E7C28D] font-medium mb-3">
            06 · Things I Love About You
          </p>
          {isEditMode ? (
            <div className="space-y-3">
              <input
                type="text"
                aria-label="Things I love headline"
                value={headline}
                onChange={(e) => onUpdateIntro('headline', e.target.value)}
                className="w-full text-center font-serif text-3xl sm:text-5xl text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg px-4 py-2"
              />
              <input
                type="text"
                aria-label="Things I love subtitle"
                value={subtitle}
                onChange={(e) => onUpdateIntro('subtitle', e.target.value)}
                className="w-full text-center text-base text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg px-4 py-2"
              />
            </div>
          ) : (
            <>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#F6DFC0] tracking-tight mb-4">
                {headline}
              </h2>
              <p className="text-base sm:text-lg text-[#FAF0EA]/90">{subtitle}</p>
            </>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((card, index) => {
            const isOpen = Boolean(openCardIds[card.id]) || isEditMode;
            const num = String(index + 1).padStart(2, '0');
            return (
              <div
                key={card.id}
                className={`romantic-card rounded-xl border hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#E7C28D]/85 hover:shadow-[0_22px_44px_-16px_rgba(32,6,11,0.65)] ${
                  index % 2 === 0 ? 'hover:-rotate-[0.65deg]' : 'hover:rotate-[0.65deg]'
                } ${
                  isOpen
                    ? 'bg-[#5B1824]/85 border-[#E7C28D]/55 shadow-[0_14px_32px_-16px_rgba(32,6,11,0.5)]'
                    : 'bg-[#5B1824]/58 border-[#E7C28D]/28'
                }`}
              >
                {isEditMode ? (
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[#E7C28D] tabular-nums">
                        {num}
                      </span>
                      <button
                        type="button"
                        aria-label={`Remove ${card.title}`}
                        onClick={() => onRemoveCard(card.id)}
                        className="p-1.5 text-[#F6DFC0]/80 hover:text-[#F6DFC0]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <input
                      type="text"
                      aria-label="Card title"
                      value={card.title}
                      onChange={(e) => onUpdateCard(card.id, { title: e.target.value })}
                      className="w-full font-serif text-2xl text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded px-3 py-1.5"
                    />
                    <textarea
                      aria-label="Card message"
                      rows={3}
                      value={card.message}
                      onChange={(e) => onUpdateCard(card.id, { message: e.target.value })}
                      className="w-full text-sm leading-relaxed text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded px-3 py-2"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleCard(card.id)}
                    className="w-full text-left p-6 sm:p-7 focus-visible:outline-2 focus-visible:outline-[#E7C28D] rounded-xl"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-3.5">
                        <span className="text-xs font-medium text-[#E7C28D] tabular-nums shrink-0">
                          {num}
                        </span>
                        <h3 className="font-serif text-2xl font-medium text-[#F6DFC0]">
                          {card.title}
                        </h3>
                      </div>
                      <ChevronDown
                        className={`w-4 h-4 text-[#E7C28D] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>

                    {isOpen && (
                      <p className="animate-gentle-fade mt-4 pl-8 text-[15px] leading-[1.7] text-[#FAF0EA]/90">
                        {card.message}
                      </p>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {isEditMode && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={onAddCard}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E7C28D] text-sm font-medium text-[#F6DFC0] hover:bg-[#E7C28D] hover:text-[#4A141D] transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Another Card</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
