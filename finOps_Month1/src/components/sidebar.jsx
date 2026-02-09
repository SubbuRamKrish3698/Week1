export default function Sidebar({ activePage, setActivePage }) {
  const items = [
    { key: "dashboard", label: "Dashboard" },
    { key: "invoices", label: "Invoices" },
    { key: "vendors", label: "Vendors" },
    { key: "reports", label: "Reports" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-mark">◆</span>
        <span className="brand-text">FinOpsView</span>
      </div>

      <nav className="sidebar-nav">
        {items.map((item) => {
          const isActive = activePage === item.key;
          return (
            <button
              key={item.key}
              className={`sidebar-item ${isActive ? "active" : ""}`}
              onClick={() => setActivePage(item.key)}
              type="button"
            >
              <span className="sidebar-icon" aria-hidden="true">▦</span>
              <span className="sidebar-label">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
