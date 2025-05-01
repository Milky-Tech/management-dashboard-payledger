import React from "react";
import "./index.css";
import QueryBoard from "./component/QueryBoard";
import CSAdminDashboard from "./pages/CSadminLayout";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import TransactionsPage from "./pages/TransactionPage/Transactions";
import UsersPage from "./pages/User&AccountPage";
import FraudPrevention from "./pages/FraudPrevention";
import Report from "./pages/Report";
import PageNotFound from "./pages/PageNotFound";
import { AuthProvider } from "./context/AuthContext";
import { TransactionProvider } from "./context/TransactionContext";
import { QueryProvider } from "./context/QueryContext";
import { UsersProvider } from "./context/UsersContext";
import Dashboard from "./pages/Dashboard/Dashboard";
import Settings from "./pages/Settings";
import HoverDropdown from "./pages/Resolution";
import ScrollToTop from "./component/ScrollToTop";
import Support from "./pages/Support";

const App = () => {
  return (
    <AuthProvider>
      <UsersProvider>
        <QueryProvider>
          <TransactionProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                <Route path="/" element={<CSAdminDashboard />}>
                  <Route index element={<Dashboard />} />
                  <Route path="transactions" element={<TransactionsPage />} />
                  <Route path="users" element={<UsersPage />} />
                  <Route path="support" element={<Support />}>
                    <Route index element={<QueryBoard />} />
                    <Route path="cs" element={<TransactionsPage />} />
                    <Route path="ts" element={""} />
                  </Route>
                  <Route path="caution" element={<FraudPrevention />} />
                  <Route path="reports" element={<Report />} />
                  <Route path="resolve" element={<HoverDropdown />} />
                  <Route path="settings" element={<Settings />} />
                </Route>
                <Route path="*" element={<PageNotFound />} />
              </Routes>
            </BrowserRouter>
          </TransactionProvider>
        </QueryProvider>
      </UsersProvider>
    </AuthProvider>
  );
};

export default App;
