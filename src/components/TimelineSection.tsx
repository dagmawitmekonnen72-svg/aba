import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { TimelineMilestone } from '../types/gift';

interface TimelineSectionProps {
  headline: string;
  subtitle: string;
  milestones: TimelineMilestone[];
  isEditMode: boolean;
  onUpdateIntro: (field: 'headline' | 'subtitle', value: string) => void;
  onUpdateMilestone: (id: string, patch: Partial<TimelineMilestone>) => void;
  onAddMilestone: () => void;
  onRemoveMilestone: (id: string) => void;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  headline,
  subtitle,
  milestones,
  isEditMode,
  onUpdateIntro,
  onUpdateMilestone,
  onAddMilestone,
  onRemoveMilestone,
}) => {
  return (
    <section
      id="timeline"
      className="py-24 sm:py-32 px-6 sm:px-10 bg-gradient-to-b from-[#7B2332]/82 via-[#8B2B3B]/78 to-[#74202E]/84 backdrop-blur-[2px]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Heading */}
        <div className="max-w-2xl mx-auto text-center mb-16 sm:mb-20">
          <p className="text-xs tracking-[0.2em] uppercase text-[#E7C28D] font-medium mb-3">
            02 · Almost Five Years, And Still My Favorite Person
          </p>
          {isEditMode ? (
            <div className="space-y-3">
              <input
                type="text"
                aria-label="Timeline headline"
                value={headline}
                onChange={(e) => onUpdateIntro('headline', e.target.value)}
                className="w-full text-center font-serif text-3xl sm:text-5xl text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg px-4 py-2"
              />
              <textarea
                aria-label="Timeline subtitle"
                rows={2}
                value={subtitle}
                onChange={(e) => onUpdateIntro('subtitle', e.target.value)}
                className="w-full text-center text-base text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg px-4 py-2"
              />
            </div>
          ) : (
            <>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#F6DFC0] tracking-tight mb-5">
                {headline}
              </h2>
              <p className="text-base sm:text-lg leading-relaxed text-[#FAF0EA]/90">
                {subtitle}
              </p>
            </>
          )}
        </div>

        {/* Editorial Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute left-3 md:left-1/2 top-2 bottom-2 w-[1px] bg-[#E7C28D]/45 md:-translate-x-1/2"
          />

          <div className="space-y-12 sm:space-y-16">
            {milestones.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={item.id}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="absolute left-3 md:left-1/2 top-6 w-2.5 h-2.5 rounded-full bg-[#E7C28D] ring-4 ring-[#7D2433] -translate-x-1/2 z-10"
                  />

                  <div
                    className={`w-full pl-10 md:pl-0 md:w-[calc(50%-2.25rem)] ${
                      isLeft ? 'md:pr-2' : 'md:pl-2'
                    }`}
                  >
                    <article
                      className={`romantic-card bg-[#5B1824]/78 border border-[#E7C28D]/35 rounded-xl p-6 sm:p-8 shadow-[0_14px_34px_-16px_rgba(32,6,11,0.5)] hover:-translate-y-1.5 hover:scale-[1.015] hover:border-[#E7C28D]/80 hover:shadow-[0_22px_44px_-16px_rgba(32,6,11,0.68)] ${
                        isLeft ? 'hover:-rotate-[0.75deg]' : 'hover:rotate-[0.75deg]'
                      }`}
                    >
                      {isEditMode ? (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <input
                              type="text"
                              aria-label="Chapter label"
                              value={item.chapterLabel}
                              onChange={(e) =>
                                onUpdateMilestone(item.id, { chapterLabel: e.target.value })
                              }
                              className="text-xs tracking-widest uppercase text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D]/60 rounded px-2.5 py-1 w-32"
                            />
                            <input
                              type="text"
                              aria-label="Timeframe or date"
                              value={item.timeframe}
                              onChange={(e) =>
                                onUpdateMilestone(item.id, { timeframe: e.target.value })
                              }
                              placeholder="Date or season"
                              className="text-xs text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D]/60 rounded px-2.5 py-1 flex-1"
                            />
                            <button
                              type="button"
                              aria-label={`Delete ${item.title}`}
                              onClick={() => onRemoveMilestone(item.id)}
                              className="p-1.5 text-[#F6DFC0]/80 hover:text-[#F6DFC0] rounded hover:bg-white/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <input
                            type="text"
                            aria-label="Milestone title"
                            value={item.title}
                            onChange={(e) => onUpdateMilestone(item.id, { title: e.target.value })}
                            className="w-full font-serif text-2xl text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D]/60 rounded px-3 py-1.5"
                          />
                          <textarea
                            aria-label="Milestone memory"
                            rows={3}
                            value={item.description}
                            onChange={(e) =>
                              onUpdateMilestone(item.id, { description: e.target.value })
                            }
                            className="w-full text-sm leading-relaxed text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D]/60 rounded px-3 py-2"
                          />
                        </div>
                      ) : (
                        <>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#E7C28D] mb-2.5">
                            <span className="tracking-wider uppercase font-medium">
                              {item.chapterLabel}
                            </span>
                            <span aria-hidden="true" className="text-[#E7C28D]/60">
                              ·
                            </span>
                            <span className="text-[#F4DDD3]">{item.timeframe}</span>
                          </div>
                          <h3 className="font-serif text-2xl sm:text-[1.7rem] font-medium text-[#F6DFC0] mb-3">
                            {item.title}
                          </h3>
                          <p className="text-[15px] leading-[1.7] text-[#FAF0EA]/90">
                            {item.description}
                          </p>
                        </>
                      )}
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {isEditMode && (
          <div className="mt-12 text-center">
            <button
              type="button"
              onClick={onAddMilestone}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E7C28D] text-sm font-medium text-[#F6DFC0] hover:bg-[#E7C28D] hover:text-[#4A141D] transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Add Milestone</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
