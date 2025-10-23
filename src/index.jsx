
import 'resetcss'

import '/src/utils/scss/index.scss'

import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <App />
)
