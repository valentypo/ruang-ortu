import { GoogleLogin } from "@react-oauth/google";
import type { CredentialResponse } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import api from "../../api/api.ts";
import axios from "axios";
import { useAuth } from "../context/AuthContext.tsx";
import { motion } from "framer-motion";
import KluargaBahagia from "../assets/keluargaBahagia.jpg";
import foto2 from "../assets/kluargabahagia2.png";
import foto3 from "../assets/kluargabahagia3.png";
import foto4 from "../assets/kluargabahagia4.png";
import foto5 from "../assets/kluargabahagia5.png";
import foto6 from "../assets/kluargabahagia6.png";
import foto7 from "../assets/kluargabahagia7.png";
import foto8 from "../assets/kluargabahagia8.png";
import foto9 from "../assets/kluargabahagia9.png";
import foto10 from "../assets/kluargabahagia10.png";
import foto11 from "../assets/kluargabahagia11.png";
import foto12 from "../assets/kluargabahagia12.png";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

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

      toast.success("Login berhasil! Mengalihkan...", {
        position: "bottom-right",
        autoClose: 2000,
        theme: "light",
      });

      navigate("/profile", { replace: true });
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message, {
          position: "bottom-right",
          autoClose: 3000,
          theme: "light",
        });
      } else {
        toast.error("Autentikasi Google gagal. Silakan coba lagi.", {
          position: "bottom-right",
          autoClose: 3000,
          theme: "light",
        });
      }
    }
  };

  const handleGoogleError = () => {
    toast.error("Autentikasi Google gagal. Silakan coba lagi.", {
      position: "bottom-right",
      autoClose: 3000,
      theme: "colored",
    });
  };

  const images = [
    KluargaBahagia,
    foto2,
    foto3,
    foto4,
    foto5,
    foto6,
    foto7,
    foto8,
    foto9,
    foto10,
    foto11,
    foto12,
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-(--surface-2) overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-4 gap-1">
        {images.map((img, index) => (
          <motion.img
            key={index}
            src={img}
            alt="Keluarga bahagia"
            className="w-full h-full object-cover opacity-50"
            animate={{
              scale: [1, 1.02, 1],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              repeatType: "loop",
              delay: index * 0.3,
            }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-black/30 backdrop-blur-[5px]"></div>

      {/* Login card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: -30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 bg-(--surface-1) border-2 border-(--border) rounded-3xl shadow-xl max-w-lg w-full p-12 text-(--text-1) space-y-6"
      >
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-3xl md:text-4xl font-extrabold text-(--brand) text-center"
        >
          Selamat Datang!
        </motion.h1>

        <p className="text-(--text-2) text-center text-base md:text-lg leading-relaxed">
          Login untuk <span className="font-bold">mengakses fitur</span> dan{" "}
          <span className="font-bold">bergabung dengan komunitas</span>.
        </p>

        <div className="flex justify-center mt-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <GoogleLogin
              onSuccess={handleGoogleAuth}
              onError={handleGoogleError}
            />
          </motion.div>
        </div>

        <p className="text-(--text-3) text-center text-sm md:text-base mt-2 leading-relaxed">
          Cepat, aman, dan mudah.
        </p>
      </motion.div>
    </div>
  );
}
