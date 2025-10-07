import { GoogleLogin } from "@react-oauth/google";
import type { CredentialResponse } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import api from "../../api/api.ts";
import axios from "axios";
import { useAuth } from "../context/AuthContext.tsx";

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function SignupPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleGoogleSuccess = async (
    credentialResponse: CredentialResponse
  ) => {
    if (!credentialResponse.credential) return;

    try {
      const { data } = await api.post(
        `${backendURL}/api/auth/google/signup`,
        { token: credentialResponse.credential },
        { withCredentials: true }
      );
      localStorage.setItem("accessToken", data.accessToken);

      await login(data.accessToken);
      alert(data.message);

      navigate("/dashboard", { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        alert(error.response.data.message);
      } else {
        alert("Signup failed. Please try again.");
      }
      console.error("Signup failed:", error);
    }
  };

  const handleGoogleError = () => {
    console.error("Google login failed");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="text-2xl font-bold mb-4">Sign up with Google</h1>

      <GoogleLogin
        onSuccess={handleGoogleSuccess}
        onError={handleGoogleError}
      />

      <p className="text-sm text-gray-600 mt-4">
        Already have an account?
        <span
          onClick={() => navigate("/login")}
          className="text-blue-600 hover:underline cursor-pointer ml-1"
        >
          Log in here!
        </span>
      </p>
    </div>
  );
}
