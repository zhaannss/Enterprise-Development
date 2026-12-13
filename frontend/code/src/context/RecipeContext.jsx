import { createContext, useContext, useEffect, useState } from "react";
import { recipeApi, savedApi } from "../services/api";
import { useAuth } from "./AuthContext";

const RecipeContext = createContext(null);
const normalizeRecipe = (recipe) => ({
  ...recipe,
  image: recipe.mainImageUrl || recipe.image || "/assets/e00a24a9f00867db.png",
  time: recipe.cookingTime || recipe.time || "N/A",
  author: recipe.author?.username || "Community cook",
  category: recipe.category || "Dinner",
});

export function RecipeProvider({ children }) {
  const { user } = useAuth();
  const username = user?.username;
  const [recipes, setRecipes] = useState([]);
  const [catalogRevision, setCatalogRevision] = useState(0);
  const [saved, setSaved] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!username) {
      setRecipes([]);
      setError("");
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setError("");
    async function loadCatalog() {
      const recipesById = new Map();
      let page = 0;
      let totalPages;
      do {
        const params = new URLSearchParams({ page, size: 100 });
        params.append("sort", "createdAt,desc");
        params.append("sort", "id,desc");
        const { data } = await recipeApi.list(params, controller.signal);
        for (const recipe of data.content || data) recipesById.set(recipe.id, normalizeRecipe(recipe));
        totalPages = data.totalPages ?? 1;
        page += 1;
      } while (page < totalPages);
      if (!controller.signal.aborted) setRecipes([...recipesById.values()]);
    }

    loadCatalog()
      .catch((err) => {
        if (!controller.signal.aborted) setError(err.response?.data?.message || "Could not load recipes");
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [username, catalogRevision]);

  useEffect(() => {
    if (!username) {
      setSaved(null);
      return;
    }

    const controller = new AbortController();
    savedApi.list(controller.signal)
      .then((response) => setSaved({ username, recipes: response.data.map(normalizeRecipe), error: "" }))
      .catch((err) => {
        if (!controller.signal.aborted) {
          setSaved({ username, recipes: [], error: err.response?.data?.message || "Could not load saved recipes" });
        }
      });
    return () => controller.abort();
  }, [username]);

  const ownSaved = saved?.username === username ? saved : null;
  const savedRecipes = ownSaved?.recipes || [];
  const savedIds = savedRecipes.map((recipe) => recipe.id);
  const savedLoading = Boolean(username && !ownSaved);
  const savedError = ownSaved?.error;

  const toggleSaved = async (id) => {
    if (!username) throw new Error("Please log in to save recipes.");
    if (savedLoading) throw new Error("Your saved recipes are still loading.");
    if (savedIds.includes(id)) {
      await savedApi.remove(id);
      setSaved((current) => current?.username === username
        ? { ...current, recipes: current.recipes.filter((recipe) => recipe.id !== id) }
        : current);
      return;
    }
    const { data } = await savedApi.save(id);
    setSaved((current) => current?.username === username && !current.recipes.some((recipe) => recipe.id === id)
      ? { ...current, recipes: [...current.recipes, normalizeRecipe(data)] }
      : current);
  };

  const createRecipe = async (recipe) => {
    const response = await recipeApi.create({
      businessKey: `RC-${Date.now()}`,
      title: recipe.title,
      description: recipe.description,
      category: recipe.category,
      mainImageUrl: recipe.mainImageUrl,
      preparationTime: recipe.preparationTime,
      cookingTime: recipe.cookingTime,
      servings: Number(recipe.servings) || undefined,
      difficulty: recipe.difficulty,
      ingredients: recipe.ingredients,
      steps: recipe.steps,
    });
    return response.data.id;
  };

  const approveRecipe = async (id) => {
    await recipeApi.approve(id);
    setCatalogRevision((current) => current + 1);
  };

  const value = { recipes, savedIds, savedRecipes, savedLoading, savedError, loading, error, toggleSaved, createRecipe, approveRecipe };
  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
}

export const useRecipes = () => useContext(RecipeContext);
