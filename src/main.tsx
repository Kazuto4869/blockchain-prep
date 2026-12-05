import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import '@fontsource/newsreader/latin-400.css'
import '@fontsource/newsreader/vietnamese-400.css'
import '@fontsource/newsreader/latin-500.css'
import '@fontsource/newsreader/vietnamese-500.css'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/vietnamese-400.css'
import '@fontsource/inter/latin-500.css'
import '@fontsource/inter/vietnamese-500.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/vietnamese-400.css'
import App from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(<HashRouter><App /></HashRouter>)

