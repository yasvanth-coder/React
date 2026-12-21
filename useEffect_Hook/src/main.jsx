import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
 // <StrictMode> this is used in development mode to 
 // highlight potential problems in an application. 
 // It activates additional checks and warnings for its descendants.
    <App />
  //</StrictMode>, --(runs the page twice)--
) 