import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";

export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
  const { state } = useLocation();
  const { login, register: registerAccount } = useAuth();
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (isRegister && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      if (isRegister) {
        await registerAccount({ username, email, password });
      }
      const user = await login({ login: username, password });
      navigate(state?.fromAdmin && user.role === "SENIOR" ? "/admin" : "/profile", { replace: true });
    } catch (err) {
      const { code, message, correlationId } = err.response?.data || {};
      setError([code, message, correlationId].filter(Boolean).join(" · ") || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <Layout authOnly noFooter>
      <div className="page-container auth-page">
        <section className="auth-card">
          <div className="auth-photo"><img src="/assets/8efcb57ae6f44a69.png" alt="A kitchen still life with herbs, pears and olive oil" /><div><span className="eyebrow">A PLACE AT THE TABLE</span><h3>Good food brings us together.</h3></div></div>
          <form className="auth-form" onSubmit={submit}>
            <div><span className="eyebrow">{isRegister ? "JOIN THE COMMUNITY" : "THE COMMUNITY COOKBOOK"}</span><h1>{isRegister ? "Create your account" : "Welcome back."}</h1><p>{isRegister ? "A little inspiration for every kitchen." : "Sign in to return to your community cookbook."}</p></div>
            <label className="field"><span>{isRegister ? "Username" : "Username or email"}</span><input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder={isRegister ? "aigerim" : "aigerim or you@example.com"} required autoComplete="username" /></label>
            {isRegister && <label className="field"><span>Email address</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required /></label>}
            <label className="field password-field"><span>Password</span><div><input type={visible ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} value={password} onChange={(e) => setPassword(e.target.value)} required minLength={isRegister ? 8 : undefined} /><button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? "Hide password" : "Show password"}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button></div></label>
            {isRegister && <label className="field"><span>Confirm password</span><input type={visible ? "text" : "password"} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required minLength="8" /></label>}
            {!isRegister && <Link className="text-link" to="/defense">Open the defense walkthrough</Link>}
            {error && <p className="auth-warning" role="alert">{error}</p>}
            {isRegister && <><p>Use at least 8 characters. Both passwords must match.</p><strong className="form-note">New accounts are registered as JUNIOR.</strong></>}
            <button className="button primary auth-submit" disabled={loading}>{loading ? "Please wait..." : isRegister ? "Create account →" : "Log in →"}</button>
            <p>{isRegister ? "Already have an account?" : "New here?"} <Link className="text-link" to={isRegister ? "/login" : "/register"}>{isRegister ? "Log in" : "Create an account"}</Link></p>
          </form>
        </section>
      </div>
    </Layout>
  );
}
