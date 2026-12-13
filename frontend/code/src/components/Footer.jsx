import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <div>
          <Link className="brand footer-brand" to="/"><img src="/assets/468300317a2b89a9.svg" alt="" /><span>Hearth & Thyme</span></Link>
          <small>© 2026 Hearth & Thyme</small>
        </div>
        <div className="footer-links">
          <div><Link to="/explore">Explore</Link><Link to="/saved">Saved</Link><Link to="/create">Create</Link></div>
          <small>© Pinterest · Instagram</small>
        </div>
      </div>
    </footer>
  );
}
