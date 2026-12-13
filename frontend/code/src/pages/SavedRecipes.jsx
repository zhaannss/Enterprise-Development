import Layout from "../components/Layout";
import RecipeCard from "../components/RecipeCard";
import { useRecipes } from "../context/RecipeContext";
import { useAuth } from "../context/AuthContext";
import UnauthorizedMessage from "../components/UnauthorizedMessage";

export default function SavedRecipes() {
  const { isAuthenticated } = useAuth();
  const { savedRecipes, savedLoading, savedError } = useRecipes();

  if (!isAuthenticated) return <Layout><UnauthorizedMessage action="view your saved recipes" /></Layout>;

  return (
    <Layout>
      <div className="page-container saved-page">
        <section className="page-intro compact"><h1>My Saved Recipes</h1></section>
        <section className="recipes-section" aria-label="Saved collection">
          {savedLoading && <p role="status">Loading saved recipes…</p>}
          {savedError && <p className="auth-warning" role="alert">{savedError}</p>}
          {savedRecipes.length > 0 && (
            <div className="recipe-grid three">{savedRecipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}</div>
          )}
          {!savedLoading && !savedError && savedRecipes.length === 0 && (
            <div className="empty-state"><h2>Your cookbook is waiting.</h2><p>Save a recipe and it will appear here.</p></div>
          )}
        </section>
      </div>
    </Layout>
  );
}
