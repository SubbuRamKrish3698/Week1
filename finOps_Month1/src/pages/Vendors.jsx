import { useMemo, useState } from "react";
import "../css/Vendors.css";
import { VENDORS } from "../Data/Vendors.js";

function riskPill(risk) {
  const r = (risk || "").toLowerCase();
  if (r === "high") return "vpill vpill-high";
  if (r === "medium") return "vpill vpill-medium";
  if (r === "low") return "vpill vpill-low";
  return "vpill";
}

function statusPill(status) {
  const s = (status || "").toLowerCase();
  if (s === "active") return "vpill vpill-active";
  if (s === "on hold") return "vpill vpill-hold";
  return "vpill";
}

export default function Vendors() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All");
  const [risk, setRisk] = useState("All");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();

    return VENDORS.filter((v) => {
      const matchesQuery =
        !q ||
        v.name.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.email.toLowerCase().includes(q);

      const matchesStatus = status === "All" || v.status === status;
      const matchesRisk = risk === "All" || v.risk === risk;

      return matchesQuery && matchesStatus && matchesRisk;
    });
  }, [query, status, risk]);

  return (
    <div className="vendors">
      {/* 1) Page Head */}
      <div className="vendors-head">
        <div>
          <h1 className="vendors-title">Vendors</h1>
          <div className="vendors-subtitle">Vendor master data</div>
        </div>

        <button className="vendors-action">Add Vendor</button>
      </div>

      {/* 2) Filter Bar */}
      <div className="vendors-filters">
        <input
          className="vendors-search"
          placeholder="Search by name, category, email"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <select
          className="vendors-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option>All</option>
          <option>Active</option>
          <option>On Hold</option>
        </select>

        <select
          className="vendors-select"
          value={risk}
          onChange={(e) => setRisk(e.target.value)}
        >
          <option>All</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <button className="vendors-sort">Sort by Overdue</button>
      </div>

      {/* 3) Table */}
      <div className="vendors-tableWrap">
        <table className="vendors-table">
          <thead>
            <tr>
              <th>Vendor</th>
              <th>Category</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Risk</th>
              <th>Invoices</th>
              <th>Overdue</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {rows.map((v) => (
              <tr key={v.id} className="vendors-row">
                <td>
                  <div className="vname">{v.name}</div>
                  <div className="vid">{v.id}</div>
                </td>
                <td>{v.category}</td>
                <td>
                  <div className="vcontact">{v.email}</div>
                  <div className="vsub">{v.phone}</div>
                </td>
                <td>
                  <span className={statusPill(v.status)}>{v.status}</span>
                </td>
                <td>
                  <span className={riskPill(v.risk)}>{v.risk}</span>
                </td>
                <td>{v.totalInvoices}</td>
                <td>{v.overdueInvoices}</td>
                <td className="vmenu">⋮</td>
              </tr>
            ))}

            {rows.length === 0 && (
              <tr>
                <td colSpan={8} style={{ textAlign: "center", padding: 18 }}>
                  No vendors found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 4) Pagination (UI only for now) */}
      <div className="vendors-pagination">
        <button className="vpageBtn">1</button>
        <button className="vpageBtn">2</button>
        <button className="vpageBtn">Next ▸</button>
      </div>
    </div>
  );
}
