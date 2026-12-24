import '@fontsource-variable/unbounded'
import '@fontsource-variable/inter'
import './styles/index.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './app/App'
import { match } from './i18n'

const root = document.getElementById('root')!
const app = <App url={location.pathname} />
// Static pages are hydrated. Any other case (development, unknown address) is rendered from scratch.
const page = document.querySelector<HTMLElement>('.app')?.dataset.page
const r = match(location.pathname)
if (page && page === r.name && document.documentElement.lang === r.lang) hydrateRoot(root, app)
else { root.textContent = ''; createRoot(root).render(app) }
