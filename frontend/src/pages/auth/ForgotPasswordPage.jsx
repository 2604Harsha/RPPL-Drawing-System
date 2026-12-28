import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  ArrowLeft,
  Send,
  LoaderCircle,
  ShieldCheck,
  KeyRound,
  BadgeCheck,
  LockKeyhole,
  Building2,
  CheckCircle2,
} from "lucide-react";

import { requestPasswordReset } from "../../services/authService";
import "../../styles/auth.css";

const recoverySteps = [
  {
    number: "01",
    icon: Mail,
    title: "Enter Registered Email",
    description: "Provide your registered company email address.",
  },
  {
    number: "02",
    icon: BadgeCheck,
    title: "Open Reset Link",
    description: "Click the password reset link sent to your email.",
  },
  {
    number: "03",
    icon: KeyRound,
    title: "Create New Password",
    description: "Set a new password for your DMS account.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Access Your Workspace",
    description: "Login again using your updated credentials.",
  },
];

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = await requestPasswordReset({ email });

      setSuccessMessage(
        data.message ||
          "If an account with that email exists, a password reset link has been sent."
      );
      setSubmitted(true);
      setEmail("");
    } catch (err) {
      setError(
        err.message || "Unable to process the request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dms-recovery-page">
      {/* Animated Blueprint Background */}
      <div className="dms-recovery-grid" aria-hidden="true" />
      <div className="dms-recovery-orbit orbit-one" />
      <div className="dms-recovery-orbit orbit-two" />

      <div className="dms-recovery-layout">
        {/* LEFT SIDE INFORMATION */}
        <section className="dms-recovery-info">
          <div className="dms-recovery-brand">
            <div className="dms-recovery-brand-icon">
              <Building2 size={28} />
            </div>

            <div>
              <strong>RPPL DMS</strong>
              <span>Drawing Management System</span>
            </div>
          </div>

          <div className="dms-recovery-eyebrow">
            <ShieldCheck size={16} />
            ACCOUNT RECOVERY
          </div>

          <h1 className="dms-recovery-heading">
            Forgot your
            <span> password?</span>
          </h1>

          <p className="dms-recovery-intro">
            Recover access to your RPPL Drawing Management
            System account using your registered company
            email address.
          </p>

          <div className="dms-recovery-steps">
            {recoverySteps.map((step) => {
              const StepIcon = step.icon;

              return (
                <div className="dms-recovery-step" key={step.number}>
                  <div className="dms-step-icon">
                    <StepIcon size={21} />
                  </div>

                  <div className="dms-step-content">
                    <span className="dms-step-number">
                      STEP {step.number}
                    </span>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="dms-recovery-note">
            <ShieldCheck size={22} />
            <span>
              Use your registered company email to recover your account.
            </span>
          </div>
        </section>

        {/* RIGHT SIDE FORM CARD */}
        <section className="dms-recovery-card">
          <Link to="/login" className="dms-recovery-back">
            <ArrowLeft size={17} />
            Back to Login
          </Link>

          {submitted ? (
            <>
              <div className="dms-recovery-icon">
                <CheckCircle2 size={30} />
              </div>

              <h2>Check Your Email</h2>

              <p className="dms-recovery-description">
                {successMessage}
              </p>

              <Link
                to="/login"
                className="dms-recovery-submit"
                style={{ textDecoration: "none", display: "inline-flex", justifyContent: "center", alignItems: "center", gap: "8px" }}
              >
                <ArrowLeft size={18} />
                Back to Login
              </Link>
            </>
          ) : (
            <>
              <div className="dms-recovery-icon">
                <Mail size={30} />
              </div>

              <h2>Forgot Password</h2>

              <p className="dms-recovery-description">
                Enter your registered company email address
                to receive a password reset link.
              </p>

              <form onSubmit={handleSubmit}>
                <label htmlFor="recovery-email">
                  Registered Email
                </label>

                <div className="dms-recovery-input-wrap">
                  <Mail size={18} />

                  <input
                    id="recovery-email"
                    type="email"
                    placeholder="name@rithwikprojects.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>

                {error && (
                  <div className="dms-recovery-error" role="alert">
                    {error}
                  </div>
                )}

                <button
                  className="dms-recovery-submit"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? (
                    <LoaderCircle className="dms-spin" size={19} />
                  ) : (
                    <Send size={19} />
                  )}

                  {loading ? "Sending..." : "Send Reset Link"}
                </button>
              </form>
            </>
          )}

          <div className="dms-recovery-card-footer">
            <LockKeyhole size={16} />
            <span>RPPL DMS Account Recovery</span>
          </div>
        </section>
      </div>
    </div>
  );
}