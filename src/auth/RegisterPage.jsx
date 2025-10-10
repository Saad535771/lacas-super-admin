import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Logo from "../assets/LogoOrange.png";
import "./RegisterPage.css";
function RegisterPage() {
  const navigate = useNavigate();
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    acceptTerms: true,
  });
  const [showPwd, setShowPwd] = useState({ pwd: false, confirm: false });
  const [caps, setCaps] = useState({ pwd: false, confirm: false });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const pwdRef = useRef(null);

  useEffect(() => {
    setTimeout(() => nameRef.current?.focus(), 0);
  }, []);

  const isEmail = (v) => /.+@.+\..+/.test(v.trim());

  const strength = useMemo(() => {
    const v = form.password || "";
    const hasLen = v.length >= 8;
    const hasUpper = /[A-Z]/.test(v);
    const hasLower = /[a-z]/.test(v);
    const hasNum = /[0-9]/.test(v);
    const hasSym = /[^A-Za-z0-9]/.test(v);
    const checks = [hasLen, hasUpper, hasLower, hasNum, hasSym];
    const score = checks.reduce((a, b) => a + (b ? 1 : 0), 0);
    const label = ["Very weak", "Weak", "Fair", "Good", "Strong"][Math.max(0, Math.min(4, score - 1))];
    return { score, label, checks: { hasLen, hasUpper, hasLower, hasNum, hasSym } };
  }, [form.password]);

  const passwordsMatch = form.password && form.password === form.confirmPassword;

  const canSubmit =
    form.fullName.trim().length > 1 &&
    form.phoneNumber.trim().length > 0 &&
    isEmail(form.email) &&
    strength.score >= 3 &&
    passwordsMatch &&
    form.acceptTerms &&
    !loading;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setError("");
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const onKeyUpPwd = (key) => (e) => {
    setCaps((c) => ({
      ...c,
      [key]: e.getModifierState && e.getModifierState("CapsLock"),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const parts = form.fullName.trim().split(/\s+/);
    if (parts.length < 2) {
      setError("Please enter your full name (first and last name required).");
      nameRef.current?.focus();
      return;
    }

    if (!isEmail(form.email)) {
      setError("Please enter a valid email address.");
      emailRef.current?.focus();
      return;
    }

    if (!form.phoneNumber.trim()) {
      setError("Please enter your phone number.");
      return;
    }
    if (!passwordsMatch) {
      setError("Passwords do not match.");
      return;
    }

    if (strength.score < 3) {
      setError("Password is too weak. Please strengthen it.");
      pwdRef.current?.focus();
      return;
    }

    setLoading(true);
    try {
      const firstName = parts[0];
      const lastName = parts.slice(1).join(" ");
      const body = {
        firstName,
        lastName,
        email: form.email.trim(),
        password: form.password,
        phoneNumber: form.phoneNumber,
        role: "SUPER_ADMIN",
      };
      const response = await axios.post(`${API_BASE}auth/registerAdmin`, body);
      if (response.data) {
        setSuccess("Account created! Please sign in.");
        setShowPwd({ pwd: false, confirm: false });
        setForm((s) => ({ ...s, password: "", confirmPassword: "" }));

        setTimeout(() => navigate("/auth/login"), 500);
      }
    } catch (err) {
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError("Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const strengthPercent = Math.min(100, Math.max(0, (strength.score / 5) * 100));

  return (
    <>
      <div className="main-sec-register">
        <div className="rp-register" role="main">
          {/* --- Aside / Brand --- */}
          <aside
            className="rp-aside d-none d-lg-flex align-items-center justify-content-center"
            aria-hidden
          >
            <div className="rp-aside-inner text-center">
              <div className="d-flex justify-content-center align-items-center gap-4">
                <img
                  src={Logo}
                  className="img-fluid m-3"
                  width={260}
                  height={160}
                  alt="LACAS LMS logo"
                />
              </div>
              <span className="rp-badge mb-3">Create • Learn • Achieve</span>
              <h2 className="rp-gradient-text fw-semibold mb-2">
                Join the LACAS LMS
              </h2>
              <p className="rp-aside-copy">
                Set up your account to start tracking progress, accessing
                resources, and collaborating with your community.
              </p>
              <i className="rp-orb rp-orb-a" />
              <i className="rp-orb rp-orb-b" />
              <i className="rp-orb rp-orb-c" />
            </div>
          </aside>

          {/* --- Main / Form --- */}
          <div className="rp-main">
            <div className="rp-card" data-rp-animate>
              <div className="rp-card-body">
                <div className="text-center mb-3">
                  <h4 className="mb-1">Create your account</h4>
                  <p className="text-muted mb-0">
                    Sign up in a minute. It's fast and secure.
                  </p>
                </div>

                {success && (
                  <div
                    className="alert alert-success"
                    role="alert"
                    aria-live="polite"
                  >
                    {success}
                  </div>
                )}
                {error && (
                  <div
                    className="alert alert-danger"
                    role="alert"
                    aria-live="assertive"
                  >
                    {error}
                  </div>
                )}

                <form className="mb-3" onSubmit={handleSubmit} noValidate>
                  {/* ✅ 2-column (6/6) row: Name + Email */}
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label htmlFor="rp-name" className="form-label">
                        Full name
                      </label>
                      <input
                        ref={nameRef}
                        id="rp-name"
                        name="fullName"
                        type="text"
                        className="form-control form-control-sm rp-input"
                        placeholder="Ayesha Khan"
                        value={form.fullName}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="rp-email" className="form-label">
                        Email
                      </label>
                      <input
                        ref={emailRef}
                        id="rp-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        className="form-control form-control-sm rp-input"
                        placeholder="you@lacas.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="row g-3 mt-1">
                    <div className="col-12">
                      <label htmlFor="rp-phone" className="form-label">
                        Phone Number
                      </label>
                      <input
                        id="rp-phone"
                        name="phoneNumber"
                        type="tel"
                        className="form-control form-control-sm rp-input"
                        placeholder="+92 300 1234567"
                        value={form.phoneNumber}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>

                  {/* ✅ 2-column (6/6) row: Password + Confirm */}
                  <div className="row g-3 mt-1">
                    <div className="col-12 col-md-6">
                      <label htmlFor="rp-password" className="form-label">
                        Password
                      </label>
                      <div className="input-group input-group-sm rp-input">
                        <input
                          ref={pwdRef}
                          id="rp-password"
                          name="password"
                          type={showPwd.pwd ? "text" : "password"}
                          className="form-control form-control-sm"
                          placeholder="••••••••"
                          autoComplete="new-password"
                          value={form.password}
                          onChange={handleChange}
                          onKeyUp={onKeyUpPwd("pwd")}
                          required
                          aria-describedby="rp-toggle-pwd"
                        />
                        <button
                          className="input-group-text btn btn-link px-3 rp-password-toggle"
                          id="rp-toggle-pwd"
                          type="button"
                          onClick={() =>
                            setShowPwd((s) => ({ ...s, pwd: !s.pwd }))
                          }
                          aria-label={
                            showPwd.pwd ? "Hide password" : "Show password"
                          }
                        >
                          {showPwd.pwd ? "🙈" : "👁️"}
                        </button>
                      </div>
                      {caps.pwd && (
                        <div className="form-text text-warning">
                          Caps Lock is ON
                        </div>
                      )}

                      {/* Strength meter */}
                      <div
                        className="rp-strength mt-2"
                        aria-label="Password strength"
                      >
                        <div
                          className="rp-strength-bar"
                          style={{ width: `${strengthPercent}%` }}
                        />
                      </div>
                      <div className="d-flex justify-content-between small mt-1">
                        <span className="text-muted">{strength.label}</span>
                        <span className="text-muted">
                          <span
                            style={{
                              color: strength.checks.hasLen ? "green" : "red",
                            }}
                          >
                            {strength.checks.hasLen ? "✔" : "✗"}
                          </span>{" "}
                          8+ chars ·
                          <span
                            style={{
                              color: strength.checks.hasUpper ? "green" : "red",
                            }}
                          >
                            {strength.checks.hasUpper ? "✔" : "✗"}
                          </span>{" "}
                          upper ·
                          <span
                            style={{
                              color: strength.checks.hasLower ? "green" : "red",
                            }}
                          >
                            {strength.checks.hasLower ? "✔" : "✗"}
                          </span>{" "}
                          lower ·
                          <span
                            style={{
                              color: strength.checks.hasNum ? "green" : "red",
                            }}
                          >
                            {strength.checks.hasNum ? "✔" : "✗"}
                          </span>{" "}
                          number ·
                          <span
                            style={{
                              color: strength.checks.hasSym ? "green" : "red",
                            }}
                          >
                            {strength.checks.hasSym ? "✔" : "✗"}
                          </span>{" "}
                          symbol
                        </span>
                      </div>
                    </div>

                    <div className="col-12 col-md-6">
                      <label htmlFor="rp-confirm" className="form-label">
                        Confirm password
                      </label>
                      <div className="input-group input-group-sm rp-input">
                        <input
                          id="rp-confirm"
                          name="confirmPassword"
                          type={showPwd.confirm ? "text" : "password"}
                          className="form-control form-control-sm"
                          placeholder="Repeat password"
                          autoComplete="new-password"
                          value={form.confirmPassword}
                          onChange={handleChange}
                          onKeyUp={onKeyUpPwd("confirm")}
                          required
                          aria-describedby="rp-toggle-confirm"
                        />
                        <button
                          className="input-group-text btn btn-link btn-sm px-3 rp-password-toggle"
                          id="rp-toggle-confirm"
                          type="button"
                          onClick={() =>
                            setShowPwd((s) => ({ ...s, confirm: !s.confirm }))
                          }
                          aria-label={
                            showPwd.confirm
                              ? "Hide password"
                              : "Show password"
                          }
                        >
                          {showPwd.confirm ? "🙈" : "👁️"}
                        </button>
                      </div>
                      {!passwordsMatch && form.confirmPassword && (
                        <div className="form-text text-danger">
                          Passwords do not match
                        </div>
                      )}
                      {caps.confirm && (
                        <div className="form-text text-warning">
                          Caps Lock is ON
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="form-check my-3">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="rp-terms"
                      name="acceptTerms"
                      checked={form.acceptTerms}
                      onChange={handleChange}
                    />
                    <label className="form-check-label" htmlFor="rp-terms">
                      I agree to the{" "}
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        Terms
                      </a>{" "}
                      &{" "}
                      <a href="#" onClick={(e) => e.preventDefault()}>
                        Privacy Policy
                      </a>
                    </label>
                  </div>

                  <button
                    className="rounded py-2 btn-primary btn-lg w-100 rp-lift"
                    type="submit"
                    disabled={!canSubmit}
                  >
                    {loading ? (
                      <span className="d-inline-flex align-items-center gap-2">
                        <span
                          className="spinner-border spinner-border-sm"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Creating account…
                      </span>
                    ) : (
                      "Sign up"
                    )}
                  </button>
                </form>

                <div className="text-center">
                  <p className="mb-1 text-muted">Already have an account?</p>
                  <Link
                    to="/auth/login"
                    className="btn btn-outline-primary w-100"
                  >
                    Sign in
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default RegisterPage;