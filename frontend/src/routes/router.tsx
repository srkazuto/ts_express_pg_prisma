import { Routes, Route } from "react-router-dom";
import { Dashboard, Products, Login } from "../pages/exports";
import ProtectedRoute from "../components/protectedRoute";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/products" element={<Products />} />
      </Route>
      <Route path="*" element={<Login />} />
    </Routes>
  );
}
