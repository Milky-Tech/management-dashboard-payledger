import React, { useState } from "react";
import queryData from "./data";
import QueryBoard from "./component/QueryBoard";
import CSAdminDashboard from "./pages/CSadminDashboard";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import TransactionsPage from "./pages/Transactions";
import UsersPage from "./pages/User&AccountPage";
import FraudPrevention from "./pages/FraudPrevention";
import Report from "./pages/Report";
import Alert from "./pages/Alert";
import PageNotFound from "./pages/PageNotFound";

const App = () => {
  const [columns, setColumns] = useState(queryData);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CSAdminDashboard />}>
          <Route
            index
            element={<QueryBoard columns={columns} setColumns={setColumns} />}
          />
          <Route path="transactions" element={<TransactionsPage />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="caution" element={<FraudPrevention />} />
          <Route path="reports" element={<Report />} />
          <Route path="alerts" element={<Alert />} />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
