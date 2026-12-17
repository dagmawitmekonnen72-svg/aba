import { useEffect, useRef, useState } from 'react';
import { CustomizeDrawer } from './components/CustomizeDrawer';
import { DistanceSection } from './components/DistanceSection';
import { EffortSection } from './components/EffortSection';
import { FinalMessageSection } from './components/FinalMessageSection';
import { FlowerProvider } from './components/FlowerBurstOverlay';
import { HeroSurprise } from './components/HeroSurprise';
import { LetterSection } from './components/LetterSection';
import { LittleSurprisesSection } from './components/LittleSurprisesSection';
import { MusicPlayer } from './components/MusicPlayer';
import { Navbar } from './components/Navbar';
import { PhotoGallery } from './components/PhotoGallery';
import { ThingsILoveSection } from './components/ThingsILoveSection';
import { TimelineSection } from './components/TimelineSection';
import { UnwrittenChaptersSection } from './components/UnwrittenChaptersSection';
import { DEFAULT_GIFT_CONTENT } from './data/defaultGiftContent';
import { GalleryCategory, GiftContent } from './types/gift';
import {
  clearAllMedia,
  deleteMediaDataUrl,
  getAllMediaMap,
  hasSavedLocalContent,
  loadGiftContent,
  mergeGiftContent,
  readFileAsDataUrl,
  resetGiftContent,
  saveGiftContent,
  saveMediaDataUrl,
} from './utils/storage';

