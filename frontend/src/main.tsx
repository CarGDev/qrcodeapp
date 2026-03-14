import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App.tsx';
import { QrProvider } from '@src/store/qrStore';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QrProvider>
      <App />
    </QrProvider>
  </StrictMode>
);
