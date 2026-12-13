import { Check, Clock, Users } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import Layout from "../components/Layout";
import RecipeCard from "../components/RecipeCard";
import { useRecipes } from "../context/RecipeContext";
import { useAuth } from "../context/AuthContext";
import { useRecipeBookmark } from "../context/useRecipeBookmark";
import UnauthorizedMessage from "../components/UnauthorizedMessage";
import { useEffect, useState } from "react";
import { recipeApi } from "../services/api";

export default function RecipeDetails() {
  const { id } = useParams();
  const { recipes } = useRecipes();
  const { isAuthenticated } = useAuth();
  const bookmark = useRecipeBookmark(id);
  const [shareStatus, setShareStatus] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [recipe, setRecipe] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!isAuthenticated) return;
    const controller = new AbortController();
    setRecipe(null);
    setError("");
    setShareStatus("");
    setShareUrl("");
    recipeApi.get(id, controller.signal)
      .then((response) => setRecipe({
        ...response.data,
        image: response.data.mainImageUrl || "/assets/e00a24a9f00867db.png",
        author: response.data.author?.username || "Community cook",
      }))
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.response?.data?.message || "Could not load recipe");
      });
    return () => controller.abort();
  }, [id, isAuthenticated]);
  if (!isAuthenticated) return <Layout><UnauthorizedMessage action="read this recipe" /></Layout>;
  if (error) return <Layout><div className="page-container"><p className="auth-warning" role="alert">{error}</p></div></Layout>;
  if (!recipe) return <Layout><div className="page-container" role="status">Loading recipe...</div></Layout>;
  async function shareRecipe() {
    const url = new URL(`/recipe/${recipe.id}`, window.location.origin).href;
    try {
      await navigator.clipboard.writeText(url);
      setShareUrl("");
      setShareStatus("Recipe link copied.");
    } catch {
      setShareUrl(url);
      setShareStatus("Copy the recipe link below.");
    }
  }
  return (
    <Layout>
      <div className="page-container detail-page">
        <Link className="text-link back-link" to="/explore">← Back to recipes</Link>
        <section className="detail-hero">
          <img src={recipe.image} alt={recipe.title} />
          <div>
            <span className="eyebrow">{recipe.category} · FROM THE COMMUNITY</span>
            <h1>{recipe.title}</h1>
            <p>{recipe.description}</p>
            <div className="author"><img src="/assets/a95c293f7cb677dc.png" alt="" /><strong>By {recipe.author}</strong></div>
            <div className="detail-meta">
              {recipe.preparationTime && <span>Prep · {recipe.preparationTime}</span>}
              {recipe.cookingTime && <span><Clock size={13} /> Cook · {recipe.cookingTime}</span>}
              {recipe.servings && <span><Users size={13} /> Serves {recipe.servings}</span>}
              {recipe.difficulty && <span>{recipe.difficulty}</span>}
            </div>
            <div className="action-row">
              {recipe.status === "PUBLISHED" && (
                <button type="button" className="button primary" disabled={bookmark.busy} onClick={bookmark.toggle}>
                  {bookmark.saved ? "Unsave Recipe" : "Save Recipe"}
                </button>
              )}
              <button type="button" className="button outline" onClick={shareRecipe}>Share Recipe</button>
            </div>
            {bookmark.error && <p className="auth-warning" role="alert">{bookmark.error}</p>}
            {shareStatus && <p role="status">{shareStatus}</p>}
            {shareUrl && <label className="field"><span>Recipe link</span><input readOnly value={shareUrl} onFocus={(event) => event.target.select()} /></label>}
          </div>
        </section>
        <section className="method-layout">
          <aside className="panel ingredients">
            <span className="eyebrow">01 / WHAT YOU NEED</span><h2>Ingredients</h2><p>Check each ingredient as you go.</p>
            {(recipe.ingredients || []).map((item, index) => <label key={index}><input type="checkbox" /> <span>{[item.quantity, item.unit, item.name].filter(Boolean).join(" ")}</span></label>)}
          </aside>
          <div className="panel instructions">
            <span className="eyebrow">02 / LET'S COOK</span><h2>Cooking instructions</h2>
            {(recipe.steps || []).map((step) => <Step key={step.stepNumber} number={String(step.stepNumber).padStart(2, "0")} title={`Step ${step.stepNumber}`}>{step.instruction}</Step>)}
          </div>
        </section>
        <section className="recipes-section"><span className="eyebrow">KEEP COOKING</span><h2>Similar recipes</h2><div className="recipe-grid two">{recipes.filter((item) => item.id !== recipe.id).slice(0, 2).map((item) => <RecipeCard key={item.id} recipe={item} wide />)}</div></section>
      </div>
    </Layout>
  );
}

function Step({ number, title, children }) {
  return <div className="step"><span>{number}</span><div><h4><Check size={14} /> {title}</h4><p>{children}</p></div></div>;
}
