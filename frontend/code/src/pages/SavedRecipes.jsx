import Layout from "../components/Layout";
import RecipeCard from "../components/RecipeCard";
import { useRecipes } from "../context/RecipeContext";
import { useAuth } from "../context/AuthContext";
import UnauthorizedMessage from "../components/UnauthorizedMessage";
import { useEffect, useState } from "react";
import { savedApi } from "../services/api";

export default function SavedRecipes() {
  const { isAuthenticated } = useAuth();
  const [saved, setSaved] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!isAuthenticated) return;
    savedApi.list()
      .then((response) => setSaved(response.data.map((recipe) => ({
        ...recipe,
        image: recipe.mainImageUrl || "/assets/e00a24a9f00867db.png",
        time: recipe.cookingTime || "N/A",
        author: recipe.author?.email || recipe.author?.username || "Community cook",
      }))))
      .catch((err) => setError(err.response?.data?.message || "Could not load saved recipes"));
  }, [isAuthenticated]);
  if (!isAuthenticated) return <Layout><div className="page-container"><UnauthorizedMessage action="view saved recipes" /></div></Layout>;
  return (
    <Layout>
      <div className="page-container saved-page">
        <section className="page-intro compact"><span className="eyebrow">YOUR PERSONAL COOKBOOK</span><h1>My Saved Recipes</h1><p>Keep the dishes you love close, and come back whenever inspiration strikes.</p></section>
        <section className="recipes-section"><span className="eyebrow">YOUR COLLECTION</span><h2>Your saved collection</h2>
          {error && <p className="auth-warning" role="alert">{error}</p>}
          {saved.length ? <div className="recipe-grid three">{saved.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}</div> : <div className="empty-state"><h2>Your cookbook is waiting.</h2><p>Save a recipe and it will appear here.</p></div>}
        </section>
        <span className="eyebrow note">BOOKMARKING CONCEPT / SAMPLE DATA</span>
      </div>
    </Layout>
  );
}
