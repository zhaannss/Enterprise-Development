import { CheckCircle2, XCircle } from "lucide-react";
import { useRecipes } from "../context/RecipeContext";
import StatusLabel from "../components/StatusLabel";
import { useEffect, useState } from "react";
import { recipeApi } from "../services/api";
import { useAuth } from "../context/AuthContext";
import UnauthorizedMessage from "../components/UnauthorizedMessage";
import Layout from "../components/Layout";

export default function AdminDashboard() {
  const { user, isAuthenticated } = useAuth();
  const [pending, setPending] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!isAuthenticated || user?.role !== "SENIOR") return;
    recipeApi.pending({ size: 100 })
      .then((response) => setPending((response.data.content || response.data).map((recipe) => ({
        ...recipe,
        image: recipe.mainImageUrl || "/assets/e00a24a9f00867db.png",
        author: recipe.author?.email || recipe.author?.username || "Community cook",
      }))))
      .catch((err) => setError(err.response?.data?.message || "Could not load moderation queue"));
  }, [isAuthenticated, user]);
  const approveRecipe = async (id) => {
    await recipeApi.approve(id);
    setPending((current) => current.filter((recipe) => recipe.id !== id));
  };
  if (!isAuthenticated || user?.role !== "SENIOR") return <Layout><UnauthorizedMessage action="access the moderation dashboard" /></Layout>;
  return (
    <div className="admin-page">
      <header className="site-header"><div className="nav-shell"><a className="brand" href="/"><img src="/assets/3f08a3085934ffe1.svg" alt="" /><span>Hearth & Thyme</span></a><div className="account-actions"><strong className="eyebrow">SENIOR</strong><a href="/">Log out</a></div></div></header>
      <main className="admin-main">
        <aside className="admin-sidebar"><span className="eyebrow">WORKSPACE</span><h2>Moderation</h2><hr /><button>Dashboard</button><button className="active">Pending Approvals</button><button>Published Recipes</button><button>Log out</button></aside>
        <div className="admin-content">
          <span className="eyebrow">SENIOR WORKSPACE / RECIPE MODERATION</span><h1>Approval dashboard</h1><p>Review community submissions and publish recipes when they’re ready.</p>
          {error && <p className="auth-warning" role="alert">{error}</p>}
          <div className="stats"><Stat n={pending.length} label="Pending approval" active /><Stat n={pending.length} label="Current queue" /><Stat n={0} label="Published recipes" /><Stat n={0} label="Rejected recipes" /></div>
          <section className="panel approval-panel"><div className="section-title-row"><div><span className="eyebrow">REVIEW QUEUE</span><h2>Pending approvals</h2></div><StatusLabel status="MODERATION" /></div>
            <div className="approval-head"><span>Recipe</span><span>Author</span><span>Submitted</span><span>Status</span><span>Action</span></div>
            {pending.map((recipe) => <div className="approval-row" key={recipe.id}><div><img src={recipe.image} alt="" /><strong>{recipe.title}</strong></div><span>{recipe.author.toLowerCase().replace(" ", ".")}@example.com</span><span>12 Dec 2026</span><StatusLabel status={recipe.status} /><div className="approval-actions"><button className="button primary small" onClick={() => approveRecipe(recipe.id)}><CheckCircle2 size={15} /> Approve</button><button className="icon-button" title="Reject"><XCircle size={18} /></button></div></div>)}
            {!pending.length && <div className="empty-state"><h2>All caught up.</h2><p>There are no recipes awaiting approval.</p></div>}
          </section>
          <span className="eyebrow note">DEMO QUEUE / RECIPE LISTING AND COUNTS USE SAMPLE DATA</span>
        </div>
      </main>
    </div>
  );
}
function Stat({ n, label, active }) { return <div className={active ? "stat active" : "stat"}><span className="eyebrow">0{n}</span><strong>{n}</strong><small>{label}</small></div>; }
