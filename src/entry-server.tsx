import { renderToString } from 'react-dom/server'
import { App } from './app/App'

export { allRoutes, metaFor, urlOf } from './lib/meta'
export { src } from './components/Pic'
export const render = (url: string) => renderToString(<App url={url} />)
