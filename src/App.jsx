import React from "react";
import { queryClientInstance } from "@/lib/query-client";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import PageNotFound from "@lib/PageNotFound";
import { AuthProvider, useAuth } from "@lib/AuthContext";
import UserNotRegisteredError from "@components/UserNotRegisteredError";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Rutas principales */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
