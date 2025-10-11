import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Home,
  Play,
  BookText,
  MessageSquare,
  BarChart2,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "../context/AuthContext";

type NavItem = {
  label: string;
  to: string;
  icon: React.ReactNode;
};

const navItems: NavItem[] = [
  { label: "Beranda", to: "/", icon: <Home size={18} /> },
  { label: "Video", to: "/videos", icon: <Play size={18} /> },
  { label: "Artikel", to: "/artikel", icon: <BookText size={18} /> },
  { label: "Forum", to: "/forum", icon: <MessageSquare size={18} /> },
  { label: "Jurnal", to: "/jurnal", icon: <BarChart2 size={18} /> },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 2);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const AuthSection = () => {
    if (user) {
      return (
        <NavLink
          to="/profile"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            setOpen(false);
          }}
          className={({ isActive }) =>
            [
              "flex items-center gap-2.5 text-sm font-semibold transition-all duration-300 border-2 px-4 py-2 rounded-full group",
              isActive
                ? "bg-(--brand) text-(--brand-contrast) border-(--brand) shadow-lg shadow-(--brand)/30"
                : "text-(--text-2) hover:text-(--brand) border-(--border) hover:border-(--brand-light) hover:bg-(--brand-light)/20",
            ].join(" ")
          }
        >
          <div className="w-7 h-7 rounded-full bg-(--brand) text-(--brand-contrast) flex items-center justify-center font-bold text-xs overflow-hidden group-hover:scale-110 transition-transform duration-300">
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.username}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = "";
                }}
              />
            ) : (
              user.username.charAt(0).toUpperCase()
            )}
          </div>
          <span className="hidden sm:inline">{user.username}</span>
        </NavLink>
      );
    }

    return (
      <NavLink
        to="/login"
        className="text-sm font-semibold text-(--text-2) hover:text-(--brand) hover:bg-(--brand-light)/20 transition-all duration-300 border-2 border-(--border) hover:border-(--brand-light) px-5 py-2 rounded-full"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setOpen(false);
        }}
      >
        Masuk
      </NavLink>
    );
  };

  const MobileAuthSection = () => {
    if (user) {
      return (
        <NavLink
          to="/profile"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            setOpen(false);
          }}
          className={({ isActive }) =>
            [
              "flex items-center gap-3 text-sm font-semibold transition-colors rounded-xl px-4 py-3",
              isActive
                ? "bg-(--brand) text-(--brand-contrast)"
                : "text-(--text-1) hover:text-(--brand) hover:bg-(--brand-light)/20",
            ].join(" ")
          }
        >
          <div className="w-8 h-8 rounded-full bg-(--brand) text-(--brand-contrast) flex items-center justify-center font-bold text-sm">
            {user.picture ? (
              <img
                src={user.picture}
                alt={user.username}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.onerror = null;
                  target.src = "";
                }}
              />
            ) : (
              user.username.charAt(0).toUpperCase()
            )}
          </div>
          <span>{user.username}</span>
        </NavLink>
      );
    }

    return (
      <NavLink
        to="/login"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: "smooth" });
          setOpen(false);
        }}
        className="text-sm font-semibold text-(--text-1) hover:text-(--brand) transition px-4 py-3 hover:bg-(--brand-light)/20 rounded-xl"
      >
        Masuk
      </NavLink>
    );
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-(--surface)/90 backdrop-blur-lg border-b border-(--border) shadow-sm transition-all duration-300">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">
        {/* Left: Brand with Logo */}
        <NavLink
          to="/"
          className="flex items-center gap-3 group"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            setOpen(false);
          }}
          aria-label="RuangOrtu"
        >
          {/* Placeholder for logo - replace with your image */}
          <div className="relative">
            <div className="w-11 h-11 rounded-2xl bg-(--brand) flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300 shadow-lg shadow-(--brand)/30">
              <img
                src="/logo-placeholder.png"
                alt="RuangOrtu Logo"
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback if image doesn't exist
                  e.currentTarget.style.display = "none";
                  e.currentTarget.parentElement!.innerHTML =
                    '<span class="text-white font-bold text-xl">R</span>';
                }}
              />
            </div>
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-(--accent-3) rounded-full animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="text-base md:text-lg font-bold text-(--text-1) group-hover:text-(--brand) transition-colors duration-300">
              RuangOrtu
            </span>
            <span className="text-[10px] text-(--text-3) font-medium hidden sm:block">
              Parenting Partner
            </span>
          </div>
        </NavLink>

        {/* Center: Nav with enhanced styling */}
        <nav className="hidden md:flex items-center gap-2 absolute left-1/2 -translate-x-1/2">
          <ul className="flex items-center gap-1 bg-(--surface-2) rounded-full p-1.5 border-2 border-(--border) overflow-visible">
            {navItems.map((item) => (
              <li key={item.label} className="relative">
                <NavLink
                  to={item.to}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                    setOpen(false);
                  }}
                  className={({ isActive }) =>
                    [
                      "group relative rounded-full px-4 py-2.5 text-sm font-semibold flex items-center gap-2 transition-all duration-300",
                      isActive
                        ? "text-(--brand-contrast)"
                        : "text-(--text-2) hover:text-(--brand)",
                    ].join(" ")
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`${
                          isActive
                            ? "text-white"
                            : "text-(--text-2) group-hover:text-(--brand)"
                        } transition-colors duration-300 flex items-center gap-2 z-10`}
                      >
                        <span
                          className={
                            isActive
                              ? "text-white"
                              : "text-(--text-2) group-hover:text-(--brand) transition-colors"
                          }
                        >
                          {item.icon}
                        </span>
                        <span className="relative z-10">{item.label}</span>
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 z-0 rounded-full bg-(--brand) shadow-lg shadow-(--brand)/30"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Auth */}
        <div
          className="hidden md:flex items-center gap-3"
          key={user ? "logged-in" : "logged-out"}
        >
          <AuthSection />
        </div>

        {/* Mobile menu toggle with enhanced button */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-xl border-2 border-(--border) bg-(--surface-1) p-2.5 text-(--text-1) md:hidden hover:bg-(--brand-light)/20 hover:border-(--brand-light) transition-all duration-300"
        >
          <motion.div
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </motion.div>
        </button>
      </div>

      {/* Mobile Panel with enhanced design */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="md:hidden overflow-hidden border-t-2 border-(--border) bg-(--surface-1)"
          >
            <ul className="space-y-1.5 px-4 py-4">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <NavLink
                    to={item.to}
                    onClick={() => {
                      window.scrollTo({ top: 0, behavior: "smooth" });
                      setOpen(false);
                    }}
                    className={({ isActive }) =>
                      [
                        "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300",
                        isActive
                          ? "bg-(--brand) text-(--brand-contrast) shadow-lg shadow-(--brand)/30"
                          : "text-(--text-2) hover:bg-(--brand-light)/20 hover:text-(--brand)",
                      ].join(" ")
                    }
                  >
                    {item.icon}
                    {item.label}
                  </NavLink>
                </motion.li>
              ))}
              <hr className="border-(--border) my-3" />
              <motion.li
                className="flex justify-between px-1"
                key={user ? "logged-in" : "logged-out"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <MobileAuthSection />
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
