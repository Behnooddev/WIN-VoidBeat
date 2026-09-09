// Copyright © 2026 Behnood Shafiei
// All rights reserved.

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@voidbeat/ui/theme/tokens.css';
import './styles/global.css';
import { App } from './App.js';

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element not found.');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
