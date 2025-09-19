import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { SettingsProvider } from "./context/SettingsContext";
import { AuthProvider } from "./context/AuthContext";

import LoginPage from "./Components/Pages/LoginPage";
import Dashboard from "./Components/Pages/Dashboard";
import ProtectedRoute from "./Components/Route/ProtectedRoute";
import Sidebar from "./Components/SingleComponents/Sidebar";
import Topbar from "./Components/SingleComponents/Topbar";
import AddBlog from "./Components/Pages/AddBlogPage";
import BlogList from "./Components/Pages/BlogListPage";
import AddFaq from "./Components/Pages/AddFaqPage";
import FaqList from "./Components/Pages/FaqListPage";
import LogoPage from "./Components/Pages/LogoPage";
import GaleriTagListPage from "./Components/Pages/Galery/GaleriTagListPage";
import AddGaleryPage from "./Components/Pages/Galery/AddGaleryPage";
import GaleriListPage from "./Components/Pages/Galery/GaleriListPage";
import ReferenceManager from "./Components/Pages/Referance/ReferenceManager";
import ReferenceList from "./Components/Pages/Referance/ReferenceList";

import SettingsPage from "./Components/Pages/SiteSettingsPage";
import ServiceList from "./Components/Pages/ServiceListPage";
import AddService from "./Components/Pages/AddServicePage";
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
    <AuthProvider>
      <SettingsProvider>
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
            {/* Settings */}
            <Route
              path="/settings"
              element={
                <ProtectedRoute>
                  <Layout>
                    <SettingsPage />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Hizmetler */}
            <Route
              path="/service-list"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ServiceList />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-service"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddService />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/edit-service/:id"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddService />
                  </Layout>
                </ProtectedRoute>
              }
            />
            {/* Settings */}
            <Route
              path="/galeri-tag-list"
              element={
                <ProtectedRoute>
                  <Layout>
                    <GaleriTagListPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            {/* Settings */}
            <Route
              path="/upload-galeri"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddGaleryPage />
                  </Layout>
                </ProtectedRoute>
              }
            />
            {/* Galeri List */}
            <Route
              path="/galeri-list"
              element={
                <ProtectedRoute>
                  <Layout>
                    <GaleriListPage />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Galeri List */}
            <Route
              path="/reference-list"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ReferenceList />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/add-reference"
              element={
                <ProtectedRoute>
                  <Layout>
                    <ReferenceManager />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/logo"
              element={
                <ProtectedRoute>
                  <Layout>
                    <LogoPage />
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
            <Route
              path="/blog-add/:id"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddBlog />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/blog-list"
              element={
                <ProtectedRoute>
                  <Layout>
                    <BlogList />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/faq-add"
              element={
                <ProtectedRoute>
                  <Layout>
                    <AddFaq />
                  </Layout>
                </ProtectedRoute>
              }
            />
            <Route
              path="/faq-list"
              element={
                <ProtectedRoute>
                  <Layout>
                    <FaqList />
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
      </SettingsProvider>
    </AuthProvider>
  );
}
