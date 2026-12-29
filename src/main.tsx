import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    gm_authFailure?: () => void;
    __gmpQuotaBannerTriggered?: boolean;
  }
}

const dispatchQuotaExceeded = (message: string) => {
  if (window.__gmpQuotaBannerTriggered) return;
  window.__gmpQuotaBannerTriggered = true;
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded', { detail: { message } }));
};

const prevAuthFailure = window.gm_authFailure;
window.gm_authFailure = () => {
  dispatchQuotaExceeded('Google Maps authentication or quota check failed.');
  if (typeof prevAuthFailure === 'function') prevAuthFailure();
};

const origConsoleError = console.error.bind(console);
console.error = (...args: unknown[]) => {
  origConsoleError(...args);
  const text = args
    .map((a) => (typeof a === 'string' ? a : a instanceof Error ? a.message : ''))
    .join(' ');
  if (/OverQuotaMapError|QuotaExceededError|MapError.*quota/i.test(text)) {
    dispatchQuotaExceeded(text);
  }
};

createRoot(document.getElementById('root')!).render(<App />);
