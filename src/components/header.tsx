import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { NavLink } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"

type NavItem = {
  label: string
  to: string
}

const navItems: NavItem[] = [
  { label: "Beranda", to: "/" },
  { label: "Video", to: "/video" },
  { label: "Artikel", to: "/artikel" },
  { label: "Forum", to: "/forum" },
  { label: "Jurnal", to: "/jurnal" },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [elevated, setElevated] = useState(false)

  useEffect(() => {
    const onScroll = () => setElevated(window.scrollY > 2)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={[
        "sticky top-0 z-20 border-b border-(--border) bg-(--surface)/95 backdrop-blur supports-[backdrop-filter]:bg-(--surface)/85",
        elevated ? "shadow-sm" : "",
      ].join(" ")}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        {/* Brand */}
        <NavLink to="/" className="flex items-center gap-2" aria-label="RuangOrtu" onClick={() => setOpen(false)}>
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-(--brand) text-(--brand-contrast) text-sm font-bold">
            R
          </span>
          <span className="text-sm font-semibold text-(--foreground) sm:text-base">RuangOrtu</span>
        </NavLink>

        {/* Desktop nav */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-2">
            {navItems.map((item) => (
              <li key={item.label} className="relative">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    [
                      "group relative rounded-full px-3 py-1 text-sm transition-colors",
                      isActive ? "bg-(--brand) text-(--brand-contrast)" : "text-(--muted) hover:text-(--foreground)",
                    ].join(" ")
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {!isActive && (
                        <span className="pointer-events-none absolute inset-x-2 -bottom-px h-px scale-x-0 bg-(--border) transition-transform group-hover:scale-x-100" />
                      )}
                      {isActive ? (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-(--brand)"
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      ) : null}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile toggle */}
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

      {/* Mobile panel */}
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
                        "block rounded-lg px-3 py-2 text-sm transition-colors",
                        isActive ? "bg-(--brand) text-(--brand-contrast)" : "text-(--foreground)/80 hover:bg-(--bg)",
                      ].join(" ")
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}