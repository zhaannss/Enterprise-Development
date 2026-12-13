import { Bookmark, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useRecipes } from "../context/RecipeContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function RecipeCard({ recipe, wide = false }) {
  const { savedIds, toggleSaved } = useRecipes();
  const { isAuthenticated } = useAuth();
  const [authError, setAuthError] = useState(false);
  const saved = savedIds.includes(recipe.id);
  const handleSave = () => {
    if (!isAuthenticated) {
      setAuthError(true);
      return;
    }
    setAuthError(false);
    toggleSaved(recipe.id);
  };
  return (
    <article className={`recipe-card ${wide ? "wide" : ""}`}>
      <Link to={`/recipe/${recipe.id}`} className="card-image"><img src={recipe.image} alt={recipe.title} /></Link>
      <div className="card-body">
        <div className="card-meta"><span className="tag">{recipe.category}</span><span><Clock size={13} /> {recipe.time}</span></div>
        <h3>{recipe.title}</h3>
        <p>{recipe.description}</p>
        <div className="card-actions">
          <Link className="button outline small" to={`/recipe/${recipe.id}`}>View recipe ↗</Link>
          <button className={`icon-button ${saved && isAuthenticated ? "saved" : ""}`} onClick={handleSave} aria-label={saved ? "Unsave recipe" : "Save recipe"}><Bookmark size={18} fill={saved && isAuthenticated ? "currentColor" : "none"} /></button>
        </div>
        {authError && <p className="auth-warning" role="alert">401 · Please log in to save recipes.</p>}
      </div>
    </article>
  );
}
