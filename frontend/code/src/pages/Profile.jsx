import Layout from "../components/Layout";
import StatusLabel from "../components/StatusLabel";
import { useRecipes } from "../context/RecipeContext";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import UnauthorizedMessage from "../components/UnauthorizedMessage";
import { useEffect, useState } from "react";
import { profileApi } from "../services/api";

export default function Profile() {
  const { isAuthenticated, logout, user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!isAuthenticated) return;
    profileApi.get()
      .then((response) => setProfile(response.data))
      .catch((err) => setError(err.response?.data?.message || "Could not load profile"));
  }, [isAuthenticated]);
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="page-container">
          <UnauthorizedMessage
            title="This user is not registered"
            description="Log in to an existing account or register to create your profile."
          />
        </div>
      </Layout>
    );
  }
  return (
    <Layout>
      <div className="page-container profile-page">
        <section className="page-intro compact"><span className="eyebrow">YOUR ACCOUNT</span><h1>My profile</h1><p>Manage your recipes and keep track of what’s in review.</p></section>
        <section className="profile-card panel"><div className="profile-person"><img src="/assets/a95c293f7cb677dc.png" alt="" /><div><h3>{profile?.username || user?.username}</h3><span className="role-pill">{profile?.role || user?.role}</span></div></div></section>
        <div className="tabs"><button className="active">My Recipes</button><button>Saved Recipes</button><button>Pending Recipes</button><button>Published Recipes</button></div>
        {error && <p className="auth-warning" role="alert">{error}</p>}
        <section className="panel recipe-list"><h2>My recipes</h2>{profile?.recipes?.map((recipe) => <div className="profile-recipe" key={recipe.id}><img src={recipe.mainImageUrl || "/assets/e00a24a9f00867db.png"} alt="" /><div><strong>{recipe.title}</strong><small>{recipe.createdAt ? new Date(recipe.createdAt).toLocaleDateString() : ""}</small></div><StatusLabel status={recipe.status} /></div>)}</section>
        <section className="panel account-settings"><h2>Account settings</h2><p>Signed in as {profile?.username || user?.username} ({profile?.email}). Your username, email and role are shown here.</p><button className="button outline" onClick={handleLogout}>Log out</button></section>
      </div>
    </Layout>
  );
}
