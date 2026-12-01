// Connect the app to the real browser.

import { createApp } from './app.js?v=af4efbeeb3';
import { browserEnv } from './env.js?v=af4efbeeb3';

const app = createApp({ root: document.getElementById('app'), env: await browserEnv(window) });
app.start();

// Saves the editor itself so it opens without a connection next time.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js?v=af4efbeeb3').catch(() => {});
