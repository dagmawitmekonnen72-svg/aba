import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/defaultGiftContent';
import { GalleryCategory, GalleryPhoto } from '../types/gift';

interface PhotoGalleryProps {
  headline: string;
  subtitle: string;
  photos: GalleryPhoto[];
  mediaMap: Record<string, string>;
  isEditMode: boolean;
  onUpdateIntro: (field: 'headline' | 'subtitle', value: string) => void;
  onUploadPhotoToSlot: (photoId: string, file: File) => void;
  onAddNewPhotos: (files: FileList, category: GalleryCategory) => void;
  onUpdatePhotoMeta: (photoId: string, patch: Partial<GalleryPhoto>) => void;
  onRemovePhoto: (photoId: string) => void;
  onAddEmptySlot: (category: GalleryCategory) => void;
}

export const PhotoGallery: React.FC<PhotoGalleryProps> = ({
  headline,
  subtitle,
  photos,
  mediaMap,
  isEditMode,
  onUpdateIntro,
  onUploadPhotoToSlot,
  onAddNewPhotos,
  onUpdatePhotoMeta,
  onRemovePhoto,
  onAddEmptySlot,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | 'All'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const batchInputRef = useRef<HTMLInputElement | null>(null);

  const filteredPhotos =
    selectedCategory === 'All'
      ? photos
      : photos.filter((p) => p.category === selectedCategory);

  const getPhotoSrc = (photo: GalleryPhoto): string | undefined => {
    if (photo.mediaId && mediaMap[photo.mediaId]) return mediaMap[photo.mediaId];
    if (photo.externalUrl) return photo.externalUrl;
    return undefined;
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, filteredPhotos.length]);

  const activeLightboxPhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const placeholderAspectClass = (hint: GalleryPhoto['aspectHint']) => {
    if (hint === 'portrait') return 'aspect-[3/4]';
    if (hint === 'landscape') return 'aspect-[4/3]';
    return 'aspect-square';
  };

  const getRomanticFrameTheme = (idx: number) => {
    const themes = [
      {
        bg: 'linear-gradient(155deg, #D94862 0%, #B82E49 55%, #8C1D34 100%)',
        dark: true,
      },
      {
        bg: 'linear-gradient(155deg, #F6D2CB 0%, #E7A7A1 52%, #CF7B7B 100%)',
        dark: false,
      },
      {
        bg: 'linear-gradient(155deg, #B92C48 0%, #921E36 55%, #6A1426 100%)',
        dark: true,
      },
      {
        bg: 'linear-gradient(155deg, #F8E1D3 0%, #EBBCA8 50%, #D99283 100%)',
        dark: false,
      },
      {
        bg: 'linear-gradient(155deg, #E25A71 0%, #C43652 55%, #99223B 100%)',
        dark: true,
      },
      {
        bg: 'linear-gradient(155deg, #8A1E34 0%, #A92D45 45%, #C94A60 100%)',
        dark: true,
      },
    ];
    return themes[idx % themes.length];
  };

  const getPolaroidTilt = (idx: number) => {
    const tilts = [
      'sm:-rotate-[2deg] hover:sm:rotate-[1deg]',
      'sm:rotate-[1.8deg] hover:sm:-rotate-[1deg]',
      'sm:-rotate-[1.2deg] hover:sm:rotate-[1.2deg]',
      'sm:rotate-[1.5deg] hover:sm:-rotate-[0.8deg]',
      'sm:-rotate-[1.7deg] hover:sm:rotate-[0.9deg]',
      'sm:rotate-[1.3deg] hover:sm:-rotate-[1.1deg]',
    ];
    return tilts[idx % tilts.length];
  };

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 px-6 sm:px-10 bg-gradient-to-b from-[#983141]/84 via-[#A83B4A]/78 to-[#8C2938]/84 backdrop-blur-[2px] border-y border-[#E7C28D]/25"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs tracking-[0.2em] uppercase text-[#E7C28D] font-medium mb-3">
            03 · Our Little Universe
          </p>
          {isEditMode ? (
            <div className="space-y-3">
              <input
                type="text"
                aria-label="Gallery headline"
                value={headline}
                onChange={(e) => onUpdateIntro('headline', e.target.value)}
                className="w-full text-center font-serif text-3xl sm:text-5xl text-[#32161B] bg-[#FDF6EE] border border-[#E7C28D] rounded-lg px-4 py-2"
              />
              <textarea
                aria-label="Gallery subtitle"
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
              <p className="text-base sm:text-lg leading-relaxed text-[#FAF0EA]/92">
                {subtitle}
              </p>
            </>
          )}
        </div>

        {/* Category Filter Tabs + Batch Upload Control */}
        <div className="flex flex-col items-center gap-5 mb-12">
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="flex flex-wrap justify-center gap-1.5 p-1.5 bg-[#5B1824]/65 rounded-xl border border-[#E7C28D]/30"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                selectedCategory === 'All'
                  ? 'bg-[#E7C28D] text-[#4A141D] shadow-sm'
                  : 'text-[#F5E4DC] hover:text-[#F6DFC0]'
              }`}
            >
              All Moments
            </button>
            {GALLERY_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  selectedCategory === category
                    ? 'bg-[#E7C28D] text-[#4A141D] shadow-sm'
                    : 'text-[#F5E4DC] hover:text-[#F6DFC0]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Direct Photo Upload Bar */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <input
              ref={batchInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files && e.target.files.length > 0) {
                  const targetCat =
                    selectedCategory === 'All' ? 'Just Us' : selectedCategory;
                  onAddNewPhotos(e.target.files, targetCat);
                  e.target.value = '';
                }
              }}
            />
            <button
              type="button"
              onClick={() => batchInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-5 py-2 text-xs sm:text-sm font-medium rounded-full bg-[#5B1824]/70 border border-[#E7C28D] text-[#F6DFC0] hover:bg-[#E7C28D] hover:text-[#4A141D] transition-colors whitespace-nowrap"
            >
              <ImagePlus className="w-4 h-4" />
              <span>
                Upload Our Photos
                {selectedCategory !== 'All' ? ` to ${selectedCategory}` : ''}
              </span>
            </button>
            {isEditMode && (
              <button
                type="button"
                onClick={() =>
                  onAddEmptySlot(selectedCategory === 'All' ? 'Just Us' : selectedCategory)
                }
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-full border border-[#E7C28D]/65 text-[#FAF0EA] hover:bg-[#E7C28D] hover:text-[#4A141D] transition-colors whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>Add Frame Slot</span>
              </button>
            )}
          </div>
        </div>

        {/* Masonry Polaroid Layout */}
        {filteredPhotos.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-14 px-6 bg-[#FFFDF9] border border-[#C5A46D]/30 rounded-xl">
            <Camera className="w-7 h-7 text-[#C5A46D] mx-auto mb-3" />
            <p className="font-serif text-2xl text-[#292323] mb-2">
              No photographs in {selectedCategory} yet
            </p>
            <p className="text-sm text-[#574D4D] mb-5">
              Upload real photographs from your device to fill this chapter.
            </p>
            <button
              type="button"
              onClick={() => batchInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#641E32] text-[#F8F3EB] text-sm font-medium hover:bg-[#431120]"
            >
              <Upload className="w-4 h-4" />
              <span>Choose Photos</span>
            </button>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-7 space-y-7">
            {filteredPhotos.map((photo, index) => {
              const src = getPhotoSrc(photo);
              return (
                <figure
                  key={photo.id}
                  className={`group/card relative break-inside-avoid polaroid-card bg-gradient-to-b from-[#FFFDF7] to-[#FAF0E2] p-4 pb-6 rounded-[8px] border border-[#D4A36A]/55 shadow-[0_18px_38px_-16px_rgba(32,6,11,0.48)] hover:-translate-y-2.5 hover:scale-[1.03] hover:z-20 hover:border-[#E7C28D] hover:shadow-[0_28px_56px_-14px_rgba(32,6,11,0.68),0_0_26px_-6px_rgba(231,194,141,0.45)] ${getPolaroidTilt(
                    index
                  )}`}
                >
                  {/* Translucent champagne keepsake tape at top center */}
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
                  {/* Image or Clearly Labeled Archival Placeholder */}
                  {src ? (
                    <div className="relative group overflow-hidden bg-[#F1E9DC]">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(index)}
                        className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#641E32]"
                        aria-label={`Open full view: ${photo.caption || photo.category}`}
                      >
                        <img
                          src={src}
                          alt={photo.caption || `${photo.category} memory`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-auto block object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                      </button>

                      {isEditMode && (
                        <label className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#292323]/80 text-[#F8F3EB] text-xs font-medium cursor-pointer hover:bg-[#641E32] transition-colors">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Replace</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) onUploadPhotoToSlot(photo.id, file);
                              e.target.value = '';
                            }}
                          />
                        </label>
                      )}
                    </div>
                  ) : (
                    (() => {
                      const theme = getRomanticFrameTheme(index);
                      return (
                        <label
                          style={{ background: theme.bg }}
                          className={`group relative flex flex-col items-center justify-center text-center p-6 overflow-hidden cursor-pointer transition-all duration-300 ${placeholderAspectClass(
                            photo.aspectHint
                          )}`}
                        >
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) onUploadPhotoToSlot(photo.id, file);
                              e.target.value = '';
                            }}
                          />
                          {/* Subtle candlelit glow & hairline inner frame */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-3 border transition-opacity duration-300 group-hover:opacity-90 opacity-65"
                            style={{
                              borderColor: theme.dark
                                ? 'rgba(197, 164, 109, 0.45)'
                                : 'rgba(100, 30, 50, 0.22)',
                            }}
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full blur-2xl opacity-45"
                            style={{
                              background: theme.dark
                                ? 'rgba(200, 143, 148, 0.35)'
                                : 'rgba(248, 243, 235, 0.65)',
                            }}
                          />

                          <div
                            className={`relative z-10 w-12 h-12 rounded-full border flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform duration-200 ${
                              theme.dark
                                ? 'border-[#C5A46D]/60 bg-[#F8F3EB]/10 text-[#F8F3EB]'
                                : 'border-[#641E32]/30 bg-[#FFFDF9]/75 text-[#641E32]'
                            }`}
                          >
                            <Camera className="w-5 h-5" />
                          </div>

                          <p
                            className={`relative z-10 font-serif text-xl font-medium mb-1.5 ${
                              theme.dark ? 'text-[#F8F3EB]' : 'text-[#292323]'
                            }`}
                          >
                            {photo.placeholderLabel}
                          </p>
                          <p
                            className={`relative z-10 text-xs max-w-[24ch] leading-relaxed mb-4 ${
                              theme.dark ? 'text-[#EAD6D2]' : 'text-[#4A3236]'
                            }`}
                          >
                            {photo.placeholderPrompt}
                          </p>
                          <span
                            className={`relative z-10 text-xs font-medium underline underline-offset-4 ${
                              theme.dark ? 'text-[#C5A46D]' : 'text-[#641E32]'
                            }`}
                          >
                            Click to upload real photo
                          </span>
                        </label>
                      );
                    })()
                  )}

                  {/* Polaroid Caption & Metadata */}
                  <figcaption className="mt-4 px-1">
                    {isEditMode ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <select
                            aria-label="Photo category"
                            value={photo.category}
                            onChange={(e) =>
                              onUpdatePhotoMeta(photo.id, {
                                category: e.target.value as GalleryCategory,
                              })
                            }
                            className="text-xs text-[#641E32] bg-[#F8F3EB] border border-[#C5A46D]/40 rounded px-2 py-1"
                          >
                            {GALLERY_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            aria-label="Remove photo frame"
                            onClick={() => onRemovePhoto(photo.id)}
                            className="p-1 text-[#641E32]/70 hover:text-[#641E32]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <input
                          type="text"
                          aria-label="Photo caption"
                          value={photo.caption}
                          onChange={(e) =>
                            onUpdatePhotoMeta(photo.id, { caption: e.target.value })
                          }
                          placeholder="Write a caption for this memory..."
                          className="w-full font-handwritten text-xl text-[#292323] bg-[#F8F3EB] border border-[#C5A46D]/40 rounded px-2.5 py-1"
                        />
                        <input
                          type="text"
                          aria-label="Date or place note"
                          value={photo.dateNote}
                          onChange={(e) =>
                            onUpdatePhotoMeta(photo.id, { dateNote: e.target.value })
                          }
                          placeholder="Date or place (optional)"
                          className="w-full text-xs text-[#574D4D] bg-[#F8F3EB] border border-[#C5A46D]/40 rounded px-2.5 py-1"
                        />
                      </div>
                    ) : (
                      <>
                        <p className="font-handwritten text-[1.45rem] leading-snug text-[#292323] mb-1.5">
                          {photo.caption}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-[#574D4D]/80">
                          <span>{photo.category}</span>
                          {photo.dateNote && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{photo.dateNote}</span>
                            </>
                          )}
                        </div>
                      </>
                    )}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {activeLightboxPhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          className="fixed inset-0 z-50 bg-[#1B060D]/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <button
            type="button"
            aria-label="Close photograph viewer"
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-[#F8F3EB]/10 text-[#F8F3EB] hover:bg-[#F8F3EB]/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="relative max-w-4xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex items-center justify-center w-full">
              {filteredPhotos.length > 1 && (
                <button
                  type="button"
                  aria-label="Previous photograph"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + filteredPhotos.length) %
                        filteredPhotos.length
                    )
                  }
                  className="hidden sm:flex mr-4 p-2.5 rounded-full bg-[#F8F3EB]/10 text-[#F8F3EB] hover:bg-[#F8F3EB]/20 transition-colors shrink-0"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              )}

              <div className="bg-gradient-to-b from-[#FFFDF7] to-[#FAF0E2] border border-[#E7C28D]/70 p-3 sm:p-4 rounded-[8px] shadow-2xl max-h-[75vh] flex items-center justify-center">
                <img
                  src={getPhotoSrc(activeLightboxPhoto)}
                  alt={activeLightboxPhoto.caption || activeLightboxPhoto.category}
                  referrerPolicy="no-referrer"
                  className="max-h-[68vh] w-auto max-w-full object-contain rounded-[3px]"
                />
              </div>

              {filteredPhotos.length > 1 && (
                <button
                  type="button"
                  aria-label="Next photograph"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                  }
                  className="hidden sm:flex ml-4 p-2.5 rounded-full bg-[#F8F3EB]/10 text-[#F8F3EB] hover:bg-[#F8F3EB]/20 transition-colors shrink-0"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="mt-5 text-center max-w-xl">
              <p className="font-handwritten text-2xl sm:text-3xl text-[#F6DFC0] mb-1">
                {activeLightboxPhoto.caption}
              </p>
              <p className="text-xs text-[#F4DDD3]/80">
                {activeLightboxPhoto.category}
                {activeLightboxPhoto.dateNote ? ` · ${activeLightboxPhoto.dateNote}` : ''}
              </p>
              {filteredPhotos.length > 1 && (
                <div className="flex sm:hidden items-center justify-center gap-4 mt-4">
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredPhotos.length) %
                          filteredPhotos.length
                      )
                    }
                    className="p-2 rounded-full bg-[#F8F3EB]/10 text-[#F8F3EB] hover:bg-[#F8F3EB]/20"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredPhotos.length)
                    }
                    className="p-2 rounded-full bg-[#F8F3EB]/10 text-[#F8F3EB] hover:bg-[#F8F3EB]/20"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
