//------------------------------------------------------------------
//Imports
//------------------------------------------------------------------
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Toaster } from "sonner";   //import './index.css'
import App from './App.jsx'
import "./i18n"; 


//------------------------------------------------------------------
//Main Render
//------------------------------------------------------------------
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Toaster richColors closeButton/>
    <App />
  </StrictMode>,
)
//------------------------------------------------------------------