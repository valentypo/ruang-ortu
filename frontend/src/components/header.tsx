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
  { label: "Video", to: "/videos", icon: <Play size={16} /> },
  { label: "Artikel", to: "/artikel", icon: <BookText size={16} /> },
  { label: "Forum", to: "/forum", icon: <MessageSquare size={16} /> },
  { label: "Jurnal", to: "/jurnal", icon: <BarChart2 size={16} /> },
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
        <div className="flex items-center gap-2">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              [
                "flex items-center gap-2 text-sm font-medium transition-colors border border-(--border) px-3 py-1.5 rounded-full",
                isActive
                  ? "bg-(--brand) text-(--brand-contrast) border-transparent"
                  : "text-(--muted) hover:text-(--foreground) hover:bg-(--brand)/10",
              ].join(" ")
            }
          >
            <User size={16} />
            <span>{user.username}</span>
          </NavLink>
        </div>
      );
    }

    return (
      <NavLink
        to="/login"
        className="text-sm font-medium text-(--muted) hover:text-(--foreground) hover:bg-(--brand)/10 transition-colors border border-(--border) px-3 py-1.5 rounded-full"
      >
        Masuk
      </NavLink>
    );
  };

  // Update mobile menu auth section too
  const MobileAuthSection = () => {
    if (user) {
      return (
        <NavLink
          to="/dashboard"
          onClick={() => setOpen(false)}
          className={({ isActive }) =>
            [
              "flex items-center gap-2 text-sm font-medium transition-colors rounded-lg px-3 py-2",
              isActive
                ? "bg-(--brand) text-(--brand-contrast)"
                : "text-(--foreground) hover:text-(--brand) hover:bg-(--brand)/10",
            ].join(" ")
          }
        >
          <User size={16} />
          <span>{user.username}</span>
        </NavLink>
      );
    }

    return (
      <NavLink
        to="/login"
        onClick={() => setOpen(false)}
        className="text-sm font-medium text-(--foreground) hover:text-(--brand) transition"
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
        <div className="hidden md:flex items-center gap-2" key={user ? 'logged-in' : 'logged-out'}>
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
              <li className="flex justify-between px-1" key={user ? 'logged-in' : 'logged-out'}>
                <MobileAuthSection />
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}