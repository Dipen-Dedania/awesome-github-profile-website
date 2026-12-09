import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { getPathForView, getViewFromPath } from './pages.js';

// Keep links shared by the former GitHub Pages 404 redirect working.
if (window.location.search.startsWith('?/')) {
  const [route, ...query] = window.location.search.slice(2).split('&');
  const view = getViewFromPath(import.meta.env.BASE_URL + route);
  if (view) {
    const search = query.length ? '?' + query.join('&').replaceAll('~and~', '&') : '';
    window.history.replaceState(null, '', getPathForView(view) + search + window.location.hash);
  }
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
