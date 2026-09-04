import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackVisit } from "./api/analyticsApi";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SchemeDetails from "./pages/SchemeDetails";
import Schemes from "./pages/Schemes";
import About from "./pages/About";
import Contact from "./pages/Contact";
import SavedSchemes from "./pages/SavedSchemes";
import Settings from "./pages/Settings";
import Dashboard from "./pages/Dashboard";
import NotificationsPage from "./pages/Notifications";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageSchemes from "./pages/admin/ManageScheme";
import AddScheme from "./pages/admin/AddScheme";
import EditScheme from "./pages/admin/EditScheme";
import ManageUsers from "./pages/admin/ManageUsers";
import Notifications from "./pages/admin/Notifications";
import AdminSettings from "./pages/admin/AdminSettings";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const location = useLocation();

  useEffect(() => {
    // Track page visits (skip admin pages to avoid tracking admin activity)
    if (!location.pathname.startsWith("/admin")) {
      trackVisit(location.pathname);
    }
  }, [location.pathname]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/schemes" element={<Schemes />} />
      <Route path="/scheme/:id" element={<SchemeDetails />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/saved" element={<SavedSchemes />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/notifications" element={<NotificationsPage />} />
      <Route path="/admin" element={<AdminLogin />} />
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
      <Route path="/admin/manage-schemes" element={<ManageSchemes />} />
      <Route path="/admin/add-scheme" element={<AddScheme />} />
      <Route path="/admin/edit-scheme/:id" element={<EditScheme />} />
      <Route path="/admin/users" element={<ManageUsers />} />
      <Route path="/admin/notifications" element={<Notifications />}/>
      <Route path="/admin/settings" element={<AdminSettings />}/>
      <Route path="/dashboard" element={ <ProtectedRoute> <Dashboard /> </ProtectedRoute>}/>
      <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>}/>
    </Routes>
  );
}

export default App;