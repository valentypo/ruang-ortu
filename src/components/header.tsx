import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"

type NavItem = {
  label: string
  href: string
  active?: boolean
}

const navItems: NavItem[] = [
  { label: "Beranda", href: "#", active: true },
  { label: "Video", href: "#video" },
  { label: "Artikel", href: "#artikel" },
  { label: "Forum", href: "#forum" },
  { label: "Jurnal", href: "#jurnal" },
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
        <a href="#" className="flex items-center gap-2" aria-label="RuangOrtu">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-(--brand) text-(--brand-contrast) text-sm font-bold">
            R
          </span>
          <span className="text-sm font-semibold text-(--foreground) sm:text-base">RuangOrtu</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-2">
            {navItems.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={[
                    "group relative rounded-full px-3 py-1 text-sm transition-colors",
                    item.active ? "bg-(--brand) text-(--brand-contrast)" : "text-(--muted) hover:text-(--foreground)",
                  ].join(" ")}
                >
                  {item.label}
                  {!item.active && (
                    <span className="pointer-events-none absolute inset-x-2 -bottom-px h-px scale-x-0 bg-(--border) transition-transform group-hover:scale-x-100" />
                  )}
                </a>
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
      <div id="mobile-nav" hidden={!open} className="md:hidden">
        <ul className="space-y-1 border-t border-(--border) bg-(--surface) px-4 py-3">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={item.active ? "page" : undefined}
                className={[
                  "block rounded-lg px-3 py-2 text-sm transition-colors",
                  item.active ? "bg-(--brand) text-(--brand-contrast)" : "text-(--foreground)/80 hover:bg-(--bg)",
                ].join(" ")}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
