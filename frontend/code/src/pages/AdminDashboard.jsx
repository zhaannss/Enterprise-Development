import { CheckCircle2 } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import StatusLabel from "../components/StatusLabel";
import UnauthorizedMessage from "../components/UnauthorizedMessage";
import { useAuth } from "../context/AuthContext";
import { useRecipes } from "../context/RecipeContext";
import { recipeApi } from "../services/api";

const sections = {
  dashboard: "Dashboard",
  pending: "Pending Approvals",
  published: "Published Recipes",
};

export default function AdminDashboard() {
  const { user } = useAuth();

  if (!user) {
    return <Layout><UnauthorizedMessage action="access the moderation dashboard" loginState={{ fromAdmin: true }} /></Layout>;
  }

  if (user.role !== "SENIOR") {
    return (
      <Layout>
        <div className="page-container">
          <h1>Admin panel</h1>
          <p role="alert">403 · The admin panel is available to seniors only.</p>
          <Link className="text-link" to="/profile">Back to profile</Link>
        </div>
      </Layout>
    );
  }

  return <Moderation />;
}

function Moderation() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { approveRecipe } = useRecipes();
  const [view, setView] = useState("pending");
  const [page, setPage] = useState(0);
  const [revision, setRevision] = useState(0);
  const [lists, setLists] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [approving, setApproving] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    Promise.all([
      recipeApi.pending({ page: view === "pending" ? page : 0, size: view === "pending" ? 20 : 1 }, controller.signal),
      recipeApi.list({ page: view === "published" ? page : 0, size: view === "published" ? 20 : 1 }, controller.signal),
    ])
      .then(([pending, published]) => setLists({ pending: pending.data, published: published.data }))
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.response?.data?.message || "Could not load moderation.");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [view, page, revision]);

  const list = lists?.[view];

  function openSection(section) {
    if (section === view) return;
    setLoading(true);
    setActionError("");
    setView(section);
    setPage(0);
  }

  function changePage(next) {
    setLoading(true);
    setPage(next);
  }

  async function approve(id) {
    setApproving(id);
    setActionError("");
    try {
      await approveRecipe(id);
      setLoading(true);
      if (page > 0 && list.content.length === 1) setPage(page - 1);
      setRevision((current) => current + 1);
    } catch (err) {
      setActionError(err.response?.data?.message || "Could not approve this recipe.");
    } finally {
      setApproving(null);
    }
  }

  function signOut() {
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <Layout>
      <div className="admin-main">
        <aside className="admin-sidebar" aria-label="Moderation navigation">
          <h2>Moderation</h2>
          {Object.entries(sections).map(([section, label]) => (
            <button key={section} type="button" className={view === section ? "active" : ""}
              aria-pressed={view === section} disabled={Boolean(approving)} onClick={() => openSection(section)}>
              {label}
            </button>
          ))}
          <button type="button" onClick={signOut}>Log out</button>
        </aside>
        <div className="admin-content">
          <h1>{sections[view]}</h1>
          {loading && <p role="status">Loading moderation…</p>}
          {error && <p className="auth-warning" role="alert">{error}</p>}
          {actionError && <p className="auth-warning" role="alert">{actionError}</p>}
          {!loading && !error && view === "dashboard" && lists && (
            <div className="stats">
              <div className="stat"><strong>{lists.pending.totalElements}</strong><small>Pending approvals</small></div>
              <div className="stat"><strong>{lists.published.totalElements}</strong><small>Published recipes</small></div>
            </div>
          )}
          {!loading && !error && list && (
            <section className="panel approval-panel" aria-label={sections[view]}>
              {list.content.length > 0 ? (
                <>
                  <div className="approval-head"><span>Recipe</span><span>Author</span><span>Created</span><span>Status</span><span>Action</span></div>
                  {list.content.map((recipe) => (
                    <div className="approval-row" key={recipe.id}>
                      <div>
                        <img src={recipe.mainImageUrl || "/assets/e00a24a9f00867db.png"} alt="" />
                        <Link to={`/recipe/${recipe.id}`}>{recipe.title}</Link>
                      </div>
                      <span className="approval-author">{recipe.author?.username || "Unknown author"}</span>
                      <span className="approval-date">{recipe.createdAt ? new Date(recipe.createdAt).toLocaleDateString() : "—"}</span>
                      <StatusLabel status={recipe.status} />
                      {view === "pending" ? (
                        <button type="button" className="button primary small" disabled={Boolean(approving)} onClick={() => approve(recipe.id)}>
                          <CheckCircle2 size={15} /> {approving === recipe.id ? "Approving…" : "Approve"}
                        </button>
                      ) : <Link className="text-link" to={`/recipe/${recipe.id}`}>View recipe</Link>}
                    </div>
                  ))}
                </>
              ) : <p>{view === "pending" ? "No recipes are awaiting approval." : "No recipes have been published."}</p>}
              {list.totalPages > 1 && (
                <div className="action-row">
                  <button type="button" className="button outline small" disabled={page === 0 || Boolean(approving)} onClick={() => changePage(page - 1)}>Previous</button>
                  <span>Page {page + 1} of {list.totalPages}</span>
                  <button type="button" className="button outline small" disabled={page + 1 >= list.totalPages || Boolean(approving)} onClick={() => changePage(page + 1)}>Next</button>
                </div>
              )}
            </section>
          )}
        </div>
      </div>
    </Layout>
  );
}
