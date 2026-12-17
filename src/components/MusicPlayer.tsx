import React, { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play, SlidersHorizontal } from 'lucide-react';
import { MusicSettings } from '../types/gift';

interface MusicPlayerProps {
  visible: boolean;
  music: MusicSettings;
  audioDataUrl?: string;
  onOpenAudioSettings: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  visible,
  music,
  audioDataUrl,
  onOpenAudioSettings,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState<string | null>(null);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  // Built-in gentle ambient chord synthesizer refs (used when sourceType === 'ambient')
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const chordIntervalRef = useRef<number | null>(null);

  const customSource =
    music.sourceType === 'uploaded'
      ? audioDataUrl
      : music.sourceType === 'url'
      ? music.externalUrl
      : undefined;

  const stopAmbientSynth = () => {
    if (chordIntervalRef.current) {
      window.clearInterval(chordIntervalRef.current);
      chordIntervalRef.current = null;
    }
    if (audioCtxRef.current && masterGainRef.current) {
      const ctx = audioCtxRef.current;
      const gain = masterGainRef.current;
      gain.gain.cancelScheduledValues(ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.6);
      window.setTimeout(() => {
        ctx.close().catch(() => {});
        if (audioCtxRef.current === ctx) {
          audioCtxRef.current = null;
          masterGainRef.current = null;
        }
      }, 650);
    }
  };

  const startAmbientSynth = () => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) {
      setAudioError('Audio playback is not supported in this browser.');
      return;
    }
    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1.4);
    master.connect(ctx.destination);

    audioCtxRef.current = ctx;
    masterGainRef.current = master;

    // Warm, soft romantic major7/add9 voicings
    const chords = [
      [261.63, 329.63, 392.0, 493.88], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [196.0, 246.94, 293.66, 392.0], // G6
    ];
    let step = 0;

    const playChord = () => {
      if (!audioCtxRef.current || !masterGainRef.current) return;
      const now = ctx.currentTime;
      const freqs = chords[step % chords.length];
      step += 1;

      freqs.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const noteGain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        noteGain.gain.setValueAtTime(0.0001, now + i * 0.08);
        noteGain.gain.linearRampToValueAtTime(0.22, now + i * 0.08 + 1.1);
        noteGain.gain.exponentialRampToValueAtTime(0.001, now + 4.4);

        osc.connect(noteGain);
        noteGain.connect(master);
        osc.start(now + i * 0.08);
        osc.stop(now + 4.5);
      });
    };

    playChord();
    chordIntervalRef.current = window.setInterval(playChord, 4200);
  };

  // Stop playback cleanly if track changes
  useEffect(() => {
    setIsPlaying(false);
    setAudioError(null);
    stopAmbientSynth();
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
    }
    return () => {
      stopAmbientSynth();
    };
  }, [music.sourceType, music.mediaId, music.externalUrl, audioDataUrl]);

  const fadeHtmlAudio = (el: HTMLAudioElement, targetVol: number, onDone?: () => void) => {
    if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
    const step = targetVol > el.volume ? 0.04 : -0.04;
    fadeTimerRef.current = window.setInterval(() => {
      const next = Math.min(0.65, Math.max(0, el.volume + step));
      el.volume = next;
      if (
        (step > 0 && next >= targetVol) ||
        (step < 0 && next <= targetVol)
      ) {
        if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);
        el.volume = targetVol;
        onDone?.();
      }
    }, 45);
  };

  const togglePlay = async () => {
    setAudioError(null);

    if (customSource && audioElRef.current) {
      const el = audioElRef.current;
      if (isPlaying) {
        fadeHtmlAudio(el, 0, () => {
          el.pause();
          setIsPlaying(false);
        });
      } else {
        try {
          el.volume = 0;
          await el.play();
          setIsPlaying(true);
          fadeHtmlAudio(el, 0.5);
        } catch {
          setAudioError('Could not play this audio file or link.');
          setIsPlaying(false);
        }
      }
      return;
    }

    // Ambient built-in gentle chords fallback
    if (isPlaying) {
      stopAmbientSynth();
      setIsPlaying(false);
    } else {
      startAmbientSynth();
      setIsPlaying(true);
    }
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
      {customSource && (
        <audio
          ref={audioElRef}
          src={customSource}
          loop
          preload="metadata"
          onError={() => {
            setIsPlaying(false);
            setAudioError('Audio source unavailable.');
          }}
        />
      )}

      <div className="flex items-center gap-2 bg-[#5B1824]/92 backdrop-blur-md border border-[#E7C28D]/55 rounded-full pl-2 pr-3 py-1.5 shadow-[0_10px_28px_-8px_rgba(32,6,11,0.55)]">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
          className="w-8 h-8 rounded-full bg-[#E7C28D] text-[#4A141D] flex items-center justify-center hover:bg-[#F6DFC0] transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#E7C28D]"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
        </button>

        <div className="hidden sm:flex items-center gap-2 max-w-[170px]">
          <Music className="w-3.5 h-3.5 text-[#E7C28D] shrink-0" />
          <span className="text-xs font-medium text-[#FAF0EA] truncate">
            {audioError || music.trackTitle}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenAudioSettings}
          aria-label="Choose or upload custom music"
          title="Change music track"
          className="p-1.5 rounded-full text-[#F4DDD3] hover:text-[#F6DFC0] hover:bg-white/10 transition-colors"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
