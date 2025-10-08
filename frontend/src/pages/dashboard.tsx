import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import api from "../../api/api.ts";

type User = {
  _id: string;
  username: string;
  email: string;
  picture?: string;
};

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function DashboardPage() {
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
      await api.post(`${backendURL}/api/auth/logout`, {}, { withCredentials: true });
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
      <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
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

      <AnimatePresence>
        {showLogoutConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="bg-white rounded-xl p-6 shadow-lg w-[90%] max-w-sm text-center"
            >
              <h3 className="text-lg font-semibold text-gray-800">
                Keluar dari akun?
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Apakah Anda yakin ingin keluar dari akun Anda?
              </p>

              <div className="flex justify-center gap-3 mt-5">
                <button
                  onClick={() => setShowLogoutConfirm(false)}
                  className="border border-blue-400 text-blue-500 hover:bg-blue-50 px-4 py-2 rounded-md transition"
                >
                  Batal
                </button>
                <button
                  onClick={handleLogoutConfirm}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md transition"
                >
                  Keluar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}