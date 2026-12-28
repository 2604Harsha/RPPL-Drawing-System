import { Link } from "react-router-dom";
import {
  ArrowRight,
  FileStack,
  ClipboardCheck,
  GitBranch,
  FolderOpen,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section id="home" className="dms-hero">
      <div className="dms-container dms-hero-grid">

        <div className="dms-hero-content">
          <span className="dms-tag">
            ENGINEERING DIGITAL PLATFORM
          </span>

          <h1>
            Drawing
            <span> Management System</span>
          </h1>

          <p>
            A centralized digital platform for managing
            engineering drawings, technical reviews,
            approvals, revisions and project documentation
            throughout the complete drawing lifecycle.
          </p>

          <div className="dms-hero-actions">
            <Link to="/login" className="dms-login-btn">
              Login to DMS
              <ArrowRight size={18} />
            </Link>

            <a href="#features" className="dms-outline-btn">
              Explore Features
            </a>
          </div>
        </div>

        <div className="dms-hero-visual">
          <div className="dms-blueprint">
            <div className="dms-blueprint-top">
              <span>RPPL / ENGINEERING</span>
              <span>DWG</span>
            </div>

            <svg
              viewBox="0 0 400 260"
              className="dms-drawing"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M45 45 H355 V215 H45 Z" />
              <path d="M55 55 H345 V205 H55 Z" />
              <path d="M165 55 V205 M255 55 V205" />
              <path d="M55 125 H165 M255 140 H345" />
              <path d="M165 95 H255" />
              <path d="M90 55 V85 H130 V55" />
              <path d="M290 205 V175 H320 V205" />
              <path d="M45 30 H355 M45 25 V40 M355 25 V40" />
              <path d="M25 45 V215 M20 45 H35 M20 215 H35" />
              <circle cx="210" cy="150" r="25" />
              <path d="M195 150 H225 M210 135 V165" />
            </svg>

            <div className="dms-blueprint-bottom">
              <span>ENGINEERING DRAWING</span>
              <span>REV 01</span>
            </div>
          </div>

          <div className="dms-mini-grid">
            <div><FileStack size={20} /> Drawings</div>
            <div><ClipboardCheck size={20} /> Approvals</div>
            <div><GitBranch size={20} /> Revisions</div>
            <div><FolderOpen size={20} /> Repository</div>
          </div>
        </div>

      </div>
    </section>
  );
}