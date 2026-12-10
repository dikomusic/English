import { h } from '../../utils/dom.js';
import { Badge, Icon } from '../atoms/index.js';
import { Card, ChipGroup, SpeechBox, GrammarTip } from '../molecules/index.js';
import { showbizData } from '../../data/showbiz.data.js';

function LiveCountdown({ targetIso }) {
  const container = h('div', { class: 'countdown', 'aria-label': 'Countdown to Avengers Doomsday premiere' });
  const endTs = new Date(targetIso).getTime();

  function tick() {
    const diff = Math.max(0, Math.floor((endTs - Date.now()) / 1000));
    if (diff <= 0) {
      container.replaceChildren(
        h(
          'div',
          { class: 'countdown__cell', style: { gridColumn: '1 / -1' } },
          h('span', { class: 'countdown__num' }, 'Premiere Time!'),
          h('span', { class: 'countdown__label' }, 'Now playing at Central Cinema')
        )
      );
      return;
    }

    const parts = [
      ['Days', Math.floor(diff / 86400)],
      ['Hours', Math.floor((diff % 86400) / 3600)],
      ['Min', Math.floor((diff % 3600) / 60)],
      ['Sec', diff % 60]
    ];

    container.replaceChildren(
      ...parts.map(([label, val]) =>
        h(
          'div',
          { class: 'countdown__cell' },
          h('span', { class: 'countdown__num' }, String(val).padStart(2, '0')),
          h('span', { class: 'countdown__label' }, label)
        )
      )
    );
  }

  tick();
  const timer = setInterval(() => {
    if (container.isConnected) tick();
    else clearInterval(timer);
  }, 1000);

  return container;
}

export function ShowbizUnit({ setActiveAudio }) {
  const { premiere, events, celebrity, grammarTip } = showbizData;

  const ticketCard = Card({
    title: premiere.title,
    titleIcon: 'ticket',
    subtitle: premiere.subtitle,
    badge: Badge(premiere.dateLabel, 'dark', 'calendar'),
    className: 'ticket-card',
    children: [
      LiveCountdown({ targetIso: premiere.dateIso }),
      h(
        'p',
        { class: 'ticket-card__sub inline-icon-text' },
        Icon('clock', { size: 15 }),
        h('span', {}, premiere.meetNote)
      )
    ]
  });

  const speechBox = SpeechBox({ onSpeakNotify: setActiveAudio, syncOnInit: true });

  const eventPicker = ChipGroup({
    label: 'Pick a December event to read & listen',
    options: events,
    onSelect: ev => {
      speechBox.update({
        text: ev.text,
        highlights: ev.highlights,
        meta: [
          Badge(ev.when, 'accent', 'calendar'),
          Badge(ev.time, 'lavender', 'clock'),
          Badge(ev.place, 'lavender', 'mapPin')
        ]
      });
    }
  });

  const eventsCard = Card({
    title: 'Big Events in December',
    subtitle: 'Practice days, dates, clock times, and places',
    children: [eventPicker, speechBox]
  });

  const celebritySpeech = SpeechBox({
    text: celebrity.text,
    highlights: celebrity.highlights,
    meta: [
      Badge(celebrity.month, 'accent', 'cake'),
      Badge(celebrity.date, 'lavender', 'calendar')
    ],
    onSpeakNotify: setActiveAudio
  });

  const freddieCard = Card({
    title: `Celebrity Birthday: ${celebrity.name}`,
    titleIcon: 'crown',
    subtitle: celebrity.role,
    className: 'freddie-card',
    children: [celebritySpeech]
  });

  return [ticketCard, eventsCard, freddieCard, GrammarTip(grammarTip)];
}
