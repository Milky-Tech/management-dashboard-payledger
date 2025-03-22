import React, { useEffect, useState } from "react";
import QueryBoard from "./component/QueryBoard";
import CSAdminDashboard from "./pages/CSadminDashboard";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import TransactionsPage from "./pages/Transactions";
import UsersPage from "./pages/User&AccountPage";
import FraudPrevention from "./pages/FraudPrevention";
import Report from "./pages/Report";
import Alert from "./pages/Alert";
import PageNotFound from "./pages/PageNotFound";
import { AuthProvider } from "./context/AuthContext";
import { TransactionProvider } from "./context/TransactionContext";
import { QueryProvider } from "./context/QueryContext";
import { UsersProvider } from "./context/UsersContext";

const App = () => {
  return (
    <AuthProvider>
      <UsersProvider>
        <QueryProvider>
          <TransactionProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<CSAdminDashboard />}>
                  <Route index element={<QueryBoard />} />
                  <Route path="transactions" element={<TransactionsPage />} />
                  <Route path="users" element={<UsersPage />} />
                  <Route path="caution" element={<FraudPrevention />} />
                  <Route path="reports" element={<Report />} />
                  <Route path="alerts" element={<Alert />} />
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
