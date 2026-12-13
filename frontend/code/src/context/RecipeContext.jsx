import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { recipeApi, savedApi } from "../services/api";
import { useAuth } from "./AuthContext";

const RecipeContext = createContext(null);
const normalizeRecipe = (recipe) => ({
  ...recipe,
  image: recipe.mainImageUrl || recipe.image || "/assets/e00a24a9f00867db.png",
  time: recipe.cookingTime || recipe.time || "N/A",
  author: recipe.author?.email || recipe.author?.username || recipe.author || "Community cook",
  category: recipe.category || "Dinner",
});

export function RecipeProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [recipes, setRecipes] = useState([]);
  const [savedIds, setSavedIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setLoading(true);
    recipeApi.list({ size: 100 })
      .then((response) => {
        const list = response.data.content || response.data;
        if (active) setRecipes(list.map(normalizeRecipe));
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || "Could not load recipes");
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!isAuthenticated) {
      setSavedIds([]);
      return;
    }
    savedApi.list().then((response) => setSavedIds(response.data.map((recipe) => recipe.id))).catch(() => {});
  }, [isAuthenticated]);

  const toggleSaved = async (id) => {
    if (!isAuthenticated) throw new Error("Please log in");
    if (savedIds.includes(id)) {
      await savedApi.remove(id);
      setSavedIds((current) => current.filter((item) => item !== id));
      return;
    }
    await savedApi.save(id);
    setSavedIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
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
    await recipeApi.submit(response.data.id);
    return response.data.id;
  };

  const approveRecipe = async (id) => {
    await recipeApi.approve(id);
    setRecipes((current) => current.map((recipe) => recipe.id === id ? { ...recipe, status: "PUBLISHED" } : recipe));
  };

  const value = useMemo(() => ({ recipes, savedIds, loading, error, toggleSaved, createRecipe, approveRecipe }),
    [recipes, savedIds, loading, error]);
  return <RecipeContext.Provider value={value}>{children}</RecipeContext.Provider>;
}

export const useRecipes = () => useContext(RecipeContext);
