import {
  Routes,
  Route,
  Navigate,
} from "react-router";

import { WorkspaceProvider } from "./state/workspace";

import AppShell from "./components/AppShell";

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
    <WorkspaceProvider>
      <Routes>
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

          <Route
            path="*"
            element={
              <Navigate
                to="/"
                replace
              />
            }
          />
        </Route>
      </Routes>
    </WorkspaceProvider>
  );
}