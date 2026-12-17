import { GalleryCategory, GiftContent } from '../types/gift';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'The Beginning',
  'My Favorite Person',
  'Our Adventures',
  'Little Moments, Big Memories',
  'Every Time We Meet',
  'Just Us',
];

export const DEFAULT_GIFT_CONTENT: GiftContent = {
  opening: {
    headline: 'Hey, My Favorite Human.',
    message:
      "I know today isn't a special occasion. I just wanted to remind you that somewhere in the middle of my busy days, my university life, your long working hours, and all the distance between us, there is someone who appreciates you more than words can explain.",
    ctaLabel: "There's Something For You ❤️",
  },
  timelineIntro: {
    headline: "Look How Far We've Come.",
    subtitle:
      'Almost five years of memories, growth, lessons, laughter, waiting, missing each other, and choosing to stay.',
  },
  milestones: [
    {
      id: 'm-1',
      chapterLabel: 'Chapter 01',
      title: 'The Beginning of Our Story',
      timeframe: 'Add your date or season',
      description:
        'Use Customize to write the real memory of how our paths first crossed and what made those early days unforgettable.',
    },
    {
      id: 'm-2',
      chapterLabel: 'Chapter 02',
      title: 'Special Memories',
      timeframe: 'Add your date or season',
      description:
        'A place for the conversations, quiet laughs, and moments you still smile about whenever they cross your mind.',
    },
    {
      id: 'm-3',
      chapterLabel: 'Chapter 03',
      title: 'Our Favorite Moments',
      timeframe: 'Add your date or season',
      description:
        'Add the moments together that felt effortless—the ones that made every mile of waiting worth it.',
    },
    {
      id: 'm-4',
      chapterLabel: 'Chapter 04',
      title: 'Challenges We Have Overcome',
      timeframe: 'Through busy seasons & distance',
      description:
        'Even when time, schedules, and distance tested our patience, we kept choosing understanding and staying beside one another.',
    },
    {
      id: 'm-5',
      chapterLabel: 'Chapter 05',
      title: 'How We Have Grown',
      timeframe: 'Becoming who we are meant to be',
      description:
        'Two individuals pursuing our own goals and responsibilities while growing stronger together.',
    },
    {
      id: 'm-6',
      chapterLabel: 'Chapter 06',
      title: 'The Future We Dream About',
      timeframe: 'Ahead of us',
      description:
        'Looking forward to the season when distance is no longer part of our everyday reality.',
    },
  ],
  galleryIntro: {
    headline: 'Our Little Universe',
    subtitle:
      'Every photograph here holds a piece of our story. Upload our real photographs directly onto any frame below or add new frames whenever you like.',
  },
  photos: [
    {
      id: 'p-1',
      category: 'The Beginning',
      caption: 'Tap to add your own caption for where it all began.',
      dateNote: 'Editable date or place',
      placeholderLabel: 'Photo Slot 01 · The Beginning',
      placeholderPrompt: 'Upload an early photograph of us together',
      aspectHint: 'portrait',
    },
    {
      id: 'p-2',
      category: 'My Favorite Person',
      caption: 'A favorite photograph of you being effortlessly yourself.',
      dateNote: 'Editable date or place',
      placeholderLabel: 'Photo Slot 02 · My Favorite Person',
      placeholderPrompt: 'Upload one of my favorite photos of you',
      aspectHint: 'square',
    },
    {
      id: 'p-3',
      category: 'Our Adventures',
      caption: 'Write the story behind this day whenever you upload the photo.',
      dateNote: 'Editable date or place',
      placeholderLabel: 'Photo Slot 03 · Our Adventures',
      placeholderPrompt: 'Upload a photo from a day out or trip together',
      aspectHint: 'landscape',
    },
    {
      id: 'p-4',
      category: 'Little Moments, Big Memories',
      caption: 'The ordinary moments that somehow became my favorite memories.',
      dateNote: 'Editable date or place',
      placeholderLabel: 'Photo Slot 04 · Little Moments',
      placeholderPrompt: 'Upload a candid everyday moment together',
      aspectHint: 'portrait',
    },
    {
      id: 'p-5',
      category: 'Every Time We Meet',
      caption: 'That feeling when the waiting finally turns into a hug.',
      dateNote: 'Editable date or place',
      placeholderLabel: 'Photo Slot 05 · Every Time We Meet',
      placeholderPrompt: 'Upload a reunion photograph after time apart',
      aspectHint: 'landscape',
    },
    {
      id: 'p-6',
      category: 'Just Us',
      caption: 'Simply us—no occasion needed.',
      dateNote: 'Editable date or place',
      placeholderLabel: 'Photo Slot 06 · Just Us',
      placeholderPrompt: 'Upload a favorite photo of just the two of us',
      aspectHint: 'square',
    },
  ],
  effort: {
    headline: 'I Hope You Know That I Notice.',
    paragraphs: [
      'I know you work hard. I know there are days when responsibilities take most of your energy and time.',
      'Even when I cannot be beside you, I see your effort.',
      'I admire your determination, the way you keep moving forward, and the commitment you put into building a better future.',
      'But sweetheart, I hope you know something.',
      "You don't have to achieve something extraordinary every day to make me proud of you.",
      'I am proud of you even on ordinary days. I am proud of the person you are, not just the things you accomplish.',
      'I hope you remember to rest, take care of yourself, celebrate your small victories, and give yourself credit for how far you have come.',
    ],
    closingHighlight: 'Your efforts matter. And so do you.',
  },
  distance: {
    headline: 'Distance Has Never Changed My Choice.',
    paragraphs: [
      'Sometimes I wish I could be there after your long working day.',
      'I wish I could give you a hug without counting the days until we meet again.',
      'I wish we could share more ordinary moments, spontaneous conversations, quiet evenings, and all the little things that couples sometimes take for granted.',
      'Sometimes months pass before I get to see you again.',
      'But every time we meet, I am reminded that you are worth the waiting.',
      'We may not always share the same place, but we share something that distance cannot easily measure.',
      'And I look forward to the day when seeing you will no longer be something I have to wait months for.',
    ],
  },
  thingsILoveIntro: {
    headline: 'Not Just What You Do. Who You Are.',
    subtitle: 'Open any card to read a quiet reminder of what I love about you.',
  },
  loveCards: [
    {
      id: 'lc-1',
      title: 'Your determination.',
      message:
        'The quiet steadiness you carry when you decide something matters—you never give up easily, even when the path takes patience.',
    },
    {
      id: 'lc-2',
      title: 'Your hardworking nature.',
      message:
        'You show up day after day and put genuine effort into your work and responsibilities without asking for applause.',
    },
    {
      id: 'lc-3',
      title: 'Your patience.',
      message:
        'Especially with distance, busy seasons, and the months in between—you never make me feel rushed or alone.',
    },
    {
      id: 'lc-4',
      title: 'Your sense of responsibility.',
      message:
        'You care deeply about doing things properly and keeping your word, and it makes me feel safe trusting our future.',
    },
    {
      id: 'lc-5',
      title: 'The way you pursue your goals.',
      message:
        'Watching you build your life with discipline and focus inspires me while I build mine too.',
    },
    {
      id: 'lc-6',
      title: 'Your kindness.',
      message:
        'Behind all your strength and seriousness, you have a gentle heart that makes people around you feel cared for.',
    },
    {
      id: 'lc-7',
      title: 'Your little habits.',
      message:
        'All the small, familiar things that are uniquely yours—the ones I notice and miss whenever we are apart.',
    },
    {
      id: 'lc-8',
      title: 'The way you make me feel loved.',
      message:
        'Even from miles away and in the middle of busy weeks, you find ways to make me feel chosen and remembered.',
    },
    {
      id: 'lc-9',
      title: 'The person you are when nobody is watching.',
      message:
        'Your character is real—consistent in private and in public, grounded in integrity rather than appearances.',
    },
    {
      id: 'lc-10',
      title: 'The way you keep growing.',
      message:
        'Seeing the man you have grown into over nearly five years makes me even more grateful for the years still ahead.',
    },
  ],
  letter: {
    headline: 'A Few Things I Want You to Know.',
    salutation: 'My Love,',
    body: `I don't always know how to put everything I feel into words, but today I wanted to try.

First, thank you.

Thank you for being part of my life and for sharing this journey with me.

I know life isn't always easy. We both have dreams to pursue, responsibilities to handle, and days that don't go exactly as planned.

I see how hard you work. I admire your dedication, your determination, and the effort you put into building a future.

Sometimes I wish I could be beside you more often, especially on the days when you are tired. I wish I could remind you in person that you are doing well and that you don't have to figure everything out at once.

I am building my own dreams too, and I hope that one day we will look back at these years and realize that all the waiting, working, learning, and growing brought us somewhere beautiful.

Please never forget that you are loved beyond your achievements.

You are appreciated on your productive days and your difficult days.

You deserve happiness, peace, rest, encouragement, and all the beautiful things life has to offer.

I am proud of you.

I am grateful for you.

And if I had to choose someone to share this journey with again, I would still choose you.`,
    signOff: 'With all my love.',
  },
  chaptersIntro: {
    headline: 'The Life We Are Still Dreaming About.',
    subtitle: 'Not rushed, not scripted—just everything I look forward to building gently alongside you.',
  },
  futureDreams: [
    {
      id: 'fd-1',
      title: 'More mornings waking up together.',
      note: 'No alarms set around departure times, no packing bags the night before—just quiet mornings in the same place.',
    },
    {
      id: 'fd-2',
      title: 'Traveling and exploring new places.',
      note: 'Discovering new streets, taking photographs together, and creating memories without rushing back to separate schedules.',
    },
    {
      id: 'fd-3',
      title: "Celebrating each other's achievements.",
      note: 'Being right there in person for the milestones we worked toward while apart.',
    },
    {
      id: 'fd-4',
      title: "Supporting each other's careers.",
      note: 'Cheering for your ambitions while growing in my own, knowing we are on the same team.',
    },
    {
      id: 'fd-5',
      title: 'Sharing ordinary everyday moments.',
      note: 'Cooking dinner, talking about nothing in particular, and letting simple evenings feel enough.',
    },
    {
      id: 'fd-6',
      title: 'Building a peaceful home.',
      note: 'A warm space where you can set your responsibilities down at the door and simply rest.',
    },
    {
      id: 'fd-7',
      title: 'Laughing about the difficult years we overcame.',
      note: 'Looking back at the long calls, the waiting months, and the patience it took—grateful we never gave up.',
    },
    {
      id: 'fd-8',
      title: 'Growing old with beautiful memories.',
      note: 'Adding chapters year after year and still choosing each other with the same certainty.',
    },
  ],
  dreamMoments: [
    {
      id: 'dm-1',
      imageUrl: '/assets/aistudio/download_f29207b9.jpg',
      alt: 'Walking together down a sunlit cathedral aisle',
    },
    {
      id: 'dm-2',
      imageUrl: '/assets/aistudio/__________________12f5c6cb.jpg',
      alt: 'Two wedding crowns resting side by side on white lace',
    },
    {
      id: 'dm-3',
      imageUrl: '/assets/aistudio/________________________________e1583845.jpg',
      alt: 'Blessing over embroidered wedding crowns',
    },
    {
      id: 'dm-4',
      imageUrl: '/assets/aistudio/Orthodox_Christian_Couples_wedding_afb4b009.jpg',
      alt: 'Ringed hands resting together on the ceremonial gospel',
    },
  ],
  surprises: {
    loveNotes: [
      'You do not have to earn rest. You deserve peace just as much as you work toward your goals.',
      'Even on my busiest university days, a quiet part of my mind is always rooting for you.',
      'Nearly five years later, you are still the person I want to tell everything to first.',
      'I see you, I appreciate you, and I love you for who you are—never only for what you carry.',
      'Every month of waiting only reminds me how sure I am about you.',
    ],
    proudReasons: [
      'I am proud of how steady you stay even when work and responsibilities feel heavy.',
      'I am proud of the way you keep showing up for your future without losing your kindness.',
      'I am proud of how patient and faithful you have been through all the miles between us.',
      'I am proud of you on quiet, ordinary days when nothing dramatic happens—just you doing your best.',
    ],
    missMeLetter: {
      title: 'Open When You Miss Me',
      body: `If you opened this because the distance feels a little louder today, take a slow breath.

Close your eyes for a second and remember that I am under the same sky, carrying you in my thoughts while I go through my day too. Missing each other only means what we have is worth holding onto.

We have made it through every single wait before this one. We will make it through this stretch too—and until our next hug, I am right here in your corner.`,
      signOff: 'Always yours, across every mile.',
    },
    difficultDaysCard: {
      title: 'For Your Difficult Days',
      paragraphs: [
        'If today felt exhausting or heavy, please pause here for a moment.',
        'You do not have to carry everything flawlessly. You are allowed to be tired, to slow down, and to still be figuring things out.',
        'My love for you does not shrink on hard days. I am proud of you even when all you managed to do today was get through it.',
      ],
    },
    chooseYouReasons: [
      'Because you make patience feel worthwhile.',
      'Because your character stays gentle even when life demands strength.',
      'Because with you, growth never feels lonely.',
      'Because you respect my dreams while chasing your own.',
      'Because after almost five years, my heart still settles when I hear your voice.',
      'Because I never want to do ordinary life—or extraordinary life—with anyone else.',
    ],
  },
  finalMessage: {
    headline: 'Until Forever Feels Like Every Day.',
    paragraphs: [
      "One day, we won't have to count the months until we meet.",
      'One day, our ordinary days will belong to the same place.',
      'Until then, keep chasing your dreams. Keep becoming the man you want to be. I will keep becoming the woman I dream of being.',
      "And somewhere between all those dreams, responsibilities, and little victories, let's keep building ours.",
      'Thank you for being you.',
      'I love you. And I am so happy that our paths crossed.',
    ],
    signature: 'Still you. Always you. ❤️',
  },
  music: {
    trackTitle: 'Gentle Piano Atmosphere (Built-in)',
    sourceType: 'ambient',
  },
};
