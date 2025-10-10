// src/components/Auth/ResetPassword.jsx
import { useState } from "react";
import axios from "axios";
import { useLocation, useNavigate, NavLink } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import Logo from "../../assets/Logo-1-Blue.png";

const ResetPassword = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const location = useLocation();
  const navigate = useNavigate();

  // 📨 Get email & otp from previous page
  const { email, otp } = location.state || {};


  const [password, setPassword] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    // 🔒 Confirm passwords match
    if (password !== confirmPass) {
      setErrorMsg("Passwords do not match!");
      return;
    }

    // 🔐 Basic password validation
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=<>?])[A-Za-z\d!@#$%^&*()_\-+=<>?]{8,}$/;
    if (!passwordRegex.test(password)) {
      setErrorMsg(
        "Password must be at least 8 characters long and include uppercase, lowercase, number, and special character."
      );
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}auth/api/reset-password`, {
        email,
        otp,
        newPassword: password,
      });

      // ✅ Move to login page when password reset success
      if (response.data?.message === "Password reset successfully") {
        setSuccessMsg("Password reset successful! Redirecting to login...");
        setTimeout(() => navigate("/auth/login"), 2000);
      } else {
        setErrorMsg(response.data.message || "Something went wrong!");
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Server error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center flex-column min-vh-100">
      <img src={Logo} className="img-fluid mb-3" width={150} alt="Logo" />
      <h4 className="text-center fw-bold mb-4">Reset Password</h4>

      <div className="card shadow rounded p-4 w-100" style={{ maxWidth: "500px" }}>
        <form onSubmit={handleReset}>
          <div className="mb-3">
            <label className="form-label fw-bold">Email</label>
            <input
              type="email"
              className="form-control form-control-lg"
              value={email}
              disabled
              readOnly
            />
          </div>

          {/* ✅ Hidden OTP (received from previous page) */}
          <input type="hidden" value={otp} />

          <div className="mb-3 position-relative">
            <label className="form-label fw-bold">New Password</label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control form-control-lg"
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span
                className="input-group-text"
                style={{ cursor: "pointer" }}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </span>
            </div>
          </div>

          <div className="mb-3 position-relative">
            <label className="form-label fw-bold">Confirm Password</label>
            <div className="input-group">
              <input
                type={showConfirm ? "text" : "password"}
                className="form-control form-control-lg"
                placeholder="Confirm password"
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                required
              />
              <span
                className="input-group-text"
                style={{ cursor: "pointer" }}
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? <EyeOff /> : <Eye />}
              </span>
            </div>
          </div>

          {errorMsg && <div className="alert alert-danger py-2 text-center">{errorMsg}</div>}
          {successMsg && <div className="alert alert-success py-2 text-center">{successMsg}</div>}

          <button
            type="submit"
            className="btn btn-primary w-100 btn-lg rounded-3"
            disabled={loading}
          >
            {loading ? "Resetting..." : "Reset Password"}
          </button>

          <NavLink to="/auth/login" className="btn btn-link mt-3 text-center w-100">
            Back to Login
          </NavLink>
        </form>
      </div>
    </div>
  );
};

export default ResetPassword;
