import { useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  LogOut,
  X,
} from "lucide-react";



export default function LogoutButton({ onLogout }) {
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      sessionStorage.removeItem("token");
      sessionStorage.removeItem("user");
    }

    setOpen(false);
    navigate("/login", { replace: true });
  };

  return (
    <>
      <button
        type="button"
        className="dms-logout-button"
        onClick={() => setOpen(true)}
      >
        <LogOut size={18} />
        Logout
      </button>

      {open && (
        <div
          className="dms-logout-overlay"
          onClick={() => setOpen(false)}
        >
          <div
            className="dms-logout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="dms-logout-close"
              aria-label="Close"
              onClick={() => setOpen(false)}
            >
              <X size={19} />
            </button>

            <div className="dms-logout-icon">
              <LogOut size={26} />
            </div>

            <h2 id="logout-title">
              Confirm Logout
            </h2>

            <p>
              Are you sure you want to logout from
              the RPPL Drawing Management System?
            </p>

            <div className="dms-logout-actions">
              <button
                className="dms-logout-cancel"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>

              <button
                className="dms-logout-confirm"
                onClick={handleLogout}
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}