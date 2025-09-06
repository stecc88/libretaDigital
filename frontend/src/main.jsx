import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ToastProvider from './components/ToastProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-100 to-lime-100">
        <App />
      </div>
    </ToastProvider>
  </StrictMode>,
)
