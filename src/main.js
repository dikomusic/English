import { mountMagazinePage } from './components/pages/MagazinePage.js';

const appRoot = document.getElementById('app');
if (appRoot) {
  mountMagazinePage(appRoot);
}
