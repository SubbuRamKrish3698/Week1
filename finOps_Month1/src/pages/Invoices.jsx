import { useEffect, useMemo, useState } from "react";
import "../css/Invoices.css";
import InvoiceDetails from "./InvoiceDetails.jsx";
import { INVOICES } from "../Data/Invoices.js";

function pillClass(status) {
  const s = status.toLowerCase();
  if (s === "pending") return "pill pill-pending";
  if (s === "overdue") return "pill pill-overdue";
  if (s === "approved") return "pill pill-approved";
  return "pill";
}

export default function Invoices({ invoiceFilterFromDashboard,
  clearInvoiceFilterFromDashboard,
  invoiceOpenIdFromDashboard,
  clearInvoiceOpenIdFromDashboard }) {
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
  if (!invoiceFilterFromDashboard) return;

  setStatusFilter(invoiceFilterFromDashboard);  // "Pending" or "Overdue"
  clearInvoiceFilterFromDashboard?.();          // reset so it doesn't keep forcing
  setQuery("");
}, [invoiceFilterFromDashboard]);

useEffect(() => {
  if (!invoiceOpenIdFromDashboard) return;

  const found = INVOICES.find((x) => x.id === invoiceOpenIdFromDashboard);
  if (found) setSelectedInvoice(found);

  clearInvoiceOpenIdFromDashboard?.();
}, [invoiceOpenIdFromDashboard]);


  

  const filteredInvoices = useMemo(() => {
    const q = query.trim().toLowerCase();

    return INVOICES.filter((inv) => {
      const matchesQuery =
        !q ||
        inv.id.toLowerCase().includes(q) ||
        inv.vendor.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === "All" || inv.status === statusFilter;

      return matchesQuery && matchesStatus;
    });
  }, [query, statusFilter]);

  let content;

  if (selectedInvoice) {
    content = (
      <InvoiceDetails
        invoice={selectedInvoice}
        onBack={() => setSelectedInvoice(null)}
      />
    );
  } else {
    content = (
      <div className="invoices">
        {/* Page Head */}
        <div className="invoices-head">
          <div>
            <h1 className="invoices-title">Invoices</h1>
            <div className="invoices-subtitle">
              All invoices across the system <span className="caret">▾</span>
            </div>
          </div>
          <button className="invoices-action">Mock its Invoice</button>
        </div>

        {/* Filters */}
        <div className="invoices-filters">
          <input
            className="invoices-search"
            placeholder="Search by invoice ID or vendor"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select
            className="invoices-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option>All</option>
            <option>Pending</option>
            <option>Overdue</option>
            <option>Approved</option>
          </select>

          <button className="invoices-sort">Sort by Due date</button>
        </div>

        {/* Table */}
        <div className="invoices-tableWrap">
          <table className="invoices-table">
            <thead>
              <tr>
                <th>Invoice ID</th>
                <th>Vendor</th>
                <th>Amount</th>
                <th>Due Date</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {filteredInvoices.map((inv) => (
                <tr
                  key={inv.id}
                  className="invoice-row"
                  onClick={() => setSelectedInvoice(inv)}
                  style={{ cursor: "pointer" }}
                >
                  <td>{inv.id}</td>
                  <td>{inv.vendor}</td>
                  <td>
                    {inv.currency} {inv.amount.toLocaleString()}
                  </td>
                  <td>{inv.dueDate}</td>
                  <td>
                    <span className={pillClass(inv.status)}>
                      {inv.status}
                    </span>
                  </td>
                  <td
                    className="menu"
                    onClick={(e) => e.stopPropagation()}
                  >
                    ⋮
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // ✅ ONE return, always
  return content;
}

