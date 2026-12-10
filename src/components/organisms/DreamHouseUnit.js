import { h } from '../../utils/dom.js';
import { Badge, Icon } from '../atoms/index.js';
import { Card, SpeechBox, GrammarTip } from '../molecules/index.js';
import { houseData } from '../../data/house.data.js';

export function DreamHouseUnit({ setActiveAudio }) {
  let activeRoom = houseData.rooms[0]; // Starts on the Systems Engineer Tech Office
  const tileButtons = new Map();

  const speechBox = SpeechBox({ onSpeakNotify: setActiveAudio, syncOnInit: true });
  const itemsWrap = h('div', { class: 'room-items' });

  const statsGrid = h(
    'div',
    { class: 'house-stats' },
    houseData.stats.map(s =>
      h(
        'div',
        { class: 'stat-pill' },
        h('span', { class: 'stat-pill__icon', 'aria-hidden': 'true' }, Icon(s.icon, { size: 18 })),
        h('span', { class: 'stat-pill__val' }, s.value),
        h('span', { class: 'stat-pill__lbl' }, s.label)
      )
    )
  );

  const blueprint = h(
    'div',
    { class: 'blueprint', role: 'region', 'aria-label': 'Interactive house floor plan' },
    houseData.zones.map(zone => {
      const zoneRooms = houseData.rooms.filter(r => r.zone === zone.id);
      return h(
        'div',
        { class: 'blueprint__zone' },
        h('span', { class: 'blueprint__zone-title inline-icon-text' }, Icon(zone.icon, { size: 14 }), h('span', {}, zone.label)),
        h(
          'div',
          { class: 'blueprint__grid' },
          zoneRooms.map(room => {
            const btn = h(
              'button',
              {
                type: 'button',
                class: ['room-tile', room.featured ? 'room-tile--featured' : ''],
                'aria-pressed': String(room.id === activeRoom.id),
                onclick: () => selectRoom(room)
              },
              h(
                'div',
                { class: 'room-tile__top' },
                h('span', { class: 'room-tile__icon', 'aria-hidden': 'true' }, Icon(room.icon, { size: 20 })),
                h('span', { class: 'room-tile__tag' }, room.tag)
              ),
              h('span', { class: 'room-tile__name' }, room.shortName)
            );
            tileButtons.set(room.id, btn);
            return btn;
          })
        )
      );
    })
  );

  function selectRoom(room) {
    activeRoom = room;
    tileButtons.forEach((btn, id) => {
      btn.setAttribute('aria-pressed', String(id === room.id));
    });

    speechBox.update({
      text: room.text,
      highlights: room.highlights,
      meta: [
        Badge(room.title, 'accent', room.icon),
        Badge(room.tag, 'lavender')
      ]
    });

    itemsWrap.replaceChildren(
      ...room.items.map(item => h('span', { class: 'room-item-tag' }, item))
    );
  }

  selectRoom(activeRoom);

  const mapCard = Card({
    title: 'Interactive Floor Plan · Rio de Janeiro',
    subtitle: `${houseData.address} — Tap any room to explore`,
    subtitleIcon: 'mapPin',
    children: [statsGrid, blueprint, speechBox, itemsWrap]
  });

  return [mapCard, GrammarTip(houseData.grammarTip)];
}
