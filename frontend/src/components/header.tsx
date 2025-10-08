import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Home,
  Play,
  BookText,
  MessageSquare,
  BarChart2,
  User,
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
  { label: "Beranda", to: "/", icon: <Home size={16} /> },
  { label: "Video", to: "/video", icon: <Play size={16} /> },
  { label: "Artikel", to: "/artikel", icon: <BookText size={16} /> },
  { label: "Forum", to: "/forum", icon: <MessageSquare size={16} /> },
  { label: "Jurnal", to: "/jurnal", icon: <BarChart2 size={16} /> },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [elevated, setElevated] = useState(false);
  const { user } = useAuth(); // Use the auth context instead of local state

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
          to="/dashboard"
          className="flex items-center gap-2 text-sm font-medium text-(--muted) hover:text-(--foreground) transition-colors border border-(--border) px-3 py-1.5 rounded-full"
        >
          <User size={16} />
          <span>{user.username}</span>
        </NavLink>
      );
    }

    return (
      <NavLink
        to="/login"
        className="text-sm font-medium text-(--muted) hover:text-(--foreground) transition-colors border border-(--border) px-3 py-1.5 rounded-full"
      >
        Masuk
      </NavLink>
    );
  };

  return (
    <header
      className={[
        "sticky top-0 z-20 border-b border-(--border) bg-(--surface)/95 backdrop-blur supports-[backdrop-filter]:bg-(--surface)/85",
        elevated ? "shadow-sm" : "",
      ].join(" ")}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        {/* Left: Brand */}
        <NavLink
          to="/"
          className="flex items-center gap-2"
          onClick={() => setOpen(false)}
          aria-label="RuangOrtu"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-(--brand) text-(--brand-contrast) text-sm font-bold">
            R
          </span>
          <span className="text-sm font-semibold text-(--foreground) sm:text-base">
            RuangOrtu
          </span>
        </NavLink>

        {/* Center: Nav */}
        <nav className="hidden md:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
          <ul className="flex items-center gap-2">
            {navItems.map((item) => (
              <li key={item.label} className="relative">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      "group relative rounded-full px-3 py-1.5 text-sm flex items-center gap-1 transition-colors",
                      isActive
                        ? "bg-(--brand) text-(--brand-contrast)"
                        : "text-(--muted) hover:text-(--foreground)",
                    ].join(" ")
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.icon}
                      {item.label}
                      {!isActive && (
                        <span className="pointer-events-none absolute inset-x-2 -bottom-px h-px scale-x-0 bg-(--border) transition-transform group-hover:scale-x-100" />
                      )}
                      {isActive ? (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-(--brand)"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 30,
                          }}
                        />
                      ) : null}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Auth */}
        <div className="hidden md:flex items-center gap-2">
          <AuthSection />
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center rounded-md border border-(--border) bg-(--surface) p-2 text-(--foreground) md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="md:hidden overflow-hidden border-t border-(--border) bg-(--surface)"
          >
            <ul className="space-y-1 px-4 py-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <NavLink
                    to={item.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      [
                        "flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors",
                        isActive
                          ? "bg-(--brand) text-(--brand-contrast)"
                          : "text-(--foreground)/80 hover:bg-(--bg)",
                      ].join(" ")
                    }
                  >
                    {item.icon}
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <hr className="border-(--border)" />
              <li className="flex justify-between px-1">
                {user ? (
                  <NavLink
                    to="/dashboard"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 text-sm font-medium text-(--foreground) hover:text-(--brand) transition"
                  >
                    <User size={16} />
                    <span>{user.username}</span>
                  </NavLink>
                ) : (
                  <NavLink
                    to="/signin"
                    onClick={() => setOpen(false)}
                    className="text-sm font-medium text-(--foreground) hover:text-(--brand) transition"
                  >
                    Masuk
                  </NavLink>
                )}
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
