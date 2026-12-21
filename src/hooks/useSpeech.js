import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * useSpeech — plays pre-recorded Persian audio files.
 *
 * Strategy:
 *  1. Lazy-load audioMap.json once (keeps initial JS bundle small).
 *  2. Cache Audio objects in memory so repeated plays are instant.
 *  3. Fallback: browser SpeechSynthesis (only if a Persian voice exists).
 */

const audioCache = new Map();
let audioMapCache = null;
let audioMapPromise = null;

function loadAudioMap() {
  if (audioMapCache) return Promise.resolve(audioMapCache);
  if (!audioMapPromise) {
    audioMapPromise = import('../data/audioMap.json').then(mod => {
      audioMapCache = mod.default || mod;
      return audioMapCache;
    });
  }
  return audioMapPromise;
}

function getCachedAudio(url) {
  if (audioCache.has(url)) return audioCache.get(url);
  const audio = new Audio(url);
  audioCache.set(url, audio);
  return audio;
}

export function useSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioRef = useRef(null);

  // Preload audioMap in background once a page with audio mounts
  useEffect(() => {
    loadAudioMap().catch(() => {});
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
        audioRef.current = null;
      }
    };
  }, []);

  const tryBrowserSpeech = useCallback((text, lang) => {
    if (!window.speechSynthesis) {
      setIsSpeaking(false);
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    const voice =
      voices.find(v => v.lang.startsWith('fa')) ||
      voices.find(v => v.lang.startsWith('ar'));

    if (!voice) {
      setIsSpeaking(false);
      return;
    }

    if (window.speechSynthesis.speaking) window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.85;
    utterance.voice = voice;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  }, []);

  const speak = useCallback(async (text, lang = 'fa-IR') => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (window.speechSynthesis?.speaking) {
      window.speechSynthesis.cancel();
    }

    const map = await loadAudioMap().catch(() => null);
    const audioPath = map?.[text];

    if (audioPath) {
      const basePath = import.meta.env.BASE_URL;
      const fullPath = audioPath.startsWith('/')
        ? `${basePath}${audioPath.slice(1)}`
        : `${basePath}${audioPath}`;

      const audio = getCachedAudio(fullPath);
      audioRef.current = audio;
      audio.currentTime = 0;

      audio.onplay = () => setIsSpeaking(true);
      audio.onended = () => setIsSpeaking(false);
      audio.onerror = () => {
        setIsSpeaking(false);
        tryBrowserSpeech(text, lang);
      };

      audio.play().catch(() => {
        tryBrowserSpeech(text, lang);
      });
      return;
    }

    tryBrowserSpeech(text, lang);
  }, [tryBrowserSpeech]);

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  return { speak, stop, isSpeaking };
}