export default function App() {
  const [content, setContent] = useState<GiftContent>(() => loadGiftContent());
  const [mediaMap, setMediaMap] = useState<Record<string, string>>({});
  const [hasEntered, setHasEntered] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const isFirstMountRef = useRef(true);
  const skipNextSaveRef = useRef(false);

  // Load persisted photos & custom music from IndexedDB, and hydrate deployed /gift-bundle.json if present
  useEffect(() => {
    let active = true;
    getAllMediaMap().then((map) => {
      if (active) setMediaMap((prev) => ({ ...prev, ...map }));
    });

    fetch('/gift-bundle.json', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return null;
        const text = await res.text();
        if (!text.trim().startsWith('{')) return null;
        return JSON.parse(text) as {
          exportedAt?: string;
          content?: Partial<GiftContent>;
          media?: Record<string, string>;
        };
      })
      .then((bundle) => {
        if (!active || !bundle) return;
        const bundleStamp = bundle.exportedAt || 'static-bundle';
        let lastAppliedStamp: string | null = null;
        try {
          lastAppliedStamp = localStorage.getItem('still_you_bundle_stamp_v1');
        } catch {
          lastAppliedStamp = null;
        }

        // Apply bundle when no local edits exist OR when a newer bundle was placed in public/
        if (!hasSavedLocalContent() || lastAppliedStamp !== bundleStamp) {
          if (bundle.media) {
            setMediaMap((prev) => ({ ...bundle.media!, ...prev }));
          }
          if (bundle.content) {
            skipNextSaveRef.current = true;
            resetGiftContent();
            setContent(mergeGiftContent(bundle.content));
          }
          try {
            localStorage.setItem('still_you_bundle_stamp_v1', bundleStamp);
          } catch {
            // Ignore storage errors
          }
        }
      })
      .catch(() => {
        // No deployed gift-bundle.json present; keep local or defaults
      });

    return () => {
      active = false;
    };
  }, []);

  // Persist user text/structure edits
  useEffect(() => {
    if (isFirstMountRef.current) {
      isFirstMountRef.current = false;
      return;
    }
    if (skipNextSaveRef.current) {
      skipNextSaveRef.current = false;
      return;
    }
    saveGiftContent(content);
  }, [content]);

  // Track smooth reading depth progress
  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(window.scrollY / docHeight);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasEntered]);

  const handleEnterJourney = () => {
    setHasEntered(true);
    window.requestAnimationFrame(() => {
      const el = document.getElementById('timeline');
      el?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  // Photo handlers
  const handleUploadPhotoToSlot = async (photoId: string, file: File) => {
    const dataUrl = await readFileAsDataUrl(file);
    const mediaId = `photo-${photoId}-${Date.now()}`;
    await saveMediaDataUrl(mediaId, dataUrl);
    setMediaMap((prev) => ({ ...prev, [mediaId]: dataUrl }));
    setContent((prev) => ({
      ...prev,
      photos: prev.photos.map((p) =>
        p.id === photoId ? { ...p, mediaId, externalUrl: undefined } : p
      ),
    }));
  };

  const handleAddNewPhotos = async (files: FileList, category: GalleryCategory) => {
    const newItems: GiftContent['photos'] = [];
    const newMediaEntries: Record<string, string> = {};

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) continue;
      const dataUrl = await readFileAsDataUrl(file);
      const id = `p-${Date.now()}-${i}`;
      const mediaId = `photo-${id}`;
      await saveMediaDataUrl(mediaId, dataUrl);
      newMediaEntries[mediaId] = dataUrl;
      newItems.push({
        id,
        category,
        caption: 'Add a caption for this moment.',
        dateNote: '',
        placeholderLabel: 'Uploaded Photograph',
        placeholderPrompt: '',
        aspectHint: 'square',
        mediaId,
      });
    }

    if (newItems.length > 0) {
      setMediaMap((prev) => ({ ...prev, ...newMediaEntries }));
      setContent((prev) => ({
        ...prev,
        photos: [...newItems, ...prev.photos],
      }));
    }
  };

  const handleRemovePhoto = async (photoId: string) => {
    const target = content.photos.find((p) => p.id === photoId);
    if (target?.mediaId) {
      await deleteMediaDataUrl(target.mediaId);
    }
    setContent((prev) => ({
      ...prev,
      photos: prev.photos.filter((p) => p.id !== photoId),
    }));
  };

  // Dreaming-moment photo handlers
  const handleUploadDreamPhoto = async (id: string, file: File) => {
    const dataUrl = await readFileAsDataUrl(file);
    const mediaId = `dream-${id}-${Date.now()}`;
    await saveMediaDataUrl(mediaId, dataUrl);
    setMediaMap((prev) => ({ ...prev, [mediaId]: dataUrl }));
    setContent((prev) => ({
      ...prev,
      dreamMoments: prev.dreamMoments.map((d) =>
        d.id === id ? { ...d, mediaId, imageUrl: undefined } : d
      ),
    }));
  };

  const handleAddDreamPhotos = async (files: FileList) => {
    const newItems: GiftContent['dreamMoments'] = [];
    const newMediaEntries: Record<string, string> = {};

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      if (!file.type.startsWith('image/')) continue;
      const dataUrl = await readFileAsDataUrl(file);
      const id = `dm-${Date.now()}-${i}`;
      const mediaId = `dream-${id}`;
      await saveMediaDataUrl(mediaId, dataUrl);
      newMediaEntries[mediaId] = dataUrl;
      newItems.push({
        id,
        mediaId,
        alt: 'Our dreaming moment',
      });
    }

    if (newItems.length > 0) {
      setMediaMap((prev) => ({ ...prev, ...newMediaEntries }));
      setContent((prev) => ({
        ...prev,
        dreamMoments: [...prev.dreamMoments, ...newItems],
      }));
    }
  };

  const handleRemoveDreamMoment = async (id: string) => {
    const target = content.dreamMoments.find((d) => d.id === id);
    if (target?.mediaId) {
      await deleteMediaDataUrl(target.mediaId);
    }
    setContent((prev) => ({
      ...prev,
      dreamMoments: prev.dreamMoments.filter((d) => d.id !== id),
    }));
  };

  const handleUploadMusicFile = async (file: File) => {
    const dataUrl = await readFileAsDataUrl(file);
    const mediaId = `music-${Date.now()}`;
    await saveMediaDataUrl(mediaId, dataUrl);
    setMediaMap((prev) => ({ ...prev, [mediaId]: dataUrl }));
    setContent((prev) => ({
      ...prev,
      music: {
        sourceType: 'uploaded',
        mediaId,
        trackTitle: file.name.replace(/\.[^/.]+$/, ''),
      },
    }));
  };

  const handleExportBundle = async () => {
    const allMedia = await getAllMediaMap();
    const bundle = {
      version: 1,
      exportedAt: new Date().toISOString(),
      content,
      media: allMedia,
    };
    const blob = new Blob([JSON.stringify(bundle)], {
      type: 'application/json;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gift-bundle.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  };

  const handleImportBundle = async (file: File) => {
    const text = (await file.text()).trim();
    if (!text) {
      throw new Error('This file is empty. Please export a fresh gift-bundle.json first.');
    }

    let parsed: {
      content?: Partial<GiftContent>;
      media?: Record<string, string>;
    };
    try {
      parsed = JSON.parse(text) as {
        content?: Partial<GiftContent>;
        media?: Record<string, string>;
      };
    } catch {
      throw new Error('This file is not a valid gift-bundle.json file.');
    }

    if (!parsed || typeof parsed !== 'object' || (!parsed.content && !parsed.media)) {
      throw new Error('No gift content or photos were found in this file.');
    }

    if (parsed.media) {
      await clearAllMedia();
      for (const [k, v] of Object.entries(parsed.media)) {
        await saveMediaDataUrl(k, v);
      }
      setMediaMap(parsed.media);
    }
    if (parsed.content) {
      setContent(mergeGiftContent(parsed.content));
    }
  };

  const handleResetAll = async () => {
    await clearAllMedia();
    resetGiftContent();
    setMediaMap({});
    setContent(DEFAULT_GIFT_CONTENT);
    setIsEditMode(false);
  };

  return (
    <FlowerProvider>
    <div className="relative min-h-screen text-[#FAF0EA]">
      {/* Whole-page fixed portrait background (unchanged photo) with warm crimson-rose candlelight glaze */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 overflow-hidden bg-[#5B1824] pointer-events-none"
      >
        <img
          src="/assets/aistudio/IMG_20261216_223645_906_adf58166.jpg"
          alt=""
          className="w-full h-full object-cover object-[center_24%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(154, 52, 65, 0.34) 0%, rgba(128, 34, 48, 0.42) 50%, rgba(84, 20, 32, 0.56) 100%)',
          }}
        />
      </div>

      <div className="relative z-10">
      <Navbar
        visible={hasEntered}
        progress={scrollProgress}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode((prev) => !prev)}
        onOpenStudio={() => setStudioOpen(true)}
      />

      {isEditMode && hasEntered && (
        <div className="bg-[#641E32] text-[#F8F3EB] text-xs py-2 px-4 text-center">
          Editing Mode is active — click any text, card, or photo slot to customize. Click{' '}
          <button
            type="button"
            onClick={() => setIsEditMode(false)}
            className="underline font-medium ml-1"
          >
            Done Editing
          </button>{' '}
          when ready to preview as a gift.
        </div>
      )}

      <main>
        {/* Section 01: The First Surprise */}
        <HeroSurprise
          headline={content.opening.headline}
          message={content.opening.message}
          ctaLabel={content.opening.ctaLabel}
          hasEntered={hasEntered}
          onEnter={handleEnterJourney}
          isEditMode={isEditMode}
          onUpdate={(field, value) =>
            setContent((prev) => ({
              ...prev,
              opening: { ...prev.opening, [field]: value },
            }))
          }
        />

        {hasEntered && (
          <div className="animate-gentle-fade">
            {/* Section 02: Almost Five Years, And Still My Favorite Person */}
            <TimelineSection
              headline={content.timelineIntro.headline}
              subtitle={content.timelineIntro.subtitle}
              milestones={content.milestones}
              isEditMode={isEditMode}
              onUpdateIntro={(field, value) =>
                setContent((prev) => ({
                  ...prev,
                  timelineIntro: { ...prev.timelineIntro, [field]: value },
                }))
              }
              onUpdateMilestone={(id, patch) =>
                setContent((prev) => ({
                  ...prev,
                  milestones: prev.milestones.map((m) =>
                    m.id === id ? { ...m, ...patch } : m
                  ),
                }))
              }
              onAddMilestone={() =>
                setContent((prev) => ({
                  ...prev,
                  milestones: [
                    ...prev.milestones,
                    {
                      id: `m-${Date.now()}`,
                      chapterLabel: `Chapter ${String(prev.milestones.length + 1).padStart(
                        2,
                        '0'
                      )}`,
                      title: 'New Milestone',
                      timeframe: 'Add date or season',
                      description: 'Write the memory you want to keep here.',
                    },
                  ],
                }))
              }
              onRemoveMilestone={(id) =>
                setContent((prev) => ({
                  ...prev,
                  milestones: prev.milestones.filter((m) => m.id !== id),
                }))
              }
            />

            {/* Section 03: Our Little Universe — The Photo Gallery */}
            <PhotoGallery
              headline={content.galleryIntro.headline}
              subtitle={content.galleryIntro.subtitle}
              photos={content.photos}
              mediaMap={mediaMap}
              isEditMode={isEditMode}
              onUpdateIntro={(field, value) =>
                setContent((prev) => ({
                  ...prev,
                  galleryIntro: { ...prev.galleryIntro, [field]: value },
                }))
              }
              onUploadPhotoToSlot={handleUploadPhotoToSlot}
              onAddNewPhotos={handleAddNewPhotos}
              onUpdatePhotoMeta={(photoId, patch) =>
                setContent((prev) => ({
                  ...prev,
                  photos: prev.photos.map((p) =>
                    p.id === photoId ? { ...p, ...patch } : p
                  ),
                }))
              }
              onRemovePhoto={handleRemovePhoto}
              onAddEmptySlot={(category) =>
                setContent((prev) => ({
                  ...prev,
                  photos: [
                    ...prev.photos,
                    {
                      id: `p-${Date.now()}`,
                      category,
                      caption: 'Tap Customize to write a caption.',
                      dateNote: 'Editable date or place',
                      placeholderLabel: `New Frame · ${category}`,
                      placeholderPrompt: 'Upload a photograph for this memory',
                      aspectHint: 'portrait',
                    },
                  ],
                }))
              }
            />

            {/* Section 04: I See Your Effort */}
            <EffortSection
              headline={content.effort.headline}
              paragraphs={content.effort.paragraphs}
              closingHighlight={content.effort.closingHighlight}
              isEditMode={isEditMode}
              onUpdate={(patch) =>
                setContent((prev) => ({
                  ...prev,
                  effort: { ...prev.effort, ...patch },
                }))
              }
            />

            {/* Section 05: Loving You From A Distance */}
            <DistanceSection
              headline={content.distance.headline}
              paragraphs={content.distance.paragraphs}
              isEditMode={isEditMode}
              onUpdate={(patch) =>
                setContent((prev) => ({
                  ...prev,
                  distance: { ...prev.distance, ...patch },
                }))
              }
            />

            {/* Section 06: Things I Love About You */}
            <ThingsILoveSection
              headline={content.thingsILoveIntro.headline}
              subtitle={content.thingsILoveIntro.subtitle}
              cards={content.loveCards}
              isEditMode={isEditMode}
              onUpdateIntro={(field, value) =>
                setContent((prev) => ({
                  ...prev,
                  thingsILoveIntro: { ...prev.thingsILoveIntro, [field]: value },
                }))
              }
              onUpdateCard={(id, patch) =>
                setContent((prev) => ({
                  ...prev,
                  loveCards: prev.loveCards.map((c) =>
                    c.id === id ? { ...c, ...patch } : c
                  ),
                }))
              }
              onAddCard={() =>
                setContent((prev) => ({
                  ...prev,
                  loveCards: [
                    ...prev.loveCards,
                    {
                      id: `lc-${Date.now()}`,
                      title: 'Another thing I love about you.',
                      message: 'Write your personal note here.',
                    },
                  ],
                }))
              }
              onRemoveCard={(id) =>
                setContent((prev) => ({
                  ...prev,
                  loveCards: prev.loveCards.filter((c) => c.id !== id),
                }))
              }
            />

            {/* Section 07: A Letter You Can Keep */}
            <LetterSection
              headline={content.letter.headline}
              salutation={content.letter.salutation}
              body={content.letter.body}
              signOff={content.letter.signOff}
              isEditMode={isEditMode}
              onUpdate={(patch) =>
                setContent((prev) => ({
                  ...prev,
                  letter: { ...prev.letter, ...patch },
                }))
              }
            />

            {/* Section 08: Our Unwritten Chapters */}
            <UnwrittenChaptersSection
              headline={content.chaptersIntro.headline}
              subtitle={content.chaptersIntro.subtitle}
              dreamMoments={content.dreamMoments}
              mediaMap={mediaMap}
              isEditMode={isEditMode}
              onUpdateIntro={(field, value) =>
                setContent((prev) => ({
                  ...prev,
                  chaptersIntro: { ...prev.chaptersIntro, [field]: value },
                }))
              }
              onUploadDreamPhoto={handleUploadDreamPhoto}
              onAddDreamPhotos={handleAddDreamPhotos}
              onRemoveDreamMoment={handleRemoveDreamMoment}
            />

            {/* Section 09: Little Surprises */}
            <LittleSurprisesSection
              surprises={content.surprises}
              isEditMode={isEditMode}
              onUpdateSurprises={(patch) =>
                setContent((prev) => ({
                  ...prev,
                  surprises: { ...prev.surprises, ...patch },
                }))
              }
            />

            {/* Section 10: The Final Message */}
            <FinalMessageSection
              headline={content.finalMessage.headline}
              paragraphs={content.finalMessage.paragraphs}
              signature={content.finalMessage.signature}
              isEditMode={isEditMode}
              onUpdate={(patch) =>
                setContent((prev) => ({
                  ...prev,
                  finalMessage: { ...prev.finalMessage, ...patch },
                }))
              }
              onOpenStudio={() => setStudioOpen(true)}
            />
          </div>
        )}
      </main>

      {/* Non-autoplaying optional background music player */}
      <MusicPlayer
        visible={hasEntered}
        music={content.music}
        audioDataUrl={
          content.music.mediaId ? mediaMap[content.music.mediaId] : undefined
        }
        onOpenAudioSettings={() => setStudioOpen(true)}
      />

      {/* Personalization & Photo/Music Studio Drawer */}
      <CustomizeDrawer
        isOpen={studioOpen}
        isEditMode={isEditMode}
        content={content}
        onClose={() => setStudioOpen(false)}
        onToggleEditMode={() => setIsEditMode((prev) => !prev)}
        onAddNewPhotos={handleAddNewPhotos}
        onUploadMusicFile={handleUploadMusicFile}
        onUpdateMusic={(patch) =>
          setContent((prev) => ({
            ...prev,
            music: { ...prev.music, ...patch },
          }))
        }
        onExportBundle={handleExportBundle}
        onImportBundle={handleImportBundle}
        onResetAll={handleResetAll}
      />
      </div>
    </div>
    </FlowerProvider>
  );
}
