import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import { WorkspaceProvider } from "./state/workspace";
import { AuthProvider } from "./state/AuthContext";

import AppShell from "./components/AppShell";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ActiveLoans from "./pages/ActiveLoans";
import FundedLoans from "./pages/FundedLoans";
import ArchivedLoans from "./pages/ArchivedLoans";
import AddLoan from "./pages/AddLoans";
import EditLoan from "./pages/EditLoan";
import Users from "./pages/Users";
import KnowledgeBase from "./pages/KnowledgeBase";

export default function App() {
  return (
    <AuthProvider>
      <WorkspaceProvider>
        <Routes>
          {/* Public login page */}
          <Route
            path="/login"
            element={<Login />}
          />

          {/* Protected website pages */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppShell />}>
              <Route
                path="/"
                element={<Dashboard />}
              />

              <Route
                path="/active"
                element={<ActiveLoans />}
              />

              <Route
                path="/funded"
                element={<FundedLoans />}
              />

              <Route
                path="/archived"
                element={<ArchivedLoans />}
              />

              <Route
                path="/loans/new"
                element={<AddLoan />}
              />

              <Route
                path="/loans/:id/edit"
                element={<EditLoan />}
              />

              <Route
                path="/users"
                element={<Users />}
              />

              <Route
                path="/knowledge-base"
                element={<KnowledgeBase />}
              />
            </Route>
          </Route>

          <Route
            path="*"
            element={
              <Navigate
                to="/"
                replace
              />
            }
          />
        </Routes>
      </WorkspaceProvider>
    </AuthProvider>
  );
}