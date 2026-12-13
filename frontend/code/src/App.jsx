import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import RecipeDetails from "./pages/RecipeDetails";
import SavedRecipes from "./pages/SavedRecipes";
import CreateRecipe from "./pages/CreateRecipe";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/AdminDashboard";
import Auth from "./pages/Auth";
import Defense from "./pages/Defense";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/explore" element={<Home explore />} />
      <Route path="/recipe/:id" element={<RecipeDetails />} />
      <Route path="/saved" element={<SavedRecipes />} />
      <Route path="/create" element={<CreateRecipe />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="/defense" element={<Defense />} />
      <Route path="/login" element={<Auth mode="login" />} />
      <Route path="/register" element={<Auth mode="register" />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
