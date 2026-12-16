import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './styles/theme.css'
import App from './routes/App.jsx'
import { AuthProvider } from './store/AuthContext.jsx'
import ProjectContext from "./store/ProjectContext";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ProjectContext>
      <App />
      </ProjectContext>
    </AuthProvider>
  </StrictMode>,
)
