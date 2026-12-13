import { Menu, X } from "lucide-react";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [["Home", "/"], ["Explore", "/explore"], ["Saved", "/saved"], ["Create", "/create"], ["Profile", "/profile"]];

export default function Header({ authOnly = false }) {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, user } = useAuth();
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" to="/">
          <img src="/assets/3f08a3085934ffe1.svg" alt="" />
          <span>Hearth & Thyme</span>
        </Link>
        {authOnly ? <Link className="back-home" to="/">Back to home</Link> : (
          <>
            <button type="button" className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open} aria-controls="main-navigation">{open ? <X /> : <Menu />}</button>
            <nav id="main-navigation" className={open ? "main-nav open" : "main-nav"}>
              {links.map(([label, path]) => <NavLink key={path} to={path} end={path === "/"} onClick={() => setOpen(false)}>{label}</NavLink>)}
              {user?.role === "SENIOR" && <NavLink to="/admin" onClick={() => setOpen(false)}>Admin Panel</NavLink>}
              {!isAuthenticated && (
                <span className="mobile-account-actions">
                  <Link to="/login" onClick={() => setOpen(false)}>Log in</Link>
                  <Link to="/register" onClick={() => setOpen(false)}>Register</Link>
                </span>
              )}
            </nav>
            {isAuthenticated ? (
              <Link className="user-account" to="/profile">
                <img src="/assets/a95c293f7cb677dc.png" alt="" />
                <span>{user.role}</span>
              </Link>
            ) : (
              <div className="account-actions">
                <Link to="/login">Log in</Link>
                <Link className="button primary small" to="/register">Register</Link>
              </div>
            )}
          </>
        )}
      </div>
    </header>
  );
}
