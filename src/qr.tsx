import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QRCodeGenerator } from './components/QRCodeGenerator.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main className="mx-auto w-full max-w-md px-4 py-8 sm:py-12">
      <QRCodeGenerator />
    </main>
  </StrictMode>,
);
