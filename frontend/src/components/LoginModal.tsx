import React from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

interface LoginModalProps {
  isOpen: boolean;
  onClose: (shouldGoBack?: boolean) => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLoginClick = () => {
    onClose(false);
    navigate("/login");
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/30 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="bg-(--surface-1) border-2 border-(--border) rounded-2xl shadow-lg w-[90%] max-w-sm p-6 relative text-(--text-1)"
      >
        {/* Close Button */}
        <button
          className="absolute top-3 right-3 text-(--text-3) hover:text-(--brand) transition-colors"
          onClick={() => onClose(true)}
        >
          <X size={20} />
        </button>

        {/* Modal Title */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="text-2xl md:text-3xl font-extrabold mb-2 text-(--brand) drop-shadow-md"
        >
          Selamat Datang!
        </motion.h2>

        <p className="text-(--text-2) mb-4 text-sm md:text-base">
          Untuk dapat menggunakan <span className="font-bold">semua fitur</span>{" "}
          dan bergabung di <span className="font-bold">komunitas</span>, silakan{" "}
          <span className="font-bold text-(--brand)">
            login terlebih dahulu
          </span>
          .
        </p>
        <p className="text-(--text-3) mb-6 text-sm md:text-base">
          <span className="font-bold">Prosesnya cepat</span> dan{" "}
          <span className="font-bold">mudah</span>.
        </p>

        {/* Login Button */}
        <motion.button
          onClick={handleLoginClick}
          whileHover={{ scale: 1.05, filter: "brightness(1.1)" }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-(--brand) text-(--brand-contrast) py-2 rounded-xl transition"
        >
          Login / Sign up
        </motion.button>
      </motion.div>
    </div>
  );
};

export default LoginModal;
