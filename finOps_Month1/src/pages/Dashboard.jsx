import "../css/Dashboard.css";
import "../css/Sidebar.css";
import Sidebar from "../components/sidebar.jsx";
import Topbar from "../components/topbar.jsx";
export default function Dashboard({setActivePage, setInvoiceFilterFromDashboard , setInvoiceOpenIdFromDashboard}) {
  return (
    <div className="app">
     

        <div className="main">
         <div className="content">
           <div className="page-head">
            <h1 className="page-title">Dashboard</h1>
            <button className="page-filter" type="button">
              DADRIAR ▾
            </button>
           </div>

           <div className="kpi-row">
  <div className="kpi-card">
    <div className="kpi-value">1,256</div>
    <div className="kpi-meta">
      <span className="kpi-dot"></span>
      <span className="kpi-label">Total Invoices</span>
    </div>
  </div>

  <div className="kpi-card">
    <div className="kpi-value">34</div>
    <div className="kpi-meta">
      <span className="kpi-dot"></span>
      <span className="kpi-label">Pending Approval</span>
    </div>
  </div>

  <div className="kpi-card">
    <div className="kpi-value">9</div>
    <div className="kpi-meta">
      <span className="kpi-dot"></span>
      <span className="kpi-label">Overdue</span>
    </div>
  </div>

  <div className="kpi-card">
    <div className="kpi-value">402</div>
    <div className="kpi-meta">
      <span className="kpi-dot"></span>
      <span className="kpi-label">Paid This Week</span>
    </div>
  </div>
</div>

         

          

        
          
        
          

          <div className="exceptions-section">
                 <h2 className="exceptions-title">Today's Exceptions</h2>

                  <div className="exceptions-row">
                    <div className="exception-card">
                    <div className="exception-head">
                    <div className="exception-icon">📄</div>
                    <div className="exception-title">Duplicate Invoice Detected</div>
                </div>

                <div className="exception-body">
                    <div className="exception-row">
                      <span className="muted">Vendor</span>
                      <strong>Northbridge Supplies</strong>
                    </div>
                    <div className="exception-row">
                      <span className="muted">Notice</span>
                      <span>Potential duplicate invoice</span>
                    </div>

                    <button
                         className="exception-btn"
                                type="button"
                        onClick={() => {
                          setInvoiceFilterFromDashboard(null);
                          setInvoiceOpenIdFromDashboard("INV-01021");
                          setActivePage("invoices");}}
                            >
                      Review
                      </button>
                  </div>
                </div>

                    <div className="exception-card">
                      <div className="exception-card">
                    <div className="exception-head">
                    <div className="exception-icon">📄</div>
                    <div className="exception-title">Missing PO Number</div>
                </div>

                <div className="exception-body">
                    <div className="exception-row">
                      <span className="muted">Vendor:</span>
                      <strong>Atlas Freight</strong>
                    </div>
                    <div className="exception-row">
                      <span className="muted">Notice</span>
                      <span>No purchase order attached.</span>
                    </div>

                   <button
                         className="exception-btn"
                                type="button"
                        onClick={() => {
                        setInvoiceFilterFromDashboard(null);
                          setInvoiceOpenIdFromDashboard("INV-01021");
                        setActivePage("invoices");
                      }}>
                      Review
                      </button>
                 </div>
                </div>
                </div>

                 <div className="exception-card">
                      <div className="exception-card">
                    <div className="exception-head">
                    <div className="exception-icon">📄</div>
                    <div className="exception-title">Late Payment</div>
                </div>

                <div className="exception-body">
                    <div className="exception-row">
                      <span className="muted">Vendor:</span>
                      <strong>Cascade Digital</strong>
                    </div>
                    <div className="exception-row">
                      <span className="muted">Notice</span>
                      <span>Payment past due date</span>
                    </div>

                    <button
                         className="exception-btn"
                                type="button"
                        onClick={() => {
                        setInvoiceFilterFromDashboard(null);
                          setInvoiceOpenIdFromDashboard("INV-01021");
                        setActivePage("invoices");
                      }}>
                      Review
                      </button>
                 </div>
                </div>
                </div>
                  </div>
          </div>

          <div className="quicklinks-section">
              <h2 className="quicklinks-title">Quick Links</h2>

              <div className="quicklinks-row">
                <button
                className="quicklink-btn"
                type="button"
                onClick={() => {
                  setInvoiceFilterFromDashboard("Pending");
                  setActivePage("invoices");
                }}
              >
                View All Pending Invoices
              </button>



                <button
                className="quicklink-btn"
                type="button"
                onClick={() => {
                  setInvoiceFilterFromDashboard("Overdue");
                  setActivePage("invoices");
                }}
              >
                View Overdue Invoices
              </button>

                                      

              <button
                className="quicklink-btn"
                type="button"
                onClick={() => {
                  setInvoiceFilterFromDashboard(null);
                  setActivePage("invoices");
                }}
              >
                Add New Invoice
              </button>

              </div>
            </div>
        </div>
       </div>
     </div>
     
    
  );
}

