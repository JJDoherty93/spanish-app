// ============================================================================
//  APP — bootstrap, screen routing, service-worker registration.
//
//  Simple state machine: a "route" is either a tab id ('hoy' | 'aprender' |
//  'repasar') or a unit detail ('unit:<id>'). render() draws the right screen
//  and keeps the tab bar in sync.
// ============================================================================

import { initAudio, speechSupported } from './audio.js';
import {
  renderHoy, renderAprender, renderUnit, renderRepasar, renderTabbar,
} from './ui.js';

const screen = document.getElementById('screen');
const tabbar = document.getElementById('tabbar');
const toast = document.getElementById('toast');

let route = 'hoy';

// Navigation API handed to the UI modules.
const nav = {
  go(tabId) { route = tabId; render(); window.scrollTo(0, 0); },
  openUnit(unitId) { route = 'unit:' + unitId; render(); window.scrollTo(0, 0); },
};

function activeTab() {
  if (route.startsWith('unit:')) return 'aprender';
  return route;
}

function render() {
  if (route === 'hoy') renderHoy(screen, nav);
  else if (route === 'aprender') renderAprender(screen, nav);
  else if (route === 'repasar') renderRepasar(screen, nav);
  else if (route.startsWith('unit:')) renderUnit(screen, route.slice(5), nav);
  else renderHoy(screen, nav);

  renderTabbar(tabbar, activeTab(), nav);
}

// One-off toast (used e.g. when no Spanish voice is installed on the device).
let toastTimer = null;
function showToast(msg) {
  toast.textContent = msg;
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.hidden = true; }, 5000);
}

// --- boot -------------------------------------------------------------------

initAudio(() =>
  showToast('No Spanish voice found on this device — pronunciation may sound off. You can add one in your OS voice settings.')
);
if (!speechSupported()) {
  showToast('This browser has no speech support — pronunciation buttons won’t play.');
}

render();

// Register the service worker (offline install). Needs HTTPS or localhost.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch((err) =>
      console.warn('SW registration failed:', err.message)
    );
  });
}
