import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Home from "./pages/Home";
import ClientManagement from "./pages/ClientManagement";
import DummyPage from "./pages/DummyPage";
import NotFound from "./pages/NotFound";

import DashboardLayout from "./layout/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return ( 
    <Routes>
      {/* Login Page */}
      <Route path="/" element={<Login />} />

      {/* Dashboard Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* Default route redirect to client-management */}
        <Route index element={<Navigate to="client-management" replace />} />
        
        {/* Client Management Route (SS1 Default) */}
        <Route path="client-management" element={<ClientManagement />} />
        
        {/* General Admin Dashboard Route */}
        <Route path="home" element={<Home />} />

        {/* Mapped Dynamic Dummy Nodes */}
        <Route path="users" element={<DummyPage />} />
        <Route path="user-reports" element={<DummyPage />} />
        <Route path="user-kyc" element={<DummyPage />} />
        <Route path="wallet" element={<DummyPage />} />
        <Route path="redeem-codes" element={<DummyPage />} />
        <Route path="turnover-report" element={<DummyPage />} />
        
        <Route path="percentage-hierarchy" element={<DummyPage />} />
        
        <Route path="bet-history" element={<DummyPage />} />
        
        <Route path="sports-dashboard" element={<DummyPage />} />
        <Route path="sports-betting" element={<DummyPage />} />
        <Route path="market-settlement" element={<DummyPage />} />
        <Route path="fancy-settlement" element={<DummyPage />} />
        
        <Route path="deposit" element={<DummyPage />} />
        <Route path="withdraw" element={<DummyPage />} />
        <Route path="account-statement" element={<DummyPage />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}