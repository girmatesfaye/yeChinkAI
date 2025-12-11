import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { DashboardLayout } from "./layouts/DashboardLayout";
import { CreateMessage } from "./pages/dashboard/CreateMessage";
import { History } from "./pages/dashboard/History";
import { Wallet } from "./pages/dashboard/Wallet";
import { Settings } from "./pages/dashboard/Settings";

import { PaymentSuccess } from "./pages/dashboard/PaymentSuccess";
import { PublicCardLayout } from "./layouts/PublicCardLayout";
import { ViewMessage } from "./pages/public/ViewMessage";
import { Login } from "./pages/auth/Login";
import { Register } from "./pages/auth/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route path="create" element={<CreateMessage />} />
          <Route path="history" element={<History />} />
          <Route path="wallet" element={<Wallet />} />
          <Route path="settings" element={<Settings />} />

          <Route path="success" element={<PaymentSuccess />} />
        </Route>

        <Route path="/msg" element={<PublicCardLayout />}>
          <Route path=":id" element={<ViewMessage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
