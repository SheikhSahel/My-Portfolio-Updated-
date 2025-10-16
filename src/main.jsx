import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { router } from './Routes/Router.jsx'
import Aos from 'aos'
import 'aos/dist/aos.css' // important: import AOS CSS!




function App() {
  useEffect(() => {
    Aos.init({ duration: 1000, once: true })
  }, [])

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #18181B 0%, #23272F 100%)',
        minHeight: '100vh',
        color: '#F3F4F6',
      }}
    >
      <RouterProvider router={router} />
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
