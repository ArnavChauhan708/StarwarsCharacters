import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

export const server = import.meta.env.VITE_BACKEND_URL;
createRoot(document.getElementById('root')).render(
    <App />
)
