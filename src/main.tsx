import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
// DESIGN.md type: Copernicus display -> documented open substitute Cormorant Garamond (500),
// StyreneB body -> Inter, code -> JetBrains Mono. All with the Vietnamese subset.
import '@fontsource/cormorant-garamond/latin-500.css'
import '@fontsource/cormorant-garamond/vietnamese-500.css'
import '@fontsource/cormorant-garamond/latin-600.css'
import '@fontsource/cormorant-garamond/vietnamese-600.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/vietnamese-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/vietnamese-500.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/vietnamese-400.css'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(<HashRouter><App /></HashRouter>)
