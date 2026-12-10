import { h } from '../../utils/dom.js';
import { Button } from '../atoms/index.js';
import { speak, stop } from '../../utils/speech.js';

export function AudioBar({ getText }) {
  const waveEl = h('span', { class: 'wave', 'aria-hidden': 'true' }, h('span'), h('span'), h('span'));
  const labelEl = h('span', { class: 'audio-dock__label' }, 'Listen in English');

  const playBtn = Button({
    label: 'Listen',
    icon: 'volume',
    iconSize: 15,
    size: 'sm',
    onClick: () => speak(getText(), 0.94)
  });

  const slowBtn = Button({
    label: '0.7x',
    icon: 'speedSlow',
    iconSize: 15,
    variant: 'ghost',
    size: 'sm',
    onClick: () => speak(getText(), 0.68)
  });

  const stopBtn = Button({
    icon: 'stop',
    iconSize: 14,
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
