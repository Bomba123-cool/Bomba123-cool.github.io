import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist/wght.css'
import '@fontsource-variable/oswald/wght.css'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './barber.css'
import Barber from './Barber'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Barber />
  </StrictMode>
)
