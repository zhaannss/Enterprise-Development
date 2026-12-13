import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import RecipeCard from "../components/RecipeCard";
import { categories } from "../data/recipes";
import { useRecipes } from "../context/RecipeContext";

export default function Home({ explore = false }) {
  const { recipes, loading, error } = useRecipes();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const filtered = useMemo(() => recipes.filter((recipe) =>
    (!category || recipe.category === category) &&
    (!query || `${recipe.title} ${recipe.category} ${recipe.description}`.toLowerCase().includes(query.toLowerCase()))
  ), [recipes, query, category]);

  return (
    <Layout>
      <div className="page-container home-page">
        {!explore && (
          <section className="hero">
            <div className="hero-copy">
              <span className="eyebrow">✦ THE COMMUNITY COOKBOOK</span>
              <h1>Discover Your<br />Next Favorite<br />Recipe</h1>
              <p>Find something worth cooking tonight. Discover seasonal favorites, save what you love, and share the dishes that feel like home.</p>
              <SearchBar query={query} setQuery={setQuery} />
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
            <SearchBar query={query} setQuery={setQuery} />
          </section>
        )}

        <section className="category-section">
          <div className="section-heading"><span className="eyebrow">FIND YOUR INSPIRATION</span><h2>Browse by category</h2></div>
          <div className="category-grid">
            {categories.map((item, index) => <button key={item} className={category === item ? "category active" : "category"} onClick={() => setCategory(category === item ? "" : item)}><img src={recipes[index % Math.max(recipes.length, 1)]?.image || "/assets/e00a24a9f00867db.png"} alt="" /><span>{item}</span></button>)}
          </div>
        </section>

        <section className="recipes-section">
          <div className="section-title-row"><div><span className="eyebrow">{explore ? "COOK SOMETHING WONDERFUL" : "THE COMMUNITY LOVES"}</span><h2>{explore ? "All recipes" : "Popular recipes"}</h2></div>{!explore && <Link to="/explore">View all recipes ↗</Link>}</div>
          <p>{filtered.length ? "The dishes our home cooks come back to again and again." : "No recipes match your search yet."}</p>
          {loading && <p role="status">Loading recipes...</p>}
          {error && <p className="auth-warning" role="alert">{error}</p>}
          <div className="recipe-grid">{filtered.slice(0, explore ? 7 : 3).map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} />)}</div>
        </section>

        {!explore && <>
          <RecipeRow title="Latest recipes" recipes={recipes.slice(0, 2)} />
          <RecipeRow title="Recommended recipes" recipes={recipes.slice(5, 7)} />
          <section className="community-banner"><h2>Good food is even better shared.</h2><Link className="button primary" to="/create">Share a recipe ↗</Link></section>
        </>}
      </div>
    </Layout>
  );
}

function SearchBar({ query, setQuery }) {
  return <form className="search-bar" onSubmit={(e) => e.preventDefault()}><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for recipes, ingredients..." /><button className="button primary small">Search</button></form>;
}

function RecipeRow({ title, recipes }) {
  return <section className="recipes-section"><div className="section-heading"><span className="eyebrow">FRESH FROM THE KITCHEN</span><h2>{title}</h2></div><div className="recipe-grid two">{recipes.map((recipe) => <RecipeCard key={recipe.id} recipe={recipe} wide />)}</div></section>;
}
