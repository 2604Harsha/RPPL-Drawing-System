import { Link } from "react-router-dom";
import { LogIn, DraftingCompass } from "lucide-react";

export default function LandingHeader() {
  return (
    <header className="dms-header">
      <div className="dms-container dms-nav">
        <Link to="/" className="dms-brand">
          <div className="dms-brand-icon">
            <DraftingCompass size={30} />
          </div>

          <div>
            <strong>RPPL DMS</strong>
            <span>Drawing Management System</span>
          </div>
        </Link>

        <nav className="dms-nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#workflow">Workflow</a>
        </nav>

        <Link to="/login" className="dms-login-btn">
          <LogIn size={18} />
          Login
        </Link>
      </div>
    </header>
  );
}