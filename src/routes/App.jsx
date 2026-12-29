import { lazy, Suspense } from 'react'
import LoginDiv from '../pages/login/LoginDiv'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from '../pages/DashBoard/DashBoard'
import MainLayout from '../layout/MainLayout'
import ApiRunner from '../pages/ApiRunner/ApiRunner'
import ApiList from '../pages/ApiList/ApiList'
import RunHistory from '../pages/RunHistory/RunHistory'
import SignUpPage from '../pages/signup/SignUpPage'
import ErDiagramList from '../pages/ErDiagrams/ErDiagramList'

// The ER editor (with its canvas library) loads only when opened.
const ErEditor = lazy(() => import('../pages/ErEditor/ErEditor'))

function App() {


  return (

<BrowserRouter>
    <Routes>
        {/* Login page */}
        <Route path="/login" element={<LoginDiv />} />
        <Route path="/signup" element={<SignUpPage />} />

        {/* Dashboard and other pages with sidebar */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/erdiagram" element={<ErDiagramList />} />
          <Route
            path="/erdiagram/new"
            element={
              <Suspense fallback={<p style={{ padding: 40, color: 'var(--muted)' }}>Loading the editor…</p>}>
                <ErEditor />
              </Suspense>
            }
          />
          <Route path="/apirunner" element={<ApiList />} />
          <Route path="/apirunner/new" element={<ApiRunner />} />
          <Route path="/apirunner/:apiId" element={<ApiRunner />} />
          <Route path="/apirunner/:apiId/history" element={<RunHistory />} />
        </Route>

        {/* Default page */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        
      </Routes>
</BrowserRouter>
  )
}

export default App

