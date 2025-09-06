import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginPage from "./Components/Pages/LoginPage";
import Dashboard from "./Components/Pages/Dashboard";
import ProtectedRoute from "./Components/Route/ProtectedRoute";
import Sidebar from "./Components/SingleComponents/Sidebar";
import Topbar from "./Components/SingleComponents/Topbar";
import AddBlog from "./Components/SingleComponents/AddBlog";

// Layout → Login dışındaki sayfalar için
function Layout({ children }) {
  return (
    <div id="wrapper">
      {/* Sidebar */}
      <div className="left side-menu">
        <Sidebar />
      </div>

      {/* Content area */}
      <div className="content-page">
        <div className="content">
          {/* Topbar */}
          <div className="topbar">
            <Topbar />
          </div>

          {/* Page content wrapper */}
          <div className="page-content-wrapper">{children}</div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Login sayfası */}
        <Route path="/login" element={<LoginPage />} />

        {/* Dashboard */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/blog-add"
          element={
            <ProtectedRoute>
              <Layout>
                <AddBlog />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Charts örnek */}
        <Route
          path="/charts"
          element={
            <ProtectedRoute>
              <Layout>
                <h2>Charts Page</h2>
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Yanlış rota → Dashboard'a at */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
