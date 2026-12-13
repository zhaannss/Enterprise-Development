import { Bookmark, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { useRecipeBookmark } from "../context/useRecipeBookmark";

export default function RecipeCard({ recipe, wide = false }) {
  const { saved, busy, error, toggle } = useRecipeBookmark(recipe.id);
  return (
    <article className={`recipe-card ${wide ? "wide" : ""}`}>
      <Link to={`/recipe/${recipe.id}`} className="card-image"><img src={recipe.image} alt={recipe.title} /></Link>
      <div className="card-body">
        <div className="card-meta"><span className="tag">{recipe.category}</span><span><Clock size={13} /> {recipe.time}</span></div>
        <h3>{recipe.title}</h3>
        <p>{recipe.description}</p>
        <div className="card-actions">
          <Link className="button outline small" to={`/recipe/${recipe.id}`}>View recipe ↗</Link>
          <button type="button" className={`icon-button ${saved ? "saved" : ""}`} onClick={toggle} disabled={busy}
            aria-label={saved ? "Unsave recipe" : "Save recipe"}><Bookmark size={18} fill={saved ? "currentColor" : "none"} /></button>
        </div>
        {error && <p className="auth-warning" role="alert">{error}</p>}
      </div>
    </article>
  );
}
