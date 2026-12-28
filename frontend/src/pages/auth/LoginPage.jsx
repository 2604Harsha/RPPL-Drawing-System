import { useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowLeft,
  ArrowRight,
  DraftingCompass,
  LockKeyhole,
  LogIn,
  ShieldCheck,
  BriefcaseBusiness,
  ClipboardList,
  PencilRuler,
  Users,
  Layers,
  FileCheck,
  GitBranch,
  Eye,
  EyeOff,
  KeyRound,
} from "lucide-react";

import rithwikLogo from "../../assets/images/Rithwik_logo.jpg"

const roles = [
  {
    id: "service_admin",
    name: "Service Admin",
    description: "Manage users, roles and system settings.",
    icon: ShieldCheck,
  },
  {
    id: "client",
    name: "Client",
    description: "View drawings and approval status.",
    icon: BriefcaseBusiness,
  },
  {
    id: "coordinator",
    name: "Coordinator",
    description: "Coordinate submissions and assignments.",
    icon: ClipboardList,
  },
  {
    id: "designer",
    name: "Designer",
    description: "Submit drawings and manage revisions.",
    icon: PencilRuler,
  },
  {
    id: "manager",
    name: "Manager",
    description: "Review and monitor drawing workflows.",
    icon: Users,
  },
];

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleRoleSelect = (role) => {
    setSelectedRole(role);
    setEmail("");
    setPassword("");
    setMessage("");
    setShowPassword(false);
  };

  const handleBackToRoles = () => {
    setSelectedRole(null);
    setEmail("");
    setPassword("");
    setMessage("");
    setShowPassword(false);
  };

  const handleLogin = async (event) => {
    event.preventDefault();

    setMessage("");

    if (!selectedRole) {
      setMessage("Please select a role.");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/v1/auth/login",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            email: email.trim().toLowerCase(),
            password: password,
            role: selectedRole.id,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          typeof data.detail === "string"
            ? data.detail
            : "Login failed. Check your credentials."
        );

        return;
      }

      if (!data.access_token || !data.user) {
        setMessage("Unexpected backend response.");
        return;
      }

      sessionStorage.setItem(
        "dms_access_token",
        data.access_token
      );

      sessionStorage.setItem(
        "dms_user",
        JSON.stringify(data.user)
      );

      setMessage("Login successful.");

      window.location.href =
        `/dashboard/${data.user.role}`;

    } catch (error) {
      console.error("Login request failed:", error);

      setMessage(
        "Unable to connect to the backend. Check the server and API URL."
      );
    }
  };

  return (
    <div className="dms-auth-page">

      {/* HEADER */}

      <header className="dms-auth-header">
        <div className="dms-auth-header-inner">

          <Link to="/" className="dms-auth-brand">
            <div className="dms-auth-logo">
              <DraftingCompass size={25} />
            </div>

            <div>
              <strong>RPPL DMS</strong>
              <span>Drawing Management System</span>
            </div>
          </Link>

          {/* ADDED: Rithwik logo in the middle */}
          <div className="dms-center-logo-wrap">
            <img
              src={rithwikLogo}
              alt="Rithwik - Design | Engineering | Construction | Development"
              className="dms-center-logo"
            />
          </div>

          <Link to="/" className="dms-auth-home">
            <ArrowLeft size={16} />
            Back to Home
          </Link>

        </div>
      </header>

      {/* MAIN CONTENT */}

      <main className="dms-auth-main">

        {/* LEFT SIDE INFORMATION */}

        <section className="dms-auth-info">

          <div className="dms-auth-badge">
            <DraftingCompass size={15} />
            ENGINEERING DIGITAL PLATFORM
          </div>

          <h1>
            Drawing
            <span>Management System</span>
          </h1>

          <p className="dms-auth-description">
            A centralized engineering platform for drawing
            submission, technical review, approval,
            revision management and project lifecycle
            tracking.
          </p>

          <div className="dms-auth-features">

            <div className="dms-auth-feature">
              <Layers size={20} />
              <div>
                <strong>Centralized Repository</strong>
                <span>
                  Manage engineering drawings in one place.
                </span>
              </div>
            </div>

            <div className="dms-auth-feature">
              <FileCheck size={20} />
              <div>
                <strong>Review & Approval</strong>
                <span>
                  Streamline technical review workflows.
                </span>
              </div>
            </div>

            <div className="dms-auth-feature">
              <GitBranch size={20} />
              <div>
                <strong>Revision Tracking</strong>
                <span>
                  Maintain drawing versions and history.
                </span>
              </div>
            </div>

          </div>

        </section>

        {/* RIGHT SIDE AUTHENTICATION CARD */}

        <section className="dms-auth-card">

          {!selectedRole ? (

            <>
              <div className="dms-auth-card-icon">
                <Users size={26} />
              </div>

              <h2>Select Login Role</h2>

              <p className="dms-auth-subtitle">
                Choose your role to access RPPL DMS.
              </p>

              <div className="dms-role-list">

                {roles.map((role) => {
                  const RoleIcon = role.icon;

                  return (
                    <button
                      key={role.id}
                      type="button"
                      className="dms-role-option"
                      onClick={() => handleRoleSelect(role)}
                    >
                      <div className="dms-role-icon">
                        <RoleIcon size={21} />
                      </div>

                      <div className="dms-role-text">
                        <strong>{role.name}</strong>
                        <span>{role.description}</span>
                      </div>

                      <ArrowRight
                        size={17}
                        className="dms-role-arrow"
                      />
                    </button>
                  );
                })}

              </div>
            </>

          ) : (

            <>
              <button
                type="button"
                className="dms-auth-back"
                onClick={handleBackToRoles}
              >
                <ArrowLeft size={16} />
                Change Role
              </button>

              <div className="dms-auth-card-icon">
                <LockKeyhole size={26} />
              </div>

              <h2>{selectedRole.name} Login</h2>

              <p className="dms-auth-subtitle">
                Sign in to your {selectedRole.name} workspace.
              </p>

              <form
                className="dms-auth-form"
                onSubmit={handleLogin}
              >

                {/* EMAIL */}

                <label htmlFor="email">
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  autoComplete="username"
                  required
                />

                {/* PASSWORD */}

                <label htmlFor="password">
                  Password
                </label>

                <div className="dms-auth-password-wrapper">

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    autoComplete="current-password"
                    required
                  />

                  <button
                    type="button"
                    className="dms-auth-password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>

                </div>

                {/* FORGOT PASSWORD */}

                <div className="dms-forgot-password">

                  <Link
                    to="/forgot-password"
                    state={{ role: selectedRole.id }}
                    className="dms-forgot-link"
                  >
                    <KeyRound size={15} />
                    Forgot Password?
                  </Link>

                </div>

                {/* LOGIN BUTTON */}

                <button
                  type="submit"
                  className="dms-auth-submit"
                >
                  <LogIn size={17} />
                  Login
                </button>

                {message && (
                  <p
                    role="status"
                    className="dms-auth-message"
                  >
                    {message}
                  </p>
                )}

              </form>
            </>

          )}

          <div className="dms-auth-card-footer">
            <ShieldCheck size={15} />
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