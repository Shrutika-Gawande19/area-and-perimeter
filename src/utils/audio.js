import { audioMap } from './audioMap';

// Alice voice ID from ElevenLabs (Clear, Engaging Educator)
const ALICE_VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';

// Voice Settings by Style
const STYLE_SETTINGS = {
  celebration: { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question: { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis: { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking: { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction: { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

let currentQueueSymbol = null;
let currentAudio = null;

// Segment Helpers
export const say = (text) => ({ text, style: 'statement' });
export const ask = (text) => ({ text, style: 'question' });
export const cheer = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct = (text) => ({ text, style: 'instruction' });

export async function getAudioUrl(text, style) {
  if (audioMap[text]) {
    return audioMap[text];
  }

  const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) {
    console.warn('ElevenLabs API key missing, no audio generated for:', text);
    return null;
  }

  const voiceSettings = STYLE_SETTINGS[style] || STYLE_SETTINGS.statement;

  try {
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${ALICE_VOICE_ID}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          model_id: 'eleven_multilingual_v2',
          voice_settings: voiceSettings,
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`ElevenLabs API error ${response.status}`);
    }

    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error('Failed to speak text via ElevenLabs:', error);
    return null;
  }
}

export function stopNarration() {
  currentQueueSymbol = null; // Invalidate current queue
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  window.speechSynthesis.cancel();
}

/**
 * Narrate an array of segment objects sequentially with eager preloading.
 * @param {Array<{text: string, style: string}>} segments 
 * @param {boolean} strict - Strict mode
 */
export async function narrate(segments, strict = false) {
  stopNarration();
  
  const queueSymbol = Symbol('queue');
  currentQueueSymbol = queueSymbol;

  for (let i = 0; i < segments.length; i++) {
    if (currentQueueSymbol !== queueSymbol) break; // Check if stopped

    const seg = segments[i];
    
    // Eager preload next segment
    let nextAudioUrlPromise = null;
    if (i + 1 < segments.length) {
      const nextSeg = segments[i + 1];
      nextAudioUrlPromise = getAudioUrl(nextSeg.text, nextSeg.style);
    }

    const url = await getAudioUrl(seg.text, seg.style);
    
    if (currentQueueSymbol !== queueSymbol) break; // Check again after await

    if (url) {
      await new Promise((resolve) => {
        currentAudio = new Audio(url);
        currentAudio.onended = () => {
          if (url.startsWith('blob:')) URL.revokeObjectURL(url);
          resolve();
        };
        currentAudio.onerror = resolve;
        currentAudio.play().catch((e) => {
          console.error('Audio playback failed', e);
          resolve();
        });
      });
    } else if (!strict) {
      // Fallback to web speech api
      await new Promise((resolve) => {
        const utterance = new SpeechSynthesisUtterance(seg.text);
        utterance.onend = resolve;
        utterance.onerror = resolve;
        window.speechSynthesis.speak(utterance);
      });
    }
  }
}

// Keeping speakText and stopSpeaking for backwards compatibility if needed during migration, though we'll remove their usages.
export async function speakText(text, options) {
  return narrate([{ text, style: 'statement' }], options?.strict);
}

export const stopSpeaking = stopNarration;
