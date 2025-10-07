import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import LoginModal from "../components/LoginModal";
import { useNavigate } from "react-router-dom";

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { user, loading } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      setShowLoginModal(true);
    }
  }, [user, loading]);

  const handleCloseModal = () => {
    setShowLoginModal(false);
    navigate(-1);
  };

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>;
  }

  if (!user) {
    return <LoginModal isOpen={showLoginModal} onClose={handleCloseModal} />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
