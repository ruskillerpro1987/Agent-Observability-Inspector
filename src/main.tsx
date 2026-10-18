import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

export const ROOT_ELEMENT_ID = 'root';

export function renderApp(): boolean {
  if (typeof document === 'undefined') return false;
  const root = document.getElementById(ROOT_ELEMENT_ID);
  if (!root) return false;
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
  return true;
}

if (typeof document !== 'undefined') {
  renderApp();
}
