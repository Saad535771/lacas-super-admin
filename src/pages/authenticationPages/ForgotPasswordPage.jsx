// src/components/Auth/ForgetPassword.jsx
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import LoadingBar from "react-top-loading-bar";

const ForgetPassword = () => {
  const navigate = useNavigate();
  const loadingBarRef = useRef(null);
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const [email, setEmail] = useState("");
  const [alert, setAlert] = useState({ type: "", message: "" });

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setAlert({ type: "", message: "" });
    loadingBarRef.current.continuousStart();

    try {
      const response = await axios.post(`${API_BASE_URL}auth/forgot-password`, { email });

      // ✅ Check based on API message since backend doesn't send "status" or "success"
      if (
  response.data.msg === "Email successfully sent to your email" ||
  response.data.message === "OTP sent to your email address" || response.data.success === true ||response.data.status === true
) {
  setAlert({
    type: "success",
    message: response.data.msg || response.data.message || "OTP sent successfully!",
  });

        loadingBarRef.current.complete();

        // ✅ Navigate to OTP verify screen with email
        setTimeout(() => {
          navigate("/auth/otp-verify", { state: { email } });
        }, 1000);
      } else {
        setAlert({
          type: "danger",
          message: response.data.message || "Something went wrong!",
        });
        loadingBarRef.current.complete();
      }
    } catch (error) {
      console.error("Error:", error);
      setAlert({
        type: "danger",
        message:
          error.response?.data?.message || "Server error! Please try again later.",
      });
      loadingBarRef.current.complete();
    }
  };

  return (
    <>
      <LoadingBar color="#0d6efd" ref={loadingBarRef} height={3} />
      <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light">
        <div
          className="card shadow-lg p-4 rounded-4"
          style={{ maxWidth: "400px", width: "100%" }}
        >
          <h3 className="text-center mb-3 fw-bold">Forgot Password</h3>

          <form onSubmit={handleSendOtp}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Enter your email</label>
              <input
                type="email"
                className="form-control form-control-lg"
                placeholder="example@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {alert.message && (
              <div className={`alert alert-${alert.type} py-2 text-center`}>
                {alert.message}
              </div>
            )}
            <div className='d-flex justify-content-center'>
            <button
              type="submit"
              className="btn btn-theme rounded-pill"
            >
              Send OTP
            </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default ForgetPassword;
