import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Overview from "./pages/dashboard/Overview";
import DashboardLayout from "./layouts/DashboardLayout";
import AllApplications from "./pages/dashboard/AllApplications";
import AddApplication from "./pages/dashboard/AddApplication";
import ProtectedRoutes from "./routes/ProtectedRoutes";
import EditApplication from "./pages/dashboard/EditApplication";
import ManageApplications from "./pages/dashboard/ManageApplications";

export default function App() {
  return (
    <>
      <Toaster position="top-right" />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoutes />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="all-application" element={<AllApplications />} />
            <Route path="add-application" element={<AddApplication />} />
            <Route
              path="manage-application"
              element={<ManageApplications />}
            />
            <Route
              path="manage-application/edit"
              element={<EditApplication />}
            />
          </Route>
        </Route>
      </Routes>
    </>
  );
}
