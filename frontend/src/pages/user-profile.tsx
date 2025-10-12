import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.tsx";
import { ConfirmDialog } from "../components/confirm-dialog.tsx";
import {
  LogOut,
  Mail,
  User,
  Shield,
  Calendar,
  CheckCircle,
} from "lucide-react";
import { motion } from "framer-motion";
import api from "../../api/api.ts";
import { toast } from "react-toastify";

type UserType = {
  _id: string;
  username: string;
  email: string;
  picture?: string;
};

const backendURL = import.meta.env.VITE_BACKEND_URL;

export default function UserProfilePage() {
  const [user, setUser] = useState<UserType | null>(null);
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
      toast.success("Logout successful! Redirecting...", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });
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

  if (error)
    return (
      <div className="flex justify-center items-center h-screen bg-(--bg) px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-(--surface) border-2 border-red-200 text-red-700 px-6 py-4 rounded-2xl shadow-lg max-w-md w-full"
        >
          <p className="font-semibold text-base mb-2">Error</p>
          <p className="text-sm">{error}</p>
        </motion.div>
      </div>
    );

  return (
    <div className="min-h-screen bg-(--bg) flex items-center justify-center px-4 mt-5 md:-mt-10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl w-full"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-(--text-1) mb-2">
            Akun Saya
          </h1>
        </motion.div>

        {user && (
          <div className="space-y-10">
            {/* Profile Header Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-8 bg-(--surface) rounded-3xl p-8 border border-(--border)"
            >
              {/* Profile Picture */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="relative flex-shrink-0"
              >
                {user.picture ? (
                  <img
                    src={user.picture}
                    alt="Profile"
                    className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl object-cover border-2 border-(--border) shadow-sm"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = "";
                    }}
                  />
                ) : (
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-(--brand-light) border-2 border-(--brand) flex items-center justify-center shadow-sm">
                    <User
                      className="w-14 h-14 text-(--brand)"
                      strokeWidth={1.5}
                    />
                  </div>
                )}

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                  className="absolute -bottom-2 -right-2 w-9 h-9 bg-(--brand) rounded-full flex items-center justify-center shadow-md border-2 border-(--surface)"
                >
                  <Shield
                    className="w-5 h-5 text-(--brand-contrast)"
                    strokeWidth={2.5}
                  />
                </motion.div>
              </motion.div>

              {/* User Info Summary */}
              <div className="flex-1 text-center sm:text-left">
                <h2 className="text-3xl font-bold text-(--text-1) mb-2">
                  {user.username}
                </h2>
                <p className="text-base text-(--text-3) mb-4">{user.email}</p>
                <div className="inline-flex items-center gap-2 bg-(--brand-light) text-(--brand-dark) px-4 py-2 rounded-full text-sm font-medium">
                  <CheckCircle className="w-4 h-4" strokeWidth={2.5} />
                  Active Account
                </div>
              </div>
            </motion.div>

            {/* Information Cards Grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="grid sm:grid-cols-2 gap-6"
            >
              {/* Username Card */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35 }}
                whileHover={{
                  boxShadow: "0 4px 16px rgba(59, 130, 246, 0.1)",
                }}
                className="bg-(--surface) border border-(--border) rounded-2xl p-6 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-(--brand-light) flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-(--brand)" strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-(--text-3) mb-1.5 uppercase tracking-wider">
                      Username
                    </p>
                    <p className="text-lg font-semibold text-(--text-1) truncate">
                      {user.username}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Email Card */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                whileHover={{
                  boxShadow: "0 4px 16px rgba(59, 130, 246, 0.1)",
                }}
                className="bg-(--surface) border border-(--border) rounded-2xl p-6 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-(--brand-light) flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-(--brand)" strokeWidth={2} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-(--text-3) mb-1.5 uppercase tracking-wider">
                      Email
                    </p>
                    <p className="text-lg font-semibold text-(--text-1) truncate">
                      {user.email}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Member Since Card */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
                whileHover={{
                  boxShadow: "0 4px 16px rgba(59, 130, 246, 0.1)",
                }}
                className="bg-(--surface) border border-(--border) rounded-2xl p-6 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-(--brand-light) flex items-center justify-center flex-shrink-0">
                    <Calendar
                      className="w-6 h-6 text-(--brand)"
                      strokeWidth={2}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-(--text-3) mb-1.5 uppercase tracking-wider">
                      Member Sejak
                    </p>
                    <p className="text-lg font-semibold text-(--text-1)">
                      {new Date().toLocaleDateString("id", {
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Account Status Card */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{
                  boxShadow: "0 4px 16px rgba(59, 130, 246, 0.1)",
                }}
                className="bg-(--surface) border border-(--border) rounded-2xl p-6 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-(--brand-light) flex items-center justify-center flex-shrink-0">
                    <Shield
                      className="w-6 h-6 text-(--brand)"
                      strokeWidth={2}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-(--text-3) mb-1.5 uppercase tracking-wider">
                      Status Akun
                    </p>
                    <p className="text-lg font-semibold text-(--brand)">
                      Verified
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Logout Section */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="pt-4"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setShowLogoutConfirm(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-(--brand) hover:bg-(--hover-brand) text-(--brand-contrast) px-8 py-4 rounded-2xl transition-colors duration-200 shadow-md font-semibold text-base"
              >
                <LogOut className="w-5 h-5" strokeWidth={2} />
                Logout dari Akun
              </motion.button>
            </motion.div>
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
      </motion.div>
    </div>
  );
}
