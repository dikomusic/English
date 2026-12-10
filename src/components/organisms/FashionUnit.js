import { h } from '../../utils/dom.js';
import { Badge, Button, Icon } from '../atoms/index.js';
import { Card, ChipGroup, SpeechBox, GrammarTip } from '../molecules/index.js';
import { fashionData } from '../../data/fashion.data.js';
import { speak } from '../../utils/speech.js';

export function FashionUnit({ setActiveAudio }) {
  const state = {
    item: fashionData.items[0],
    color: fashionData.colors[0],
    size: fashionData.sizes[1],
    adj: fashionData.adjectives[0]
  };

  const previewBadge = h('div', { class: 'outfit-preview__badge', 'aria-hidden': 'true' });
  const previewTitle = h('div', { class: 'outfit-preview__title' });
  const previewTags = h('div', { class: 'speech-box__meta' });

  const previewEl = h(
    'div',
    { class: 'outfit-preview' },
    previewBadge,
    h('div', { class: 'outfit-preview__info' }, previewTitle, previewTags)
  );

  const speechBox = SpeechBox({ onSpeakNotify: setActiveAudio, syncOnInit: true });

  function renderSentence() {
    const { item, color, size, adj } = state;
    const isPlural = item.plural;

    const demo = isPlural ? 'those' : 'that';
    const subjBe = isPlural ? 'They are' : 'It is';
    const objPron = isPlural ? 'them' : 'it';
    const oneWord = isPlural ? 'ones' : 'one';

    const sentence = `I really like ${demo} ${color.label} ${item.label}! ${subjBe} very ${adj}. I need ${objPron} in ${size.label} — the ${color.label} ${oneWord}!`;

    previewBadge.replaceChildren(Icon(item.icon, { size: 30 }));
    previewBadge.style.backgroundColor = color.hex;
    previewBadge.style.color = color.id === 'white' ? '#1E293B' : '#FFFFFF';
    previewTitle.textContent = `${adj} ${color.label} ${item.label}`;
    previewTags.replaceChildren(
      Badge(`Size ${size.code} (${size.label})`),
      Badge(isPlural ? 'Plural (those / ones)' : 'Singular (that / one)', 'lavender')
    );

    speechBox.update({
      text: sentence,
      highlights: [demo, subjBe, objPron, oneWord, size.label]
    });
  }

  const itemGroup = ChipGroup({
    label: '1. Choose Clothing Item',
    options: fashionData.items,
    initialIndex: 0,
    onSelect: it => { state.item = it; renderSentence(); }
  });

  const colorGroup = ChipGroup({
    label: '2. Choose Color',
    options: fashionData.colors,
    initialIndex: 0,
    onSelect: col => { state.color = col; renderSentence(); }
  });

  const sizeGroup = ChipGroup({
    label: '3. Choose Size',
    options: fashionData.sizes.map(sz => ({ ...sz, label: `${sz.code} · ${sz.label}` })),
    initialIndex: 1,
    onSelect: sz => { state.size = sz; renderSentence(); }
  });

  const adjGroup = ChipGroup({
    label: '4. Choose Adjective',
    options: fashionData.adjectives,
    initialIndex: 0,
    onSelect: adj => { state.adj = adj; renderSentence(); }
  });

  const randomBtn = Button({
    label: 'Surprise',
    icon: 'shuffle',
    iconSize: 15,
    variant: 'secondary',
    size: 'sm',
    onClick: () => {
      const rand = arr => Math.floor(Math.random() * arr.length);
      itemGroup.select(rand(fashionData.items), true);
      colorGroup.select(rand(fashionData.colors), true);
      sizeGroup.select(rand(fashionData.sizes), true);
      adjGroup.select(rand(fashionData.adjectives), true);
    }
  });

  const builderCard = Card({
    title: 'Interactive Fashion Builder',
    subtitle: 'Tap to generate natural English shopping sentences',
    badge: randomBtn,
    children: [previewEl, speechBox, itemGroup, colorGroup, sizeGroup, adjGroup]
  });

  const qaCard = Card({
    title: 'Quick Fashion Q&A',
    subtitle: 'Tap any dialogue to hear it in English',
    tinted: true,
    children: [
      h(
        'div',
        { class: 'qa-grid' },
        fashionData.qaList.map(qa =>
          h(
            'button',
            {
              type: 'button',
              class: 'qa-item',
              onclick: () => {
                const full = `${qa.q} ${qa.a}`;
                setActiveAudio(full);
                speak(full);
              }
            },
            h('span', { class: 'qa-item__q inline-icon-text' }, Icon('message', { size: 15 }), h('span', {}, qa.q)),
            h(
              'span',
              { class: 'qa-item__a qa-item__row' },
              h('span', {}, qa.a),
              Icon('volume', { size: 16, className: 'qa-item__speaker' })
            )
          )
        )
      )
    ]
  });

  return [builderCard, qaCard, GrammarTip(fashionData.grammarTip)];
}
