// src/App.jsx
import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useMeQuery } from "./services/users";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Sidebar from "./components/Sidebar";

const App = () => {
  const { isLoading } = useMeQuery(); // otomatis fetch user info dari cookie
  const { isAuthenticated } = useSelector((state) => state.auth);

  if (isLoading) return <div>Loading...</div>;

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Sidebar />}>
          <Route
            path="/login"
            element={
              isAuthenticated ? <Navigate to="/home" replace /> : <Login />
            }
          />
          <Route element={<ProtectedRoute allowedRoles={["ADMIN", "USER"]} />}>
            <Route path="/home" element={<Home />} />
          </Route>
          <Route path="/unauthorized" element={<h1>Unauthorized</h1>} />
          {/* redirect default ke /home jika login */}
          <Route
            path="*"
            element={
              isAuthenticated ? (
                <Navigate to="/home" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
