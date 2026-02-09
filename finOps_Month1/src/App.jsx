import { useEffect, useMemo, useState } from "react";
import "./App.css";

import Sidebar from "./components/sidebar.jsx";
import Topbar from "./components/topbar.jsx";

// Pages
import Dashboard from "./pages/Dashboard.jsx";
import Invoices from "./pages/Invoices.jsx";

import Vendors from "./pages/Vendors.jsx";
import Reports from "./pages/Reports.jsx";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // simple page switch (no routing yet)
  const [activePage, setActivePage] = useState("dashboard");

  const [invoiceFilterFromDashboard, setInvoiceFilterFromDashboard] = useState(null);
  const [invoiceOpenIdFromDashboard, setInvoiceOpenIdFromDashboard] = useState(null);


  // 1) LOGIN VIEW (renders first)
  if (!isLoggedIn) {
    return (
      <div className="login-page">
        <div className="login-left">
          <div className="login-brand">
            <div className="login-mark">◆</div>
            <div className="login-name">FinOpsView</div>
          </div>

          <h1 className="login-hero">
            Finance Operations,
            <br />
            without the noise.
          </h1>

          <p className="login-sub">
            Track invoices, exceptions, vendors, and approvals in one internal platform.
          </p>
        </div>

        <div className="login-right">
          <div className="login-card">
            <h2 className="login-title">Sign in</h2>
            <p className="login-hint">Use your company credentials.</p>

            <label className="field">
              <span>Email</span>
              <input type="email" placeholder="name@company.com" />
            </label>

            <label className="field">
              <span>Password</span>
              <input type="password" placeholder="••••••••" />
            </label>

            <button
              className="login-btn"
              type="button"
              onClick={() => setIsLoggedIn(true)}
            >
              Sign in
            </button>

            <div className="login-foot">
              <a href="#" className="login-link">Forgot password?</a>
              <span className="dot">•</span>
              <a href="#" className="login-link">Need access?</a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  


  // 2) APP SHELL VIEW (after login)
  const renderPage = () => {
    switch (activePage) {
      case "invoices":
        return (
    <Invoices
      invoiceFilterFromDashboard={invoiceFilterFromDashboard}
      clearInvoiceFilterFromDashboard={() => setInvoiceFilterFromDashboard(null)}
      invoiceOpenIdFromDashboard={invoiceOpenIdFromDashboard}
      clearInvoiceOpenIdFromDashboard={() => setInvoiceOpenIdFromDashboard(null)}
    />
  );
      case "invoiceDetails":
        return <InvoiceDetails />;
      case "vendors":
        return <Vendors />;
      case "reports":
        return <Reports />;
      case "dashboard":
        return (
    <Dashboard
      setActivePage={setActivePage}
      setInvoiceFilterFromDashboard={setInvoiceFilterFromDashboard}
       setInvoiceOpenIdFromDashboard={setInvoiceOpenIdFromDashboard}
    />
  );
    }
  };

  return (
    <div className="app">
       <Topbar onLogout={() => setIsLoggedIn(false)} />


      <div className="body">
        {/* pass page setter so sidebar can change pages */}
        <Sidebar activePage={activePage} setActivePage={setActivePage} />

        <div className="main">
          <div className="content">
            {renderPage()}
          </div>
        </div>
      </div>
      </div>
    
  );
}



