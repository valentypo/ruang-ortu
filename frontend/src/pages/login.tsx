import { GoogleLogin } from "@react-oauth/google";
import type { CredentialResponse } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import api from "../../api/api.ts";
import axios from "axios";
import { useAuth } from "../context/AuthContext.tsx";

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleGoogleAuth = async (credentialResponse: CredentialResponse) => {
    if (!credentialResponse.credential) return;

    try {
      const { data } = await api.post(
        `${backendURL}/api/auth/google/signup-login`,
        { token: credentialResponse.credential },
        { withCredentials: true }
      );

      await login(data.accessToken);

      alert(data.message);
      console.log("User:", data.user);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        alert(error.response.data.message);
      } else {
        alert("Google authentication failed. Please try again.");
      }
      console.error("Google auth failed:", error);
    }
  };

  const handleGoogleError = () => {
    console.error("Google authentication failed");
    alert("Google authentication failed. Please try again.");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-4">
        Sign in or Sign up with Google
      </h1>

      <GoogleLogin onSuccess={handleGoogleAuth} onError={handleGoogleError} />

      <p className="text-sm text-gray-600 mt-4">
        Continue with your Google account to access your dashboard.
      </p>
    </div>
  );
}
