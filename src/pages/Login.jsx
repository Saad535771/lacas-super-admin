import { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/authSlice";
import Logo from "../assets/LogoBlue.png";
const routeByRole = (role) => {
  switch (role) {
    case "SUPER_ADMIN":
      return "/";
  }
};
export default function LoginPage(){
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user, loading, error, success } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: true,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [capsLock, setCapsLock] = useState(false);
  const emailRef = useRef(null);
useEffect(() => {
  const remembered = localStorage.getItem("remembered_email");
  if (remembered)
    setFormData((s) => ({ ...s, email: remembered }));
  if (user && success) {
    navigate(routeByRole(user.role), { replace: true });
  }
}, [user, success, navigate]); 
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email: formData.email, password: formData.password }));
    if (formData.rememberMe) {
      localStorage.setItem("remembered_email", formData.email);
    } else {
      localStorage.removeItem("remembered_email");
    }
  };
  const onKeyUpPassword = (e) =>
    setCapsLock(e.getModifierState && e.getModifierState("CapsLock"));

  return (
    <div className="lp-login" role="main">
      <aside className="lp-aside d-none d-lg-flex align-items-center justify-content-center">
        <div className="lp-aside-inner text-center">
          <img src={Logo} alt="Logo" width={250} className="mb-3" />
          <h2>Welcome to LACAS LMS</h2>
          <p>Sign in to continue your journey.</p>
        </div>
      </aside>
      <div className="lp-main">
        <div className="lp-card">
          <div className="lp-card-body">
            <div className="text-center mb-4">
              <h4>Login</h4>
              <p className="text-muted">Sign in to your account</p>
            </div>

            {success && (
              <div className="alert alert-success" role="alert">
                {success}
              </div>
            )}
            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  ref={emailRef}
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="you@lacas.com"
                  required
                />
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center">
                  <label className="form-label mb-0">Password</label>
                  <Link
                    to="/auth/forgot-password"
                    className="small text-muted text-decoration-none"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <div className="input-group">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    onKeyUp={onKeyUpPassword}
                    className="form-control"
                    placeholder="••••••••"
                    required
                  />
                  <button
                    type="button"
                    className="input-group-text"
                    onClick={() => setShowPassword((s) => !s)}
                  >
                    {showPassword ? "🙈" : "👁️"}
                  </button>
                </div>
                {capsLock && (
                  <small className="text-warning fw-bold">Caps Lock is ON</small>
                )}
              </div>

              <div className="form-check mb-3">
                <input
                  type="checkbox"
                  id="rememberMe"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="form-check-input"
                />
                <label htmlFor="rememberMe" className="form-check-label">
                  Remember me
                </label>
              </div>

              <button
                className="btn btn-theme w-100 py-2"
                type="submit"
                disabled={loading}
              >
                {loading ? (
                  <span className="spinner-border spinner-border-sm" />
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
