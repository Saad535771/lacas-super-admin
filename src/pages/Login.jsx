// src/pages/LoginPage.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext"; // ✅ correct import
import Logo from "../assets/LogoBlue.png";

// Role ke hisaab se route decide karna
const routeByRole = (role) => {
  switch (role) {
    case "super-admin":
      return "/";
    default:
      return "/";
  }
};

export default function LoginPage() {
  const { login } = useAuth(); // ✅ useAuth se login function
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({ email: "", password: "", rememberMe: true });
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [cooldownUntil, setCooldownUntil] = useState(0);

  const emailRef = useRef(null);
  const pwdRef = useRef(null);

  useEffect(() => {
    const remembered = localStorage.getItem("remembered_email");
    if (remembered) setFormData((s) => ({ ...s, email: remembered }));

    const until = Number(localStorage.getItem("login_cooldown_until") || 0);
    setCooldownUntil(until);

    setTimeout(() => emailRef.current?.focus(), 0);
  }, []);

  const isEmail = (v) => /.+@.+\..+/.test(v.trim());
  const canSubmit =
    formData.email.trim().length > 3 &&
    formData.password.trim().length >= 3 &&
    !loading &&
    Date.now() >= cooldownUntil;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setError("");
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!isEmail(formData.email)) {
      setError("Please enter a valid email address.");
      emailRef.current?.focus();
      return;
    }
    if (Date.now() < cooldownUntil) return;

    setLoading(true);
    try {
      // ✅ AuthContext se login call
      const result = await login(formData.email, formData.password);

      if (result.success) {
        if (formData.rememberMe) {
          localStorage.setItem("remembered_email", result.user.email);
        } else {
          localStorage.removeItem("remembered_email");
        }

        localStorage.removeItem("login_failures");
        localStorage.removeItem("login_cooldown_until");

        setSuccess("Greetings!");

        // Redirect
        const from = location.state?.from;
        if (from && typeof from === "string") {
          navigate(from, { replace: true });
        } else {
          navigate(routeByRole(result.user.role), { replace: true });
        }
      } else {
        // invalid login
        const prev = (() => {
          try {
            return JSON.parse(localStorage.getItem("login_failures") || "{}");
          } catch {
            return {};
          }
        })();
        const nextCount = (prev.count || 0) + 1;
        let until = 0;
        if (nextCount >= 5) {
          until = Date.now() + 30_000; // 30s lockout
          localStorage.setItem("login_cooldown_until", String(until));
          setCooldownUntil(until);
        }
        localStorage.setItem("login_failures", JSON.stringify({ count: nextCount, until }));
        setError(
          nextCount >= 5
            ? "Too many attempts. Please wait 30s and try again."
            : "Invalid email or password"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const onKeyUpPassword = (e) =>
    setCapsLock(e.getModifierState && e.getModifierState("CapsLock"));

  const timeLeft = Math.max(0, Math.ceil((cooldownUntil - Date.now()) / 1000));

  return (
    <div className="lp-login" role="main">
      <aside
        className="lp-aside d-none d-lg-flex align-items-center justify-content-center"
        aria-hidden>
        <div className="lp-aside-inner">
          <div className="d-flex justify-content-center align-items-center gap-4">
            <img src={Logo} className="img-fluid m-3" width={280} height={180} alt="" />
          </div>
          <span className="lp-badge mb-3" data-testid="lp-badge">
            Secure • Fast • Delightful
          </span>
          <h2 className="lp-gradient-text fw-semibold mb-2">Welcome to LACAS LMS</h2>
          <p className="text-dark">
            Sign in to continue your journey. Your progress syncs everywhere.
          </p>
          <i className="lp-orb lp-orb-a" />
          <i className="lp-orb lp-orb-b" />
          <i className="lp-orb lp-orb-c" />
        </div>
      </aside>

      {/* --- Main / Form --- */}
      <div className="lp-main">
        <div className="lp-card" data-lp-animate>
          <div className="lp-card-body">
            <div className="text-center mb-4">
              <h4 className="mb-1">Welcome LACAS LMS</h4>
              <p className="text-muted mb-0">Sign in to your account</p>
            </div>

            {success && (
              <div className="alert alert-success" role="alert" aria-live="polite">
                {success}
              </div>
            )}
            {error && (
              <div className="alert alert-danger" role="alert" aria-live="assertive">
                {error}
              </div>
            )}

            <form className="mb-3" onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label htmlFor="lp-email" className="form-label">
                  Email
                </label>
                <input
                  ref={emailRef}
                  id="lp-email"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  className="form-control form-control-lg lp-input"
                  placeholder="you@lacas.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-2">
                <div className="d-flex justify-content-between align-items-center">
                  <label htmlFor="lp-password" className="form-label mb-0">
                    Password
                  </label>
                  <Link
                    to="/auth/forgot-password"
                    className="small text-decoration-none text-muted my-2">
                    Forgot Password?
                  </Link>
                </div>
                <div className="input-group input-group-lg lp-input">
                  <input
                    ref={pwdRef}
                    id="lp-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    className="form-control"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleChange}
                    onKeyUp={onKeyUpPassword}
                    required
                    aria-describedby="lp-toggle-password"
                  />
                  <button
                    className="input-group-text btn-theme px-3 lp-password-toggle"
                    id="lp-toggle-password"
                    type="button"
                    onMouseDown={() => setShowPassword(true)}
                    onMouseUp={() => setShowPassword(false)}
                    onMouseLeave={() => setShowPassword(false)}
                    onClick={() => setShowPassword((s) => !s)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                {capsLock && (
                  <div>
                    <small className="form-text text-warning fw-bold">
                      Caps Lock is ON
                    </small>
                  </div>
                )}
              </div>
              <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="form-check">
                  <input
                    className="mx-2 my-2"
                    type="checkbox"
                    id="lp-remember"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="lp-remember">
                    Remember me
                  </label>
                </div>
              </div>
              <button
                className="rounded py-2 btn-theme w-100 lp-lift"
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
                    Signing in…
                  </span>
                ) : Date.now() < cooldownUntil ? (
                  `Please wait ${timeLeft}s…`
                ) : (
                  "Sign in"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
