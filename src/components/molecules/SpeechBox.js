import { h, highlightText } from '../../utils/dom.js';
import { Button } from '../atoms/index.js';
import { speak, stop } from '../../utils/speech.js';

/**
 * Displays an English sentence/passage with optional grammar highlights
 * and direct Listen in English / Slow pronunciation controls.
 */
export function SpeechBox({ meta = [], text = '', highlights = [], onSpeakNotify = null, syncOnInit = false }) {
  let activeText = text;
  let initialized = false;

  const metaEl = h('div', { class: 'speech-box__meta' });
  const textEl = h('p', { class: 'speech-box__text', 'aria-live': 'polite' });

  const listenBtn = Button({
    label: '🔊 Listen in English',
    size: 'sm',
    onClick: () => {
      onSpeakNotify?.(activeText);
      speak(activeText, 0.94);
    }
  });

  const slowBtn = Button({
    label: '🐢 Slow',
    variant: 'secondary',
    size: 'sm',
    onClick: () => {
      onSpeakNotify?.(activeText);
      speak(activeText, 0.68);
    }
  });

  const stopBtn = Button({
    label: '⏹',
    variant: 'secondary',
    size: 'sm',
    ariaLabel: 'Stop audio',
    onClick: stop
  });

  const root = h(
    'div',
    { class: 'speech-box' },
    metaEl,
    textEl,
    h('div', { class: 'speech-box__actions' }, listenBtn, slowBtn, stopBtn)
  );

  function update({ text: nextText, highlights: nextHighlights = [], meta: nextMeta = [] }) {
    activeText = nextText;
    metaEl.replaceChildren(...nextMeta);
    metaEl.style.display = nextMeta.length ? 'flex' : 'none';
    textEl.replaceChildren(...highlightText(nextText, nextHighlights));
    if (initialized || syncOnInit) {
      onSpeakNotify?.(nextText);
    }
    initialized = true;
  }

  root.update = update;
  if (text) update({ text, highlights, meta });
  return root;
}
