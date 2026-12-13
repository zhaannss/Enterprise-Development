import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import StatusLabel from "../components/StatusLabel";
import UnauthorizedMessage from "../components/UnauthorizedMessage";
import { useRecipes } from "../context/RecipeContext";
import { useAuth } from "../context/AuthContext";
import { profileApi } from "../services/api";

const tabs = {
  recipes: "My Recipes",
  savedRecipes: "Saved Recipes",
  pendingRecipes: "Pending Recipes",
  publishedRecipes: "Published Recipes",
};

export default function Profile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const username = user?.username;
  const { savedRecipes, savedLoading, savedError } = useRecipes();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("recipes");

  useEffect(() => {
    if (!username) return;
    const controller = new AbortController();
    setProfile(null);
    setError("");
    profileApi.get(controller.signal)
      .then(({ data }) => setProfile(data))
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.response?.data?.message || "Could not load profile.");
      });
    return () => controller.abort();
  }, [username]);

  function handleLogout() {
    logout();
    navigate("/login");
  }

  if (!user) return <Layout><UnauthorizedMessage action="view your profile" /></Layout>;

  const recipes = tab === "savedRecipes" ? savedRecipes : profile?.[tab] || [];
  const tabError = tab === "savedRecipes" ? savedError : error;
  const loading = tab === "savedRecipes" ? savedLoading : !profile && !error;

  return (
    <Layout>
      <div className="page-container profile-page">
        <section className="page-intro compact"><h1>My profile</h1></section>
        <section className="profile-card panel">
          <div className="profile-person">
            <img src="/assets/a95c293f7cb677dc.png" alt="" />
            <div><h3>{user.username}</h3><span className="role-pill">{user.role}</span></div>
          </div>
        </section>
        <div className="tabs" role="group" aria-label="Recipe filters">
          {Object.entries(tabs).map(([key, name]) => (
            <button key={key} type="button" className={tab === key ? "active" : ""}
              aria-pressed={tab === key} onClick={() => setTab(key)}>{name}</button>
          ))}
        </div>
        <section className="panel recipe-list">
          <h2>{tabs[tab]}</h2>
          {loading && <p role="status">Loading recipes…</p>}
          {tabError && <p className="auth-warning" role="alert">{tabError}</p>}
          {!loading && !tabError && recipes.length === 0 && <p>No recipes in this section yet.</p>}
          {recipes.map((recipe) => (
            <Link className="profile-recipe" key={recipe.id} to={`/recipe/${recipe.id}`}>
              <img src={recipe.mainImageUrl || "/assets/e00a24a9f00867db.png"} alt="" />
              <div><strong>{recipe.title}</strong><small>{recipe.createdAt ? new Date(recipe.createdAt).toLocaleDateString() : ""}</small></div>
              <StatusLabel status={recipe.status} />
            </Link>
          ))}
        </section>
        <section className="panel account-settings">
          <h2>Account settings</h2>
          <p>Signed in as {user.username}{profile?.email && ` (${profile.email})`}.</p>
          <button type="button" className="button outline" onClick={handleLogout}>Log out</button>
        </section>
      </div>
    </Layout>
  );
}
