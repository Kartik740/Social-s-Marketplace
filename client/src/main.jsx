import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/react'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
         <ClerkProvider appearance={{variables : {colorPrimary : '#4f46e5'}}}>
            <App />
        </ClerkProvider>
        </BrowserRouter>
    </StrictMode>,
)
