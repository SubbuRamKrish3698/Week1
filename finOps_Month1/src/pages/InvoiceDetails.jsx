import "../css/InvoiceDetails.css";
import "../css/Invoices.css"; // for pill styles

function pillClass(status) {
  const s = (status || "").toLowerCase();
  if (s === "pending") return "pill pill-pending";
  if (s === "overdue") return "pill pill-overdue";
  if (s === "approved") return "pill pill-approved";
  return "pill";
}

export default function InvoiceDetails({ invoice, onBack }) {
  if (!invoice) {
    return (
      <div className="invoiceDetails">
        <button className="invBack" onClick={onBack}>
          ← Back to Invoices
        </button>
        <p style={{ marginTop: 12 }}>No invoice selected.</p>
      </div>
    );
  }

  const lineItems = invoice.lineItems || [];
  const subtotal = lineItems.reduce((s, x) => s + (x.total || 0), 0);
  const tax = Math.round(subtotal * 0.12);
  const grandTotal = subtotal + tax;

  return (
    <div className="invoiceDetails">
      {/* Header */}
      <div className="invoiceDetails-head">
        <button className="invBack" onClick={onBack}>
          ← Back to Invoices
        </button>

        <div className="invoiceDetails-titleWrap">
          <h1 className="invoiceDetails-title">{invoice.id}</h1>
          <span className={pillClass(invoice.status)}>{invoice.status}</span>
        </div>

        <div className="invoiceDetails-actions">
          <button className="invoices-sort">Download PDF</button>
          <button className="invoices-action">Mark as Paid</button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="invoiceDetails-cards">
        <InfoCard label="Vendor" value={invoice.vendor} />
        <InfoCard
          label="Amount"
          value={`${invoice.currency} ${Number(invoice.amount).toLocaleString()}`}
        />
        <InfoCard label="Due Date" value={invoice.dueDate} />
        <InfoCard label="PO Number" value={invoice.po || "—"} />
      </div>

      {/* Body */}
      <div className="invoiceDetails-grid">
        <div className="invoiceDetails-left">
          <div className="panel">
            <div className="panel-title">Invoice Overview</div>
            <div className="kv">
              <div className="kv-row">
                <span>Issue Date</span>
                <b>{invoice.issueDate}</b>
              </div>
              <div className="kv-row">
                <span>Payment Terms</span>
                <b>{invoice.paymentTerms || "—"}</b>
              </div>
              <div className="kv-row">
                <span>Category</span>
                <b>{invoice.category || "—"}</b>
              </div>
              <div className="kv-row">
                <span>Department</span>
                <b>{invoice.department || "—"}</b>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-title">Line Items</div>

            <table className="lineItems">
              <thead>
                <tr>
                  <th>Description</th>
                  <th style={{ textAlign: "right" }}>Qty</th>
                  <th style={{ textAlign: "right" }}>Unit</th>
                  <th style={{ textAlign: "right" }}>Total</th>
                </tr>
              </thead>
              <tbody>
                {lineItems.map((it, idx) => (
                  <tr key={idx}>
                    <td>{it.desc}</td>
                    <td style={{ textAlign: "right" }}>{it.qty}</td>
                    <td style={{ textAlign: "right" }}>
                      {invoice.currency} {Number(it.unit).toLocaleString()}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      {invoice.currency} {Number(it.total).toLocaleString()}
                    </td>
                  </tr>
                ))}
                {lineItems.length === 0 && (
                  <tr>
                    <td colSpan={4} style={{ padding: 14, opacity: 0.7 }}>
                      No line items available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            <div className="totals">
              <div className="totals-row">
                <span>Subtotal</span>
                <b>
                  {invoice.currency} {subtotal.toLocaleString()}
                </b>
              </div>
              <div className="totals-row">
                <span>Tax (12%)</span>
                <b>
                  {invoice.currency} {tax.toLocaleString()}
                </b>
              </div>
              <div className="totals-row grand">
                <span>Total</span>
                <b>
                  {invoice.currency} {grandTotal.toLocaleString()}
                </b>
              </div>
            </div>
          </div>
        </div>

        <div className="invoiceDetails-right">
          <div className="panel">
            <div className="panel-title">Exceptions</div>
            <div className="chipRow">
              {!invoice.po && <span className="chip warn">Missing PO</span>}
              {invoice.status === "Overdue" && (
                <span className="chip warn">Late Payment</span>
              )}
              <span className="chip neutral">Mock Mode</span>
            </div>
            <p className="panel-note">{invoice.notes || "No notes."}</p>
          </div>

          <div className="panel">
            <div className="panel-title">Approval Timeline</div>
            <ul className="timeline">
              <li className="done">Submitted</li>
              <li className="active">Pending Approval</li>
              <li>Approved</li>
              <li>Paid</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="infoCard">
      <div className="infoLabel">{label}</div>
      <div className="infoValue">{value}</div>
    </div>
  );
}
