import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useRecipes } from "../context/RecipeContext";
import { useAuth } from "../context/AuthContext";
import UnauthorizedMessage from "../components/UnauthorizedMessage";
import { categories } from "../data/recipes";
import { recipeApi } from "../services/api";

const placeholderImage = "/assets/e00a24a9f00867db.png";

export default function CreateRecipe() {
  const navigate = useNavigate();
  const { createRecipe } = useRecipes();
  const { isAuthenticated } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [draftId, setDraftId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [ingredients, setIngredients] = useState([{ name: "", quantity: "", unit: "" }]);
  const [steps, setSteps] = useState([""]);
  const [form, setForm] = useState({
    title: "", description: "", category: "Dinner", mainImageUrl: "",
    preparationTime: "", cookingTime: "", servings: "", difficulty: "",
  });
  const [preview, setPreview] = useState("");

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function updateIngredient(index, event) {
    const { name, value } = event.target;
    setIngredients((current) => current.map((item, i) => i === index ? { ...item, [name]: value } : item));
  }

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    let id = draftId;
    try {
      if (!id) {
        id = await createRecipe({
          ...form,
          mainImageUrl: form.mainImageUrl.trim() || undefined,
          ingredients: ingredients.filter((item) => item.name.trim()),
          steps: steps.filter((item) => item.trim()).map((instruction) => ({ instruction })),
        });
        setDraftId(id);
      }
      await recipeApi.submit(id);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.response?.data?.message || (id ? "Could not submit the draft." : "Could not create the recipe."));
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) return <Layout><div className="page-container"><UnauthorizedMessage action="create a recipe" /></div></Layout>;

  if (submitted) return <Layout><div className="page-container success-state"><span className="eyebrow">RECIPE SUBMITTED</span><h1>Into the test kitchen it goes.</h1><p>Your recipe is now waiting for moderation. You can track its status from your profile.</p><button className="button primary" onClick={() => navigate("/profile")}>View my profile →</button></div></Layout>;

  return (
    <Layout>
      <div className="page-container create-page">
        <section className="page-intro compact"><span className="eyebrow">THE COMMUNITY COOKBOOK / CONTRIBUTOR STUDIO</span><h1>Create a recipe</h1><p>Share something delicious. A SENIOR reviewer will check it before it goes live.</p></section>
        <form className="create-layout" onSubmit={submit}>
          <div className="form-stack">
            <fieldset className="form-stack recipe-fields" disabled={loading || Boolean(draftId)} aria-label="Recipe fields">
            <FormSection index="01" label="BASICS" title="Basic information">
              <Field label="Recipe title"><input name="title" required maxLength={120} value={form.title} onChange={updateField} /></Field>
              <Field label="Short description"><textarea name="description" required value={form.description} onChange={updateField} /></Field>
              <Field label="Recipe category">
                <select name="category" value={form.category} onChange={updateField}>
                  {categories.map((category) => <option key={category}>{category}</option>)}
                </select>
              </Field>
              <div className="image-upload">
                <img src={preview || placeholderImage} alt="" onError={() => setPreview("")} />
                <Field label="Recipe image URL">
                  <input type="url" name="mainImageUrl" placeholder="https://example.com/recipe.jpg" pattern="https://.+" value={form.mainImageUrl}
                    onChange={updateField} onBlur={(event) => setPreview(event.target.validity.valid ? event.target.value.trim() : "")} />
                </Field>
              </div>
            </FormSection>
            <FormSection index="02" label="DETAILS" title="Recipe details">
              <div className="fields-grid">
                <Field label="Preparation time"><input name="preparationTime" value={form.preparationTime} onChange={updateField} placeholder="10 min" /></Field>
                <Field label="Cooking time"><input name="cookingTime" value={form.cookingTime} onChange={updateField} placeholder="25 min" /></Field>
                <Field label="Servings"><input name="servings" type="number" min={1} value={form.servings} onChange={updateField} /></Field>
                <Field label="Difficulty"><select name="difficulty" value={form.difficulty} onChange={updateField}><option value="">Select difficulty</option><option>Easy</option><option>Medium</option><option>Hard</option></select></Field>
              </div>
            </FormSection>
            <FormSection index="03" label="INGREDIENTS" title="Ingredients">
              {ingredients.map((item, index) => (
                <div className="ingredient-row" key={index}>
                  <Field label="Ingredient"><input name="name" value={item.name} onChange={(event) => updateIngredient(index, event)} /></Field>
                  <Field label="Quantity"><input name="quantity" value={item.quantity} onChange={(event) => updateIngredient(index, event)} /></Field>
                  <Field label="Unit"><input name="unit" value={item.unit} onChange={(event) => updateIngredient(index, event)} /></Field>
                  <button type="button" className="remove-button" onClick={() => setIngredients(ingredients.filter((_, i) => i !== index))}>
                    <Trash2 size={15} /> Remove
                  </button>
                </div>
              ))}
              <button type="button" className="button outline small" onClick={() => setIngredients([...ingredients, { name: "", quantity: "", unit: "" }])}><Plus size={14} /> Add ingredient</button>
            </FormSection>
            <FormSection index="04" label="METHOD" title="Cooking instructions">
              {steps.map((step, index) => (
                <div className="step-input" key={index}>
                  <strong>Step {index + 1}</strong>
                  <textarea aria-label={`Step ${index + 1}`} value={step} onChange={(event) => setSteps(steps.map((x, i) => i === index ? event.target.value : x))} />
                  <button type="button" className="remove-button" onClick={() => setSteps(steps.filter((_, i) => i !== index))}>
                    <Trash2 size={14} /> Remove step
                  </button>
                </div>
              ))}
              <button type="button" className="button outline small" onClick={() => setSteps([...steps, ""])}><Plus size={14} /> Add step</button>
            </FormSection>
            </fieldset>
            {draftId && <p role="status">Draft saved. You can retry submitting it for approval.</p>}
            {error && <p className="auth-warning" role="alert">{error}</p>}
            <div className="action-row"><button type="submit" className="button primary" disabled={loading}>{loading ? "Submitting..." : draftId ? "Retry submission" : "Submit for Approval →"}</button><button type="button" className="button outline" onClick={() => navigate("/explore")}>View Recipes</button></div>
          </div>
          <aside className="create-aside"><div className="panel"><h2>Before you share</h2><p>Add your ingredients and cooking steps, then submit the recipe for senior review.</p></div></aside>
        </form>
      </div>
    </Layout>
  );
}

function Field({ label, children }) { return <label className="field"><span>{label}</span>{children}</label>; }
function FormSection({ index, label, title, children }) { return <section className="panel form-section"><span className="eyebrow">{index} / {label}</span><h2>{title}</h2>{children}</section>; }
