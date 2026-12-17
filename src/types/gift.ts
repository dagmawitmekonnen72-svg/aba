export type GalleryCategory =
  | 'The Beginning'
  | 'My Favorite Person'
  | 'Our Adventures'
  | 'Little Moments, Big Memories'
  | 'Every Time We Meet'
  | 'Just Us';

export interface TimelineMilestone {
  id: string;
  chapterLabel: string;
  title: string;
  timeframe: string;
  description: string;
}

export interface GalleryPhoto {
  id: string;
  category: GalleryCategory;
  caption: string;
  dateNote: string;
  placeholderLabel: string;
  placeholderPrompt: string;
  aspectHint: 'portrait' | 'landscape' | 'square';
  /** Stored inline for exported bundles or URLs; uploaded files live in IndexedDB via mediaId */
  mediaId?: string;
  externalUrl?: string;
}

export interface LoveCard {
  id: string;
  title: string;
  message: string;
}

export interface FutureDream {
  id: string;
  title: string;
  note: string;
}

export interface DreamMoment {
  id: string;
  imageUrl?: string;
  mediaId?: string;
  alt: string;
}

export interface SurprisesContent {
  loveNotes: string[];
  proudReasons: string[];
  missMeLetter: {
    title: string;
    body: string;
    signOff: string;
  };
  difficultDaysCard: {
    title: string;
    paragraphs: string[];
  };
  chooseYouReasons: string[];
}

export interface MusicSettings {
  trackTitle: string;
  sourceType: 'ambient' | 'uploaded' | 'url';
  mediaId?: string;
  externalUrl?: string;
}

export interface GiftContent {
  opening: {
    headline: string;
    message: string;
    ctaLabel: string;
  };
  timelineIntro: {
    headline: string;
    subtitle: string;
  };
  milestones: TimelineMilestone[];
  galleryIntro: {
    headline: string;
    subtitle: string;
  };
  photos: GalleryPhoto[];
  effort: {
    headline: string;
    paragraphs: string[];
    closingHighlight: string;
  };
  distance: {
    headline: string;
    paragraphs: string[];
  };
  thingsILoveIntro: {
    headline: string;
    subtitle: string;
  };
  loveCards: LoveCard[];
  letter: {
    headline: string;
    salutation: string;
    body: string;
    signOff: string;
  };
  chaptersIntro: {
    headline: string;
    subtitle: string;
  };
  futureDreams: FutureDream[];
  dreamMoments: DreamMoment[];
  surprises: SurprisesContent;
  finalMessage: {
    headline: string;
    paragraphs: string[];
    signature: string;
  };
  music: MusicSettings;
}
