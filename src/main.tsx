import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import './index.css'
import { LessonProvider } from './state/LessonProvider'

const root = document.getElementById('root')
if (!root) throw new Error('The #root element is missing in index.html')

createRoot(root).render(
  <StrictMode>
    <BrowserRouter>
      <LessonProvider>
        <App />
      </LessonProvider>
    </BrowserRouter>
  </StrictMode>,
)
