import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { useRecipes } from "../context/RecipeContext";
import { useAuth } from "../context/AuthContext";
import UnauthorizedMessage from "../components/UnauthorizedMessage";

export default function CreateRecipe() {
  const navigate = useNavigate();
  const { createRecipe } = useRecipes();
  const { isAuthenticated } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [ingredients, setIngredients] = useState([{ name: "Salmon fillet", quantity: "700", unit: "g" }, { name: "Lemon", quantity: "2", unit: "Whole" }, { name: "Olive oil", quantity: "3", unit: "Tbsp" }]);
  const [steps, setSteps] = useState(["Heat the oven to 200°C / 400°F and layer lemon slices in a roasting dish.", "Brush the salmon with olive oil, lemon, garlic and thyme.", "Roast for about 25 minutes, then rest for 5 minutes."]);
  const [form, setForm] = useState({ title: "Lemon & Thyme Roasted Salmon", description: "Golden-roasted salmon with fresh herbs, charred lemon and a glossy pan sauce.", category: "Dinner", time: "25 min" });

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await createRecipe({
        ...form,
        mainImageUrl: "/assets/e00a24a9f00867db.png",
        preparationTime: "10 min",
        cookingTime: form.time,
        servings: 4,
        difficulty: "Easy",
        ingredients: ingredients.filter((item) => item.name.trim()),
        steps: steps.filter((item) => item.trim()).map((instruction) => ({ instruction })),
      });
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setError(err.response?.data?.message || "Could not create the recipe.");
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
            <FormSection index="01" label="BASICS" title="Basic information">
              <Field label="Recipe title"><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></Field>
              <Field label="Short description"><textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
              <Field label="Recipe category"><select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}><option>Dinner</option><option>Lunch</option><option>Breakfast</option><option>Desserts</option><option>Salads</option><option>Drinks</option></select></Field>
              <div className="image-upload"><img src="/assets/e00a24a9f00867db.png" alt="" /><span><strong>Main recipe image</strong><small>salmon.jpg · Demo attachment</small></span><button type="button" className="button outline small">Change image</button></div>
            </FormSection>
            <FormSection index="02" label="DETAILS" title="Recipe details"><div className="fields-grid"><Field label="Preparation time"><input defaultValue="10 min" /></Field><Field label="Cooking time"><input value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} /></Field><Field label="Servings"><input defaultValue="4" /></Field><Field label="Difficulty"><select><option>Easy</option><option>Medium</option></select></Field></div></FormSection>
            <FormSection index="03" label="INGREDIENTS" title="Ingredients">
              {ingredients.map((item, index) => <div className="ingredient-row" key={index}><Field label="Ingredient"><input value={item.name} onChange={(e) => setIngredients(ingredients.map((x, i) => i === index ? { ...x, name: e.target.value } : x))} /></Field><Field label="Quantity"><input value={item.quantity} onChange={(e) => setIngredients(ingredients.map((x, i) => i === index ? { ...x, quantity: e.target.value } : x))} /></Field><Field label="Unit"><input value={item.unit} onChange={(e) => setIngredients(ingredients.map((x, i) => i === index ? { ...x, unit: e.target.value } : x))} /></Field><button type="button" className="remove-button" onClick={() => setIngredients(ingredients.filter((_, i) => i !== index))}><Trash2 size={15} /> Remove</button></div>)}
              <button type="button" className="button outline small" onClick={() => setIngredients([...ingredients, { name: "", quantity: "", unit: "" }])}><Plus size={14} /> Add ingredient</button>
            </FormSection>
            <FormSection index="04" label="METHOD" title="Cooking instructions">
              {steps.map((step, index) => <div className="step-input" key={index}><strong>Step {index + 1}</strong><textarea value={step} onChange={(e) => setSteps(steps.map((x, i) => i === index ? e.target.value : x))} /><button type="button" className="remove-button" onClick={() => setSteps(steps.filter((_, i) => i !== index))}><Trash2 size={14} /> Remove step</button></div>)}
              <button type="button" className="button outline small" onClick={() => setSteps([...steps, ""])}><Plus size={14} /> Add step</button>
            </FormSection>
            {error && <p className="auth-warning" role="alert">{error}</p>}
            <div className="action-row"><button className="button primary" disabled={loading}>{loading ? "Submitting..." : "Submit for Approval →"}</button><button type="button" className="button outline" onClick={() => navigate("/")}>View Recipes</button></div>
          </div>
          <aside className="create-aside"><div className="panel"><span className="eyebrow">BEFORE YOU SHARE</span><h2>From kitchen to community</h2><p>01 Add your recipe details.<br />02 Preview your recipe.<br />03 Submit it for SENIOR review.</p></div><div className="tip"><strong>CURRENT BACKEND</strong><p>Recipe creation sends a future-ready payload through the Axios service layer.</p></div></aside>
        </form>
      </div>
    </Layout>
  );
}

function Field({ label, children }) { return <label className="field"><span>{label}</span>{children}</label>; }
function FormSection({ index, label, title, children }) { return <section className="panel form-section"><span className="eyebrow">{index} / {label}</span><h2>{title}</h2>{children}</section>; }
