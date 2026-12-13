import { LockKeyhole } from "lucide-react";
import { Link } from "react-router-dom";

export default function UnauthorizedMessage({
  action = "continue",
  title,
  description = "You need to be logged in to use this feature.",
  loginState,
}) {
  return (
    <section className="unauthorized-message">
      <LockKeyhole size={34} />
      <span className="eyebrow">ERROR 401 · UNAUTHORIZED</span>
      <h1>{title || `Sign in to ${action}`}</h1>
      <p>{description}</p>
      <div className="action-row">
        <Link className="button primary" to="/login" state={loginState}>Log in</Link>
        <Link className="button outline" to="/register">Create account</Link>
      </div>
    </section>
  );
}
