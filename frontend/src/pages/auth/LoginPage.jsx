import { Link } from "react-router-dom";
import {
  ArrowLeft,
  LockKeyhole,
  LogIn,
  DraftingCompass,
  Layers,
  FileCheck,
  GitBranch,
  ShieldCheck,
} from "lucide-react";

const dmsFeatures = [
  {
    icon: Layers,
    title: "Centralized Drawing Repository",
    description:
      "Store and manage engineering drawings across all construction projects.",
  },
  {
    icon: FileCheck,
    title: "Review & Approval Workflow",
    description:
      "Streamline technical reviews, verification and drawing approvals.",
  },
  {
    icon: GitBranch,
    title: "Revision & Version Control",
    description:
      "Maintain accurate drawing revisions and complete version history.",
  },
  {
    icon: ShieldCheck,
    title: "Drawing Lifecycle Tracking",
    description:
      "Track drawing status from initial submission to final release.",
  },
];

export default function LoginPage() {
  const handleLogin = (event) => {
    event.preventDefault();
    alert("Backend authentication integration pending.");
  };

  return (
    <div className="dms-auth-page">
      {/* HEADER */}
      <header className="dms-auth-header">
        <div className="dms-auth-nav">
          <Link to="/" className="dms-auth-brand">
            <div className="dms-auth-logo">
              <DraftingCompass size={26} />
            </div>

            <div>
              <strong>RPPL DMS</strong>
              <span>Drawing Management System</span>
            </div>
          </Link>

          <Link to="/" className="dms-auth-home">
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="dms-auth-main">
        {/* LEFT SIDE — DMS INFORMATION */}
        <section className="dms-auth-info">
          <div className="dms-auth-tag">
            <DraftingCompass size={15} />
            ENGINEERING DIGITAL PLATFORM
          </div>

          <h1>
            Drawing
            <br />
            <span>Management System</span>
          </h1>

          <p className="dms-auth-description">
            A centralized engineering platform for managing project
            drawings, technical reviews, approvals, revision control
            and complete document lifecycle management.
          </p>

          <div className="dms-auth-services">
            {dmsFeatures.map((feature) => {
              const FeatureIcon = feature.icon;

              return (
                <article
                  className="dms-service-item"
                  key={feature.title}
                >
                  <div className="dms-service-icon">
                    <FeatureIcon size={22} />
                  </div>

                  <div className="dms-service-content">
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* RIGHT SIDE — LOGIN CARD */}
        <section className="dms-auth-card">
          <div className="dms-auth-card-icon">
            <LockKeyhole size={26} />
          </div>

          <h2>RPPL DMS Login</h2>

          <p className="dms-auth-subtitle">
            Sign in to access the Drawing Management System.
          </p>

          <form className="dms-auth-form" onSubmit={handleLogin}>
            <label htmlFor="email">Email Address</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email address"
              autoComplete="email"
              required
            />

            <label htmlFor="password">Password</label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />

            <button type="submit" className="dms-auth-submit">
              <LogIn size={17} />
              Login
            </button>
          </form>

          <div className="dms-auth-security">
            <ShieldCheck size={16} />
            Authorized personnel only
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="dms-auth-footer">
        © RPPL DMS · Engineering Document Management
      </footer>
    </div>
  );
}