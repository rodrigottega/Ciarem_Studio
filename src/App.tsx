import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import { Toaster } from "@/components/ui/toaster"

import Login from "@/pages/Login"
import Onboarding from "@/pages/Onboarding"
import OnboardingSuccess from "@/pages/OnboardingSuccess"
import Dashboard from "@/pages/app/Dashboard"
import MiniPage from "@/pages/app/MiniPage"
import Contacts from "@/pages/app/Contacts"
import Properties from "@/pages/app/Properties"
import Settings from "@/pages/app/Settings"
import AppLayout from "@/components/AppLayout"
import PublicMiniPage from "@/pages/PublicMiniPage"

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/onboarding/success" element={<OnboardingSuccess />} />
        
        <Route path="/app" element={<AppLayout />}>
          <Route index element={<Navigate to="/app/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="mini-page" element={<MiniPage />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="properties" element={<Properties />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="/p/:agentId" element={<PublicMiniPage />} />
      </Routes>
      <Toaster />
    </Router>
  )
}
