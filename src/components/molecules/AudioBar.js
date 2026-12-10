import { h } from '../../utils/dom.js';
import { Button } from '../atoms/index.js';
import { speak, stop } from '../../utils/speech.js';

/**
 * Persistent floating audio dock pinned above the bottom navigation bar.
 * Always lets the user play/slow/stop the active section's English audio.
 */
export function AudioBar({ getText }) {
  const waveEl = h('span', { class: 'wave', 'aria-hidden': 'true' }, h('span'), h('span'), h('span'));
  const labelEl = h('span', { class: 'audio-dock__label' }, 'Audio in English ready');

  const playBtn = Button({
    label: '🔊 Listen',
    size: 'sm',
    onClick: () => speak(getText(), 0.94)
  });

  const slowBtn = Button({
    label: '🐢 0.7x',
    variant: 'ghost',
    size: 'sm',
    onClick: () => speak(getText(), 0.68)
  });

  const stopBtn = Button({
    label: '⏹',
    variant: 'ghost',
    size: 'sm',
    ariaLabel: 'Stop English audio',
    onClick: stop
  });

  const root = h(
    'aside',
    { class: 'audio-dock', 'aria-label': 'English audio player' },
    h('div', { class: 'audio-dock__status' }, waveEl, labelEl),
    h('div', { class: 'audio-dock__controls' }, playBtn, slowBtn, stopBtn)
  );

  function onSpeechState(event) {
    const { speaking } = event.detail || {};
    root.classList.toggle('is-speaking', Boolean(speaking));
    playBtn.classList.toggle('is-speaking', Boolean(speaking));
    labelEl.textContent = speaking ? 'Speaking in English...' : 'Listen in English';
  }

  window.addEventListener('speechstate', onSpeechState);
  return root;
}
