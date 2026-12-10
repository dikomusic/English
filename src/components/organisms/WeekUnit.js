import { h, highlightText } from '../../utils/dom.js';
import { Badge, Button, Icon } from '../atoms/index.js';
import { Card, ChipGroup, SpeechBox, GrammarTip } from '../molecules/index.js';
import { weekData } from '../../data/week.data.js';
import { speak } from '../../utils/speech.js';

export function WeekUnit({ setActiveAudio }) {
  // 1. Dynamic Weather Card
  let currentWeather = weekData.weather[0];
  const weatherTempEl = h('span', { class: 'inline-icon-text' });
  const weatherOutfitEl = h('span', { class: 'inline-icon-text' });
  const weatherTextEl = h('p', { class: 'speech-box__text', 'aria-live': 'polite' });

  const weatherStage = h(
    'div',
    { class: `weather-stage ${currentWeather.theme}` },
    h('div', { class: 'weather-stage__top' }, weatherTempEl, weatherOutfitEl),
    weatherTextEl,
    h(
      'div',
      { class: 'speech-box__actions' },
      Button({
        label: 'Listen in English',
        icon: 'volume',
        iconSize: 16,
        size: 'sm',
        onClick: () => {
          setActiveAudio(currentWeather.text);
          speak(currentWeather.text, 0.94);
        }
      }),
      Button({
        label: 'Slow',
        icon: 'speedSlow',
        iconSize: 15,
        variant: 'secondary',
        size: 'sm',
        onClick: () => {
          setActiveAudio(currentWeather.text);
          speak(currentWeather.text, 0.68);
        }
      })
    )
  );

  const weatherChips = ChipGroup({
    label: "Pick a time of day for today's forecast",
    options: weekData.weather,
    onSelect: w => {
      currentWeather = w;
      weatherStage.className = `weather-stage ${w.theme}`;
      weatherTempEl.replaceChildren(Icon(w.icon, { size: 17 }), h('span', {}, w.temp));
      weatherOutfitEl.replaceChildren(Icon(w.outfitIcon, { size: 16 }), h('span', {}, w.outfit));
      weatherTextEl.replaceChildren(...highlightText(w.text, w.highlights));
      setActiveAudio(w.text);
    }
  });

  const weatherCard = Card({
    title: "Today's Weather Report",
    subtitle: "How's the weather today?",
    children: [weatherChips, weatherStage]
  });

  // 2. What are people doing right now?
  const rightNowSpeech = SpeechBox({ onSpeakNotify: setActiveAudio });
  const rightNowChips = ChipGroup({
    label: 'Tap someone to see what they are doing right now',
    options: weekData.rightNow,
    onSelect: person => {
      rightNowSpeech.update({
        text: person.text,
        highlights: person.highlights,
        meta: [Badge(`Live · ${person.status}`, 'accent', 'radio')]
      });
    }
  });

  const rightNowCard = Card({
    title: 'What Are People Doing Right Now?',
    subtitle: 'Present Continuous in real time',
    tinted: true,
    children: [rightNowChips, rightNowSpeech]
  });

  // 3. Weekend & Week Plans
  const plansSpeech = SpeechBox({ onSpeakNotify: setActiveAudio });
  const plansChips = ChipGroup({
    label: 'Tap a day to check our plans',
    options: weekData.plans,
    onSelect: plan => {
      plansSpeech.update({
        text: plan.text,
        highlights: plan.highlights,
        meta: [
          Badge(plan.when, 'accent', 'calendar'),
          Badge(plan.place, 'lavender', 'mapPin')
        ]
      });
    }
  });

  const plansCard = Card({
    title: 'Plans for This Week & the Weekend',
    subtitle: 'Are you doing anything special this weekend?',
    children: [plansChips, plansSpeech]
  });

  return [weatherCard, rightNowCard, plansCard, GrammarTip(weekData.grammarTip)];
}
