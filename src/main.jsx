import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const legacyRoute = window.location.pathname === '/' && /^#\/(?!\/)/.test(window.location.hash)
if (legacyRoute) window.history.replaceState(null, '', window.location.hash.slice(1))

const app = (
  <StrictMode>
    <BrowserRouter><App /></BrowserRouter>
  </StrictMode>
)
const isIndexablePage = document.querySelector('meta[name="robots"]')?.content === 'index, follow'
if (root.hasChildNodes() && isIndexablePage && !legacyRoute && !window.location.search) hydrateRoot(root, app)
else createRoot(root).render(app)
