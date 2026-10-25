import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './routes/App.jsx'
import { AuthProvider } from './store/AuthContext.jsx'
import  ProjectContext, { ProjectList } from "./store/ProjectContext";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <ProjectContext>
      <App />
      </ProjectContext>
    </AuthProvider>
  </StrictMode>,
)
