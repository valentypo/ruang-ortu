import { Button } from "../../components/ui/button";
import { ArrowRight, BookOpenText, StarIcon } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "../../assets/parenting3.jpg";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden min-h-screen flex items-center -mt-20"
      style={{ backgroundColor: "var(--bg)" }}
    >
      <div className="relative grid gap-8 py-12 px-4 sm:py-16 md:px-8 lg:px-16 xl:px-24 md:grid-cols-2 md:items-center md:gap-12 lg:py-24 max-w-7xl mx-auto">
        {/* Left text column */}
        <motion.div
          className="space-y-4 sm:space-y-6"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15, delayChildren: 0.1 },
            },
          }}
        >
          {/* Badge */}
          <motion.div
            className="inline-block rounded-full px-3 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-medium badge-glow"
            style={{
              backgroundColor: "var(--brand-light)",
              color: "var(--brand-dark)",
            }}
            variants={{
              hidden: { opacity: 0, scale: 0.9 },
              visible: { opacity: 1, scale: 1 },
            }}
            transition={{ type: "spring", stiffness: 250, damping: 18 }}
            whileHover={{ scale: 1.05 }}
          >
            Platform Parenting #1 di Indonesia
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
            style={{ color: "var(--text-1)" }}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Kembangkan Anak dengan{" "}
            <span className="relative inline-block gradient-text">
              <span className="relative z-10">Ilmu yang Tepat</span>
              <motion.span
                className="absolute bottom-1 left-0 h-3 -z-0 rounded"
                style={{ backgroundColor: "var(--brand-light)" }}
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
              />
            </span>
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            className="text-base sm:text-lg md:text-xl leading-relaxed"
            style={{ color: "var(--text-2)" }}
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            Akses video edukasi, artikel praktis, dan komunitas supportif untuk
            membantu Anda menjadi orang tua yang lebih percaya diri.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-col gap-3 sm:flex-row pt-2"
            variants={{
              hidden: { opacity: 0, y: 15 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5 }}
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="group transition-all duration-300 hover:shadow-2xl button-glow"
                style={{
                  backgroundColor: "var(--brand)",
                  color: "var(--brand-contrast)",
                }}
              >
                Mulai Sekarang
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant="outline"
                size="lg"
                className="transition-all duration-300 hover:shadow-lg"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-2)",
                  backgroundColor: "var(--surface-1)",
                }}
              >
                Lihat Fitur
              </Button>
            </motion.div>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 pt-4 text-sm"
            style={{ color: "var(--text-3)" }}
            variants={{
              hidden: { opacity: 0, y: 10 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <motion.span
              className="font-medium text-base sm:text-lg"
              style={{ color: "var(--text-2)" }}
              animate={{
                opacity: [0.7, 1, 0.7],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              8,000+ orang tua
            </motion.span>

            <div
              className="hidden sm:block h-4 w-px"
              style={{ backgroundColor: "var(--border)" }}
            />

            <motion.span
              className="flex items-center gap-1"
              whileHover={{ scale: 1.05 }}
            >
              <motion.span
                className="text-yellow-500"
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              >
                <StarIcon size={16} fill="currentColor" stroke="none" className="text-yellow-500" />
              </motion.span>
              4.9/5 rating
            </motion.span>
          </motion.div>
        </motion.div>

        {/* Right image column */}
        <motion.div
          className="relative order-first md:order-last"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          <motion.div
            className="relative overflow-hidden rounded-3xl shadow-2xl image-glow"
            whileHover={{ scale: 1.02, rotate: 1 }}
            transition={{ duration: 0.3 }}
          >
            <motion.img
              src={heroImage}
              alt="foto orang tua dengan anak"
              className="h-full w-full object-cover"
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            />
            <div className="absolute inset-0 shimmer" />
          </motion.div>

          {/* Floating Info Card */}
          <motion.div
            className="absolute -bottom-4 left-4 sm:-bottom-6 sm:left-6 md:-left-6 rounded-xl p-3 sm:p-4 shadow-xl backdrop-blur-sm card-float"
            style={{
              backgroundColor: "var(--surface-1)",
              border: "1px solid var(--border)",
            }}
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 1,
              type: "spring",
              bounce: 0.4,
            }}
            whileHover={{ y: -10, scale: 1.05 }}
          >
            <div className="flex items-center gap-3">
              <motion.div
                className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-lg"
                style={{ backgroundColor: "var(--brand-light)" }}
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
              >
                <BookOpenText className="h-6 w-6 text-(--brand)" />
              </motion.div>
              <div>
                <motion.div
                  className="text-xs sm:text-sm font-semibold"
                  style={{ color: "var(--text-1)" }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                >
                  100+ Artikel
                </motion.div>
                <motion.div
                  className="text-xs"
                  style={{ color: "var(--text-3)" }}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.3 }}
                >
                  Berbasis riset ilmiah
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative divider line */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40%] h-[1px]"
        style={{ backgroundColor: "var(--border)" }}
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: "40%", opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      />

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }

        .card-float {
          animation: float 4s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); }
          50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.5); }
        }

        .badge-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }

        .button-glow:hover {
          animation: pulse-glow 1.5s ease-in-out infinite;
        }

        .image-glow::before {
          content: '';
          position: absolute;
          inset: -2px;
          background: linear-gradient(45deg, var(--brand), var(--accent-1), var(--accent-2), var(--brand));
          border-radius: 1.5rem;
          opacity: 0;
          transition: opacity 0.3s;
          z-index: -1;
          filter: blur(20px);
        }

        .image-glow:hover::before {
          opacity: 0.6;
        }

        .shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          animation: shimmer 3s infinite;
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--brand) 0%, var(--brand-dark) 100%);
          -webkit-background-clip: text;
          background-clip: text;
        }
      `}</style>
    </section>
  );
}