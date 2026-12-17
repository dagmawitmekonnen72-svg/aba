import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, Trash2, Upload, X } from 'lucide-react';
import { DreamMoment } from '../types/gift';
import { useFlowerBurst } from './FlowerBurstOverlay';

interface UnwrittenChaptersSectionProps {
  headline: string;
  subtitle: string;
  dreamMoments: DreamMoment[];
  mediaMap: Record<string, string>;
  isEditMode: boolean;
  onUpdateIntro: (field: 'headline' | 'subtitle', value: string) => void;
  onUploadDreamPhoto: (id: string, file: File) => void;
  onAddDreamPhotos: (files: FileList) => void;
  onRemoveDreamMoment: (id: string) => void;
}

const getDreamTilt = (idx: number) => {
  const tilts = [
    'sm:-rotate-[2deg] hover:sm:rotate-[1deg]',
    'sm:rotate-[1.7deg] hover:sm:-rotate-[1deg]',
    'sm:-rotate-[1.3deg] hover:sm:rotate-[1.2deg]',
    'sm:rotate-[1.9deg] hover:sm:-rotate-[0.9deg]',
  ];
  return tilts[idx % tilts.length];
};

export const UnwrittenChaptersSection: React.FC<UnwrittenChaptersSectionProps> = ({
  headline,
  subtitle,
  dreamMoments,
  mediaMap,
  isEditMode,
  onUpdateIntro,
  onUploadDreamPhoto,
  onAddDreamPhotos,
  onRemoveDreamMoment,
}) => {
  const { spreadFlowers } = useFlowerBurst();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const addInputRef = useRef<HTMLInputElement | null>(null);

  const getImageSrc = (item: DreamMoment): string | undefined => {
    if (item.mediaId && mediaMap[item.mediaId]) return mediaMap[item.mediaId];
    return item.imageUrl;
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % dreamMoments.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + dreamMoments.length) % dreamMoments.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, dreamMoments.length]);

  const activeLightboxItem =
    lightboxIndex !== null && dreamMoments[lightboxIndex]
      ? dreamMoments[lightboxIndex]
      : null;

  return (
    <section
      id="chapters"
      className="py-24 sm:py-32 px-6 sm:px-10 bg-gradient-to-b from-[#7B2332]/84 via-[#8B2B3B]/80 to-[#7B2332]/84 backdrop-blur-[2px]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16">
          <p className="text-xs tracking-[0.2em] uppercase text-[#E7C28D] font-medium mb-3">
            08 · Our Unwritten Chapters
          </p>
          {isEditMode ? (
            <div className="space-y-3">
              <input
                type="text"
                aria-label="Unwritten chapters headline"
                value={headline}
                onChange={(e) => onUpdateIntro('headline', e.target.value)}
                className="w-full text-center font-serif text-3xl sm:text-5xl text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg px-4 py-2"
              />
              <input
                type="text"
                aria-label="Unwritten chapters subtitle"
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

        {/* Framed Dreaming-Moment Photographs (image-only keepsake frames) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 items-center">
          {dreamMoments.map((moment, idx) => {
            const src = getImageSrc(moment);
            return (
              <div
                key={moment.id}
                className={`group/card relative polaroid-card bg-gradient-to-b from-[#FFFDF7] to-[#FAF0E2] p-3.5 pb-4 rounded-[8px] border border-[#D4A36A]/60 shadow-[0_18px_38px_-16px_rgba(32,6,11,0.52)] hover:-translate-y-2.5 hover:scale-[1.03] hover:z-20 hover:border-[#E7C28D] hover:shadow-[0_28px_56px_-14px_rgba(32,6,11,0.72),0_0_26px_-6px_rgba(231,194,141,0.45)] ${getDreamTilt(
                  idx
                )}`}
              >
                {/* Translucent champagne keepsake tape */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 bg-[#E7C28D]/45 backdrop-blur-[1px] border border-[#F6DFC0]/45 rounded-[2px] shadow-xs -rotate-1 transition-transform duration-300 group-hover/card:rotate-1"
                />

                {/* Delicate gold photo-corner brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-[#D4A36A]/75 group-hover/card:border-[#8D2436] transition-colors rounded-tl-[2px]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-[#D4A36A]/75 group-hover/card:border-[#8D2436] transition-colors rounded-tr-[2px]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-[#D4A36A]/75 group-hover/card:border-[#8D2436] transition-colors rounded-bl-[2px]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-[#D4A36A]/75 group-hover/card:border-[#8D2436] transition-colors rounded-br-[2px]"
                />

                <div className="relative overflow-hidden bg-[#F1E9DC] rounded-[3px]">
                  <button
                    type="button"
                    onClick={(e) => {
                      spreadFlowers(e);
                      setLightboxIndex(idx);
                    }}
                    aria-label={`View dreaming moment: ${moment.alt}`}
                    className="block w-full focus-visible:outline-2 focus-visible:outline-[#641E32]"
                  >
                    {src && (
                      <img
                        src={src}
                        alt={moment.alt}
                        loading="lazy"
                        className="w-full h-auto block object-contain transition-transform duration-500 group-hover/card:scale-[1.02]"
                      />
                    )}
                  </button>

                  {isEditMode && (
                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                      <label className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#292323]/80 text-[#F8F3EB] text-xs font-medium cursor-pointer hover:bg-[#641E32] transition-colors">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Replace</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) onUploadDreamPhoto(moment.id, file);
                            e.target.value = '';
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        aria-label={`Remove ${moment.alt}`}
                        onClick={() => onRemoveDreamMoment(moment.id)}
                        className="p-1.5 rounded-md bg-[#292323]/80 text-[#F8F3EB] hover:bg-[#641E32] transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {isEditMode && (
          <div className="mt-10 text-center">
            <input
              ref={addInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  onAddDreamPhotos(e.target.files);
                }
                e.target.value = '';
              }}
            />
            <button
              type="button"
              onClick={() => addInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#E7C28D] text-sm font-medium text-[#F6DFC0] hover:bg-[#E7C28D] hover:text-[#4A141D] transition-colors"
            >
              <ImagePlus className="w-4 h-4" />
              <span>Add Dreaming Photo</span>
            </button>
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Dreaming moment viewer"
          className="fixed inset-0 z-50 bg-[#230912]/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close dreaming moment viewer"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-[#F8F3EB]/10 text-[#F8F3EB] hover:bg-[#F8F3EB]/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {dreamMoments.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous dreaming photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + dreamMoments.length) % dreamMoments.length
                  );
                }}
                className="absolute left-3 sm:left-6 p-2.5 rounded-full bg-[#F8F3EB]/10 text-[#F8F3EB] hover:bg-[#F8F3EB]/20 transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                type="button"
                aria-label="Next dreaming photo"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((lightboxIndex + 1) % dreamMoments.length);
                }}
                className="absolute right-3 sm:right-6 p-2.5 rounded-full bg-[#F8F3EB]/10 text-[#F8F3EB] hover:bg-[#F8F3EB]/20 transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}

          <div
            className="max-w-3xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {getImageSrc(activeLightboxItem) && (
              <div className="bg-gradient-to-b from-[#FFFDF7] to-[#FAF0E2] p-3 sm:p-4 rounded-[8px] border border-[#E7C28D]/70 shadow-2xl">
                <img
                  src={getImageSrc(activeLightboxItem)}
                  alt={activeLightboxItem.alt}
                  className="max-h-[80vh] w-auto object-contain rounded-[3px]"
                />
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
