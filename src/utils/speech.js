/**
 * Web Speech API wrapper optimized for English (en-US) playback on mobile & desktop.
 * Dispatches 'speechstate' custom events so UI components can reflect live playback.
 */
let preferredVoice = null;
let speaking = false;
let currentText = '';

function pickEnglishVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices() || [];
  if (!voices.length) return null;

  return (
    voices.find(v => /en[-_]US/i.test(v.lang) && /Google|Samantha|Aria|Jenny|Natural/i.test(v.name)) ||
    voices.find(v => /en[-_]US/i.test(v.lang)) ||
    voices.find(v => /^en/i.test(v.lang)) ||
    null
  );
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  preferredVoice = pickEnglishVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged', () => {
    preferredVoice = pickEnglishVoice();
  });
}

function notify(isSpeaking, text = '') {
  speaking = isSpeaking;
  currentText = isSpeaking ? text : '';
  window.dispatchEvent(new CustomEvent('speechstate', {
    detail: { speaking, text: currentText }
  }));
}

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function getSpeechState() {
  return { speaking, text: currentText };
}

export function stop() {
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
  notify(false, '');
}

export function speak(text, rate = 0.94) {
  const clean = (text || '').trim();
  if (!clean) return;

  if (!isSpeechSupported()) {
    alert('Audio in English is not available in this browser. Try Chrome, Edge, or Safari.');
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(clean);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  utterance.pitch = 1.0;

  if (!preferredVoice) preferredVoice = pickEnglishVoice();
  if (preferredVoice) utterance.voice = preferredVoice;

  utterance.onstart = () => notify(true, clean);
  utterance.onend = () => notify(false, '');
  utterance.onerror = () => notify(false, '');

  notify(true, clean);
  window.speechSynthesis.speak(utterance);
}
