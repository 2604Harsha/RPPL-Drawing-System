import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

import {
  LockKeyhole,
  Eye,
  EyeOff,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import { resetPassword } from "../../services/authService";
import "../../styles/auth.css";

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const email = searchParams.get("email") || "";
  const resetToken = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      await resetPassword({
        token: resetToken,
        new_password: password,
        confirm_password: confirmPassword,
      });

      setSuccess(true);
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(
        err.message || "Password reset failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (!email || !resetToken) {
    return (
      <div className="dms-recovery-page">
        <div className="dms-recovery-card">
          <h1>Reset Password</h1>
          <p>
            Invalid or incomplete reset link. Please request a new password
            reset link.
          </p>

          <Link to="/forgot-password">
            Request Password Reset
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="dms-recovery-page">
      <div className="dms-recovery-card">
        {success ? (
          <>
            <div className="dms-recovery-icon">
              <CheckCircle2 size={30} />
            </div>

            <h1>Password Updated</h1>

            <p>
              Your password has been reset successfully.
              You can now log in with your new password.
            </p>

            <button
              className="dms-recovery-submit"
              onClick={() => navigate("/login")}
            >
              Back to Login
            </button>
          </>
        ) : (
          <>
            <div className="dms-recovery-icon">
              <LockKeyhole size={28} />
            </div>

            <h1>Reset Password</h1>

            <p>
              Enter and confirm your new password for <strong>{email}</strong>.
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="new-password">New Password</label>

              <div className="dms-password-field">
                <input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter new password"
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <label htmlFor="confirm-password">Confirm Password</label>

              <div className="dms-password-field">
                <input
                  id="confirm-password"
                  type={showConfirm ? "text" : "password"}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  autoComplete="new-password"
                  required
                />

                <button
                  type="button"
                  aria-label="Toggle confirm password visibility"
                  onClick={() => setShowConfirm(!showConfirm)}
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {error && (
                <div className="dms-recovery-error" role="alert">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="dms-recovery-submit"
                disabled={loading}
              >
                {loading && (
                  <LoaderCircle className="dms-spin" size={18} />
                )}

                {loading ? "Updating..." : "Reset Password"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}