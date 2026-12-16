import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './styles/theme.css'
import App from './routes/App.jsx'
import { AuthProvider } from './store/AuthContext.jsx'
import ProjectContext from "./store/ProjectContext";
import ToastProvider from "./components/Toast/ToastProvider";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ToastProvider>
      <AuthProvider>
        <ProjectContext>
          <App />
        </ProjectContext>
      </AuthProvider>
    </ToastProvider>
  </StrictMode>,
)
