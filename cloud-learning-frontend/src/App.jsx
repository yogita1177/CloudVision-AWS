import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layout/DashboardLayout";
import ProtectedRoute from "./routes/ProtectedRoute";

// Pages
import Dashboard from "./pages/Dashboard";
import MyResources from "./pages/MyResources";
import UploadResource from "./pages/UploadResource";
import Saved from "./pages/Saved";
import Login from "./pages/Login";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= PUBLIC ROUTES ================= */}
        <Route path="/login" element={<Login />} />

        {/* ================= PROTECTED ROUTES ================= */}
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Dashboard />} />
          <Route path="/resources" element={<MyResources />} />
          <Route path="/upload" element={<UploadResource />} />
          <Route path="/saved" element={<Saved />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
