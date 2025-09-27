// src/components/ProtectedRoute.jsx
import { useEffect, useState } from "react";
import { auth } from "../config/firebase";
import { Navigate } from "react-router-dom";

const ADMIN_EMAIL = "anjalichouhan2277@gmail.com";

const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user?.email === ADMIN_EMAIL) {
        setIsAdmin(true);
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return <p className="text-center mt-10">Checking access...</p>;

  // ✅ Agar admin-only page hai aur admin login nahi hai → redirect to login
  if (!isAdmin) return <Navigate to="/admin-login" />;

  return children;
};

export default ProtectedRoute;