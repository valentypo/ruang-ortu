import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx";
import { ConfirmDialog } from "../components/confirm-dialog.tsx";
import api from "../../api/api.ts";

type User = {
  _id: string;
  username: string;
  email: string;
  picture?: string;
};

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function UserProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        if (!token) throw new Error("Your session expired, please login");

        const { data } = await api.get(`${backendURL}/api/auth/profile`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        });

        setUser(data.user);
      } catch (err: any) {
        console.error("Error fetching profile:", err);
        setError(
          err.response?.data?.message || err.message || "Failed to load profile"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleLogoutConfirm = async () => {
    try {
      await api.post(
        `${backendURL}/api/auth/logout`,
        {},
        { withCredentials: true }
      );
      logout();
      localStorage.removeItem("accessToken");
      setUser(null);

      setShowLogoutConfirm(false);
      alert("You've been logged out successfully.");
      navigate("/login", { replace: true });
    } catch (err: any) {
      console.error("Logout failed:", err);
      alert(
        err.response?.data?.message ||
          err.message ||
          "Failed to log out. Please try again."
      );
    }
  };

  if (loading) return <div>Loading profile...</div>;
  if (error) return <div className="text-red-500">Error: {error}</div>;

  return (
    <div className="p-4 max-w-md mx-auto mt-8 border rounded shadow relative">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      {user && (
        <div className="flex flex-col items-center">
          {user.picture && (
            <img
              src={user.picture}
              alt="Profile"
              className="w-24 h-24 rounded-full mb-4"
            />
          )}
          <p>
            <strong>Username:</strong> {user.username}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <button
            onClick={() => setShowLogoutConfirm(true)}
            className="mt-6 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition"
          >
            Logout
          </button>
        </div>
      )}

      <ConfirmDialog
        open={showLogoutConfirm}
        title="Keluar dari akun?"
        message="Apakah Anda yakin ingin keluar dari akun Anda?"
        confirmText="Keluar"
        cancelText="Batal"
        onConfirm={handleLogoutConfirm}
        onCancel={() => setShowLogoutConfirm(false)}
      />
    </div>
  );
}
