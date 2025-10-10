// src/components/Auth/OtpVerification.jsx
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import Logo from "../../assets/LogoOrange.png";

const OtpVerification = () => {
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email;

  const [otp, setOtp] = useState(Array(6).fill(""));
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const inputsRef = useRef([]);

  // 🔁 Auto submit when all digits filled
  useEffect(() => {
    const otpCode = otp.join("");
    if (otpCode.length === 6 && otp.every((digit) => digit !== "")) {
      handleSubmit();
    }
  }, [otp]);

  const handleChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      if (value && index < 5) {
        inputsRef.current[index + 1].focus();
      } else if (!value && index > 0) {
        inputsRef.current[index - 1].focus();
      }
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const otpCode = otp.join("");

    if (otpCode.length < 6) {
      setErrorMsg("Please enter all 6 digits.");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const response = await axios.post(`${API_BASE_URL}auth/api/verify-otp`, {
        email,
        otp: otpCode,
      });

      // ✅ Match correct API response
      if (response.data.verified === true || response.data.message === "OTP verified successfully") {
        navigate("/auth/reset-password", { state: { email, otp: otpCode } });
      } else {
        setErrorMsg(response.data.message || "Invalid OTP!");
      }
    } catch (error) {
      setErrorMsg(error.response?.data?.message || "Server error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="min-vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg, #f9fafb, #eaf2ff, #d6e4ff)",
      }}
    >
      <div
        className="card shadow-lg p-4 rounded-4 text-center"
        style={{
          width: "100%",
          maxWidth: "420px",
          border: "none",
          transition: "0.3s",
        }}
      >
        <div className="d-flex justify-content-center mb-3">
          <img src={Logo} alt="Logo" style={{ width: "90px" }} />
        </div>

        <h4 className="fw-bold text-primary mb-2">OTP Verification</h4>
        <p className="text-muted mb-4">
          We’ve sent a 6-digit verification code to <strong>{email}</strong>
        </p>

        <form onSubmit={handleSubmit}>
          <div className="d-flex justify-content-between mb-4">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputsRef.current[index] = el)}
                id={`otp-${index}`}
                type="text"
                className="form-control text-center shadow-sm border rounded-3"
                style={{
                  width: "48px",
                  height: "55px",
                  fontSize: "22px",
                  fontWeight: "600",
                  color: "#202e5a",
                }}
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
              />
            ))}
          </div>

          {errorMsg && (
            <div className="alert alert-danger py-2 mb-3">{errorMsg}</div>
          )}

          <button
            type="submit"
            className="btn btn-primary w-100 py-2 fw-semibold rounded-3"
            disabled={loading}
            style={{
              transition: "0.3s",
              backgroundColor: "#202e5a",
              border: "none",
            }}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <p className="text-muted mt-3 small">
          Didn’t receive the code?{" "}
          <span
            className="text-primary fw-semibold"
            role="button"
            onClick={() => window.location.reload()}
          >
            Resend OTP
          </span>
        </p>
      </div>
    </section>
  );
};

export default OtpVerification;
