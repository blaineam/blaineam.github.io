// Connect the app to the real browser.

import { createApp } from './app.js?v=1682bc4206';
import { browserEnv } from './env.js?v=1682bc4206';

const app = createApp({ root: document.getElementById('app'), env: await browserEnv(window) });
app.start();

// Saves the editor itself so it opens without a connection next time.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js?v=1682bc4206').catch(() => {});
