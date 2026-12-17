import React from 'react';

interface DistanceSectionProps {
  headline: string;
  paragraphs: string[];
  isEditMode: boolean;
  onUpdate: (patch: { headline?: string; paragraphs?: string[] }) => void;
}

export const DistanceSection: React.FC<DistanceSectionProps> = ({
  headline,
  paragraphs,
  isEditMode,
  onUpdate,
}) => {
  return (
    <section
      id="distance"
      className="py-24 sm:py-32 px-6 sm:px-10 bg-gradient-to-b from-[#8A2939]/82 via-[#983141]/78 to-[#822434]/82 backdrop-blur-[2px] border-y border-[#E7C28D]/25"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
        {/* Left column: Narrative */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs tracking-[0.2em] uppercase text-[#E7C28D] font-medium mb-3">
            05 · Loving You From A Distance
          </p>
          {isEditMode ? (
            <div className="space-y-4">
              <input
                type="text"
                aria-label="Distance headline"
                value={headline}
                onChange={(e) => onUpdate({ headline: e.target.value })}
                className="w-full font-serif text-3xl sm:text-4xl text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg px-4 py-2"
              />
              <textarea
                rows={11}
                aria-label="Distance paragraphs"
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
            </div>
          ) : (
            <>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#F6DFC0] tracking-tight mb-8">
                {headline}
              </h2>
              <div className="space-y-5 max-w-prose">
                {paragraphs.map((para, index) => (
                  <p
                    key={index}
                    className={`text-base sm:text-[1.0625rem] leading-[1.8] ${
                      index === paragraphs.length - 1
                        ? 'font-serif italic text-xl sm:text-2xl text-[#F6DFC0] pt-2'
                        : 'text-[#FAF0EA]/95'
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Right column: Bespoke Editorial Horizon SVG */}
        <div className="lg:col-span-5 flex">
          <div className="w-full h-full min-h-[360px] rounded-2xl bg-[#541621]/85 border border-[#E7C28D]/35 text-[#FAF0EA] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-[0_18px_45px_-20px_rgba(32,6,11,0.6)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 75% 20%, rgba(231, 194, 141, 0.22) 0%, rgba(84, 22, 33, 0) 60%)',
              }}
            />

            <div className="relative z-10">
              <p className="text-xs tracking-[0.22em] uppercase text-[#E7C28D] mb-2">
                Same Sky · Same Promise
              </p>
              <p className="font-serif italic text-2xl sm:text-3xl text-[#F6DFC0]">
                Worth every month in between.
              </p>
            </div>

            <div className="relative z-10 my-8" aria-hidden="true">
              <svg
                viewBox="0 0 360 180"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto"
              >
                <circle
                  cx="180"
                  cy="165"
                  r="135"
                  stroke="#E7C28D"
                  strokeOpacity="0.2"
                  strokeWidth="1"
                />
                <circle
                  cx="180"
                  cy="165"
                  r="95"
                  stroke="#F4DDD3"
                  strokeOpacity="0.18"
                  strokeWidth="1"
                />
                <path
                  d="M 52 128 Q 180 26 308 128"
                  stroke="#E7C28D"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <line
                  x1="20"
                  y1="145"
                  x2="340"
                  y2="145"
                  stroke="#F4DDD3"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                />
                <circle cx="52" cy="128" r="10" fill="#E7C28D" fillOpacity="0.22" />
                <circle cx="52" cy="128" r="4" fill="#FBF4E7" />
                <circle cx="308" cy="128" r="10" fill="#E7C28D" fillOpacity="0.22" />
                <circle cx="308" cy="128" r="4" fill="#FBF4E7" />
                <circle cx="180" cy="77" r="3" fill="#E7C28D" />
              </svg>
              <div className="flex items-center justify-between text-xs text-[#F4DDD3]/90 px-2 -mt-2">
                <span>Where I am</span>
                <span>Where you are</span>
              </div>
            </div>

            <div className="relative z-10 pt-5 border-t border-[#E7C28D]/25 text-sm leading-relaxed text-[#F4DDD3]">
              Two schedules, two places for now—one future we are quietly growing toward.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
