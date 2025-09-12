import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Create_advertise from './Create_advertise';




createRoot(document.getElementById('root')).render(
  <StrictMode>
      {/* <App/> */}
    <Create_advertise/>
  </StrictMode>,
)
