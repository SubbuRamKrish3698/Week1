// export default function Topbar() {
//   return (
//   <header className="topbar">
//       <div className="topbar-left">
//         <img className="topbar-logo" src="/finopsview-logo.svg" alt="FinOpsView" />
//       </div>

     

//       <div className="topbar-right">
//         <div className="user-chip">
//           <div className="user-avatar">S</div>
//           <div className="user-name">SR</div>
//           <div className="user-caret">▾</div>
//         </div>
//       </div>
//     </header>
//   );
// }

import { useEffect, useRef, useState } from "react";
import "../css/Topbar.css";

export default function Topbar({ onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="topbar">
      {/* Left: App name */}
      <div className="topbar-left">
        
        <img className="topbar-logo" src="/finopsview-logo.svg" alt="FinOpsView" />
      </div>

      {/* Right: User */}
      <div className="topbar-right" ref={menuRef}>
        <div
          className="user-avatar"
          onClick={() => setMenuOpen((prev) => !prev)}
          title="User menu"
        >
          S
        </div>

        {menuOpen && (
          <div className="user-menu">
            <div className="user-menu-item">Profile</div>
            <div className="user-menu-item">Settings</div>

            <div className="user-menu-divider" />

            <div
              className="user-menu-item danger"
              onClick={() => {
                setMenuOpen(false);
                if (onLogout) {
                  onLogout();
                } else {
                  alert("Logout (mock)");
                }
              }}
            >
              Logout
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

