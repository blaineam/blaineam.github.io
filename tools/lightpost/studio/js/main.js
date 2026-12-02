// Connect the app to the real browser.

import { createApp } from './app.js?v=10be6cb92e';
import { browserEnv } from './env.js?v=10be6cb92e';

const app = createApp({ root: document.getElementById('app'), env: await browserEnv(window) });
app.start();

// Saves the editor itself so it opens without a connection next time.
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js?v=10be6cb92e').catch(() => {});
