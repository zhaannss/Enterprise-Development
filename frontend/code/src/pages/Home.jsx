import { Search } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import RecipeCard from "../components/RecipeCard";
import { categories } from "../data/recipes";
import { useRecipes } from "../context/RecipeContext";
import { useAuth } from "../context/AuthContext";

export default function Home({ explore = false }) {
  const { recipes, loading, error } = useRecipes();
  const { isAuthenticated } = useAuth();
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const category = params.get("category") || "";
  const searching = Boolean(query || category);
  const filtered = recipes.filter((recipe) => {
    const ingredients = (recipe.ingredients || []).map(({ name }) => name);
    const text = [recipe.title, recipe.category, recipe.description, ...ingredients].join(" ").toLowerCase();
    return (!category || recipe.category === category) && text.includes(query.toLowerCase());
  });

  function updateFilter(name, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(name, value);
    else next.delete(name);
    setParams(next);
  }

  const search = isAuthenticated
    ? <SearchBar key={query} query={query} onSearch={(value) => updateFilter("q", value)} />
    : <Link className="button primary" to="/login">Log in to browse recipes</Link>;

  return (
    <Layout>
      <div className="page-container home-page">
        {!explore && (
          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow">✦ THE COMMUNITY COOKBOOK</span>
              <h1>Discover Your<br />Next Favorite<br />Recipe</h1>
              <p>Find something worth cooking tonight. Discover seasonal favorites, save what you love, and share the dishes that feel like home.</p>
              {search}
              <Link className="text-link" to="/explore">Explore Recipes →</Link>
            </div>
            <div className="hero-image"><img src="/assets/e00a24a9f00867db.png" alt="Roasted salmon with lemon and thyme" /><span>TODAY'S PICK · LEMON & THYME SALMON</span></div>
          </section>
        )}

        {explore && (
          <section className="page-intro">
            <span className="eyebrow">THE COMMUNITY COOKBOOK</span>
            <h1>Explore recipes</h1>
            <p>Search by ingredient, dish or category and find your next favorite.</p>
            {search}
          </section>
        )}

        {isAuthenticated && <section className="category-section">
          <div className="section-heading"><span className="eyebrow">FIND YOUR INSPIRATION</span><h2>Browse by category</h2></div>
          <div className="category-grid">
            {categories.map((item) => (
              <button key={item} type="button" className={category === item ? "category active" : "category"}
                aria-pressed={category === item} onClick={() => updateFilter("category", category === item ? "" : item)}>
                <img src={recipes.find((recipe) => recipe.category === item)?.image || "/assets/e00a24a9f00867db.png"} alt="" />
                <span>{item}</span>
              </button>
            ))}
          </div>
        </section>}

        {isAuthenticated && <section className="recipes-section">
          <div className="section-title-row">
            <h2>{searching ? "Search results" : explore ? "All recipes" : "Recently published"}</h2>
            {!explore && !searching && <Link to="/explore">View all recipes ↗</Link>}
          </div>
          {loading && <p role="status">Loading recipes...</p>}
          {error && <p className="auth-warning" role="alert">{error}</p>}
          {!loading && !error && <p role="status">{filtered.length ? `${filtered.length} recipes` : "No recipes match your search."}</p>}
          <div className="recipe-grid">{(explore || searching ? filtered : filtered.slice(0, 3)).map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}</div>
        </section>}

        {!explore && <>
          <section className="community-banner"><h2>Good food is even better shared.</h2><Link className="button primary" to="/create">Share a recipe ↗</Link></section>
        </>}
      </div>
    </Layout>
  );
}

function SearchBar({ query, onSearch }) {
  function submit(event) {
    event.preventDefault();
    onSearch(new FormData(event.currentTarget).get("q").trim());
  }

  return (
    <form className="search-bar" onSubmit={submit}>
      <Search size={18} aria-hidden="true" />
      <input type="search" name="q" aria-label="Search recipes" defaultValue={query} placeholder="Search for recipes, ingredients..." />
      <button type="submit" className="button primary small">Search</button>
    </form>
  );
}
