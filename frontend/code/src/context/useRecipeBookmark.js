import { useState } from "react";
import { useRecipes } from "./RecipeContext";

export function useRecipeBookmark(id) {
  const { savedIds, savedLoading, toggleSaved } = useRecipes();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function toggle() {
    setError("");
    setSaving(true);
    try {
      await toggleSaved(id);
    } catch (err) {
      setError(err.response?.data?.message || (err.response ? "Could not update saved recipes." : err.message));
    } finally {
      setSaving(false);
    }
  }

  return { saved: savedIds.includes(id), busy: savedLoading || saving, error, toggle };
}
