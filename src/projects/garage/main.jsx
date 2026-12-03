import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist/wght.css'
// Archivo with its width axis: extra wide + italic gives the logo-style headings
import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/archivo/standard-italic.css'
import './garage.css'
import Garage from './Garage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Garage />
  </StrictMode>
)
