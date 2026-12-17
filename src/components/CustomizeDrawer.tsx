import React, { useRef, useState } from 'react';
import {
  Check,
  Download,
  ImagePlus,
  Music,
  Pencil,
  RotateCcw,
  Upload,
  X,
} from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/defaultGiftContent';
import { GalleryCategory, GiftContent, MusicSettings } from '../types/gift';

interface CustomizeDrawerProps {
  isOpen: boolean;
  isEditMode: boolean;
  content: GiftContent;
  onClose: () => void;
  onToggleEditMode: () => void;
  onAddNewPhotos: (files: FileList, category: GalleryCategory) => void;
  onUploadMusicFile: (file: File) => void;
  onUpdateMusic: (patch: Partial<MusicSettings>) => void;
  onExportBundle: () => Promise<void>;
  onImportBundle: (file: File) => Promise<void>;
  onResetAll: () => Promise<void>;
}

export const CustomizeDrawer: React.FC<CustomizeDrawerProps> = ({
  isOpen,
  isEditMode,
  content,
  onClose,
  onToggleEditMode,
  onAddNewPhotos,
  onUploadMusicFile,
  onUpdateMusic,
  onExportBundle,
  onImportBundle,
  onResetAll,
}) => {
  const [uploadCategory, setUploadCategory] = useState<GalleryCategory>('Just Us');
  const [musicUrlInput, setMusicUrlInput] = useState(content.music.externalUrl ?? '');
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const musicInputRef = useRef<HTMLInputElement | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const showStatus = (msg: string) => {
    setStatusNote(msg);
    window.setTimeout(() => setStatusNote(null), 3200);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Customize Gift Studio"
      className="fixed inset-0 z-50 flex justify-end bg-[#230912]/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#FFFDF9] h-full overflow-y-auto border-l border-[#C5A46D]/35 p-6 sm:p-8 flex flex-col justify-between shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-8">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#C5A46D]/25">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#641E32] font-medium mb-1">
                Personalize Your Gift
              </p>
              <h2 className="font-serif text-3xl text-[#292323]">Customize Story</h2>
            </div>
            <button
              type="button"
              aria-label="Close customize panel"
              onClick={onClose}
              className="p-2 rounded-lg text-[#574D4D] hover:text-[#641E32] hover:bg-[#EAD6D2]/40"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {statusNote && (
            <div className="px-4 py-2.5 rounded-lg bg-[#EAD6D2]/60 text-[#641E32] text-xs font-medium">
              {statusNote}
            </div>
          )}

          {/* 1. Inline Text & Card Editing Toggle */}
          <div className="p-5 rounded-xl bg-[#F8F3EB] border border-[#C5A46D]/30 space-y-3">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-serif text-xl text-[#292323]">
                  Edit Words, Milestones & Cards
                </h3>
                <p className="text-xs text-[#574D4D] mt-0.5">
                  Turn on inline editing to edit every headline, timeline date, love card, letter, and dream directly on the page.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onToggleEditMode();
                onClose();
              }}
              className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isEditMode
                  ? 'bg-[#292323] text-[#F8F3EB] hover:bg-[#431120]'
                  : 'bg-[#641E32] text-[#F8F3EB] hover:bg-[#431120]'
              }`}
            >
              {isEditMode ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Finish Editing (Return to Gift View)</span>
                </>
              ) : (
                <>
                  <Pencil className="w-4 h-4" />
                  <span>Turn On Inline Page Editing</span>
                </>
              )}
            </button>
          </div>

          {/* 2. Batch Upload Real Photos */}
          <div className="space-y-3">
            <h3 className="font-serif text-2xl text-[#292323]">Add Real Photographs</h3>
            <p className="text-xs text-[#574D4D] leading-relaxed">
              Select a category and upload multiple photos at once. Photos are saved privately in this browser so they stay intact when you refresh.
            </p>
            <div className="flex items-center gap-2">
              <select
                aria-label="Category for new photos"
                value={uploadCategory}
                onChange={(e) => setUploadCategory(e.target.value as GalleryCategory)}
                className="flex-1 text-sm text-[#292323] bg-[#F8F3EB] border border-[#C5A46D]/40 rounded-lg px-3 py-2"
              >
                {GALLERY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    const count = e.target.files.length;
                    onAddNewPhotos(e.target.files, uploadCategory);
                    showStatus(`Added ${count} photo${count > 1 ? 's' : ''} to ${uploadCategory}.`);
                    e.target.value = '';
                  }
                }}
              />
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#641E32] text-[#F8F3EB] text-xs font-medium hover:bg-[#431120] whitespace-nowrap"
              >
                <ImagePlus className="w-4 h-4" />
                <span>Upload</span>
              </button>
            </div>
          </div>

          {/* 3. Background Music */}
          <div className="space-y-3 pt-4 border-t border-[#C5A46D]/20">
            <div className="flex items-center gap-2">
              <Music className="w-4 h-4 text-[#641E32]" />
              <h3 className="font-serif text-2xl text-[#292323]">Background Music</h3>
            </div>
            <p className="text-xs text-[#574D4D]">
              Currently set to: <span className="font-medium text-[#292323]">{content.music.trackTitle}</span>
            </p>

            <div className="flex flex-wrap gap-2">
              <input
                ref={musicInputRef}
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onUploadMusicFile(file);
                    showStatus(`Loaded "${file.name}". Press Play at the bottom right anytime.`);
                  }
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => musicInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#641E32]/35 text-xs font-medium text-[#641E32] hover:bg-[#641E32] hover:text-[#F8F3EB] transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload Audio (.mp3 / .m4a)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onUpdateMusic({
                    sourceType: 'ambient',
                    trackTitle: 'Gentle Piano Atmosphere (Built-in)',
                  });
                  showStatus('Switched to gentle built-in atmosphere.');
                }}
                className="px-3.5 py-2 rounded-lg border border-[#C5A46D]/45 text-xs font-medium text-[#574D4D] hover:text-[#292323]"
              >
                Use Built-in Chords
              </button>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <input
                type="url"
                placeholder="Or paste direct .mp3 audio URL"
                value={musicUrlInput}
                onChange={(e) => setMusicUrlInput(e.target.value)}
                className="flex-1 text-xs bg-[#F8F3EB] border border-[#C5A46D]/40 rounded-lg px-3 py-2 text-[#292323]"
              />
              <button
                type="button"
                onClick={() => {
                  if (!musicUrlInput.trim()) return;
                  onUpdateMusic({
                    sourceType: 'url',
                    externalUrl: musicUrlInput.trim(),
                    trackTitle: 'Our Song',
                  });
                  showStatus('Audio URL saved.');
                }}
                className="px-3 py-2 rounded-lg bg-[#292323] text-[#F8F3EB] text-xs font-medium hover:bg-[#641E32]"
              >
                Save URL
              </button>
            </div>
          </div>

          {/* 4. Export / Import Gift Backup */}
          <div className="space-y-3 pt-4 border-t border-[#C5A46D]/20">
            <h3 className="font-serif text-2xl text-[#292323]">Save for Vercel & Backup</h3>
            <p className="text-xs text-[#574D4D] leading-relaxed">
              Export your manual edits, Amharic text, photos, and music as <span className="font-medium text-[#292323]">gift-bundle.json</span>. Place that file into <span className="font-medium text-[#292323]">public/gift-bundle.json</span> before deploying to Vercel (or import it on any device).
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={async () => {
                  await onExportBundle();
                  showStatus('Downloaded gift-bundle.json.');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#641E32]/35 text-xs font-medium text-[#641E32] hover:bg-[#641E32] hover:text-[#F8F3EB] transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Gift Bundle</span>
              </button>

              <input
                ref={importInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    try {
                      await onImportBundle(file);
                      showStatus('Gift bundle restored.');
                    } catch (err) {
                      showStatus(
                        err instanceof Error
                          ? err.message
                          : 'Could not read this bundle file.'
                      );
                    }
                  }
                  e.target.value = '';
                }}
              />
              <button
                type="button"
                onClick={() => importInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#C5A46D]/45 text-xs font-medium text-[#292323] hover:bg-[#F8F3EB]"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Import Bundle</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer Reset */}
        <div className="pt-6 mt-8 border-t border-[#C5A46D]/25">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs text-[#574D4D] hover:text-[#641E32]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset everything to original template</span>
            </button>
          ) : (
            <div className="flex items-center justify-between gap-3 bg-[#EAD6D2]/50 p-3 rounded-lg">
              <span className="text-xs text-[#641E32] font-medium">
                Reset all edits & photos?
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-xs px-2.5 py-1 rounded text-[#574D4D] hover:bg-white/60"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await onResetAll();
                    setConfirmReset(false);
                    showStatus('Reset to defaults.');
                  }}
                  className="text-xs px-2.5 py-1 rounded bg-[#641E32] text-[#F8F3EB]"
                >
                  Confirm
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
