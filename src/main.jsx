import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Tell the preloader we're ready once fonts are in and the first frame has painted.
window.__plTarget?.(70);
Promise.all([
  document.fonts?.ready ?? Promise.resolve(),
  new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
]).then(() => window.__plTarget?.(100));
