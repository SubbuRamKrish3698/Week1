import { useMemo } from "react";
import "../css/Reports.css";
import { INVOICES } from "../Data/Invoices.js";

export default function Reports() {
  const stats = useMemo(() => {
    let total = INVOICES.length;
    let pending = 0;
    let overdue = 0;
    let approved = 0;

    let totalAmount = 0;
    let overdueAmount = 0;

    const vendorSpend = {};

    INVOICES.forEach((inv) => {
      totalAmount += inv.amount;

      if (inv.status === "Pending") pending++;
      if (inv.status === "Overdue") {
        overdue++;
        overdueAmount += inv.amount;
      }
      if (inv.status === "Approved") approved++;

      vendorSpend[inv.vendor] =
        (vendorSpend[inv.vendor] || 0) + inv.amount;
    });

    const topVendors = Object.entries(vendorSpend)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);

    return {
      total,
      pending,
      overdue,
      approved,
      totalAmount,
      overdueAmount,
      topVendors,
    };
  }, []);

  return (
    <div className="reports">
      <h1 className="reports-title">Reports</h1>
      <p className="reports-subtitle">
        Financial insights derived from invoices
      </p>

      {/* KPI Cards */}
      <div className="reports-kpis">
        <Kpi label="Total Invoices" value={stats.total} />
        <Kpi label="Pending" value={stats.pending} />
        <Kpi label="Overdue" value={stats.overdue} />
        <Kpi label="Approved" value={stats.approved} />
      </div>

      {/* Spend Summary */}
      <div className="reports-section">
        <h2>Spend Overview</h2>

        <div className="reports-cards">
          <ReportCard
            label="Total Spend"
            value={`€ ${stats.totalAmount.toLocaleString()}`}
          />
          <ReportCard
            label="Overdue Amount"
            value={`€ ${stats.overdueAmount.toLocaleString()}`}
            danger
          />
        </div>
      </div>

      {/* Vendor Concentration */}
      <div className="reports-section">
        <h2>Top Vendors by Spend</h2>

        <table className="reports-table">
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Spend</th>
            </tr>
          </thead>
          <tbody>
            {stats.topVendors.map(([vendor, amount]) => (
              <tr key={vendor}>
                <td>{vendor}</td>
                <td>€ {amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* Small components */

function Kpi({ label, value }) {
  return (
    <div className="kpi">
      <div className="kpi-value">{value}</div>
      <div className="kpi-label">{label}</div>
    </div>
  );
}

function ReportCard({ label, value, danger }) {
  return (
    <div className={`report-card ${danger ? "danger" : ""}`}>
      <div className="report-label">{label}</div>
      <div className="report-value">{value}</div>
    </div>
  );
}
