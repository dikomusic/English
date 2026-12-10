import { h } from '../../utils/dom.js';
import { UNITS } from '../../config/units.config.js';
import { showbizData } from '../../data/showbiz.data.js';
import { fashionData } from '../../data/fashion.data.js';
import { familyData } from '../../data/family.data.js';
import { houseData } from '../../data/house.data.js';
import { weekData } from '../../data/week.data.js';
import { stop } from '../../utils/speech.js';
import { getUnlockedKeys } from '../../utils/store.js';
import { AudioBar } from '../molecules/index.js';
import {
  Header,
  BottomNav,
  Footer,
  openMagazineModal,
  ShowbizUnit,
  FashionUnit,
  FamilyUnit,
  DreamHouseUnit,
  WeekUnit
} from '../organisms/index.js';
import { MagazineShell } from '../templates/MagazineShell.js';
import { UnitTemplate } from '../templates/UnitTemplate.js';

const UNIT_VIEWS = {
  u5: { component: ShowbizUnit, intro: showbizData.intro },
  u6: { component: FashionUnit, intro: fashionData.intro },
  u7: { component: FamilyUnit, intro: familyData.intro },
  u8: { component: DreamHouseUnit, intro: houseData.intro },
  u9: { component: WeekUnit, intro: weekData.intro }
};

export function mountMagazinePage(rootEl) {
  let activeAudioText = '';

  const setActiveAudio = text => {
    if (text) activeAudioText = text;
  };

  const mainEl = h('main', { class: 'mag-main', id: 'main-content' });
  const header = Header({
    totalUnits: UNITS.length,
    onOpenCover: () => openMagazineModal(1)
  });

  const bottomNav = BottomNav({
    units: UNITS,
    onSelect: unitId => {
      if (window.location.hash !== `#${unitId}`) {
        window.location.hash = unitId;
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  });

  const audioBar = AudioBar({ getText: () => activeAudioText });
  const footer = Footer();

  function getCurrentUnitIndex() {
    const hash = window.location.hash.replace('#', '');
    const idx = UNITS.findIndex(u => u.id === hash);
    return idx >= 0 ? idx : 0;
  }

  function applyTheme(unit) {
    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--accent', unit.accent);
    rootStyle.setProperty('--accent-soft', unit.accentSoft);
    rootStyle.setProperty('--accent-dark', unit.accentDark);
  }

  function renderUnit() {
    stop();
    const index = getCurrentUnitIndex();
    const unit = UNITS[index];
    const viewDef = UNIT_VIEWS[unit.id];

    applyTheme(unit);
    bottomNav.setActive(unit.id);

    activeAudioText = viewDef.intro;
    const contentNodes = viewDef.component({ setActiveAudio });

    mainEl.replaceChildren(
      UnitTemplate({
        unit,
        introText: viewDef.intro,
        contentNodes,
        onOpenPage: pageNum => openMagazineModal(pageNum),
        setActiveAudio
      })
    );

    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  // Mobile swipe left/right between units
  let startX = 0;
  let startY = 0;
  mainEl.addEventListener('touchstart', e => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, { passive: true });

  mainEl.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - startX;
    const dy = e.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 85 || Math.abs(dx) < 2 * Math.abs(dy)) return;
    const nextIdx = getCurrentUnitIndex() + (dx < 0 ? 1 : -1);
    if (UNITS[nextIdx]) {
      window.location.hash = UNITS[nextIdx].id;
    }
  }, { passive: true });

  window.addEventListener('hashchange', renderUnit);
  window.addEventListener('keyschange', () => {
    const unlocked = getUnlockedKeys();
    header.updateProgress(unlocked.length);
    bottomNav.syncKeys(unlocked);
  });

  rootEl.replaceChildren(
    MagazineShell({ header, main: mainEl, footer, audioBar, bottomNav })
  );

  renderUnit();
}
