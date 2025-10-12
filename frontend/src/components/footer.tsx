import { Mail, Instagram, Facebook, Youtube } from "lucide-react";
import Logo from "../assets/logo-ruangortu.png";

export default function Footer() {
  return (
    <footer className="border-t border-(--border) bg-(--surface-2) text-(--text-2)">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-4 items-start">
          {/* Brand */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="relative flex items-center justify-center">
                <img
                  src={Logo}
                  alt="RuangOrtu Logo"
                  className="w-12 h-12 object-contain transition-transform duration-300 hover:scale-105"
                  draggable="false"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.parentElement!.innerHTML =
                      '<span class="text-white font-bold text-2xl">R</span>';
                  }}
                />
              </div>
              <span className="text-xl font-bold text-(--text-1)">RuangOrtu</span>
            </div>
            <p className="max-w-md text-sm text-(--text-3)">
              Platform edukasi parenting berbasis ilmiah untuk membantu Anda
              mengasuh anak dengan lebih percaya diri dan bahagia.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              {[
                { icon: Instagram, label: "Instagram" },
                { icon: Facebook, label: "Facebook" },
                { icon: Youtube, label: "YouTube" },
              ].map(({ icon: Icon, label }, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-(--surface-3) text-(--text-2) border border-(--border)
                             hover:bg-(--surface-1) hover:text-(--text-1) transition-all duration-300"
                  aria-label={label}
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-(--text-1)">Navigasi</h3>
            <ul className="space-y-2 text-sm">
              {["Tentang Kami", "Artikel", "Video", "Komunitas"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-(--text-3) hover:text-(--text-1) transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-semibold text-(--text-1)">Hubungi Kami</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="mailto:hello@ruangortu.id"
                  className="flex items-center gap-2 text-(--text-3) hover:text-(--text-1) transition-colors duration-200"
                >
                  <Mail className="h-4 w-4" />
                  hello@ruangortu.id
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-(--text-3) hover:text-(--text-1) transition-colors duration-200"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-(--text-3) hover:text-(--text-1) transition-colors duration-200"
                >
                  Kebijakan Privasi
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-(--text-3) hover:text-(--text-1) transition-colors duration-200"
                >
                  Syarat & Ketentuan
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Bottom Note */}
        <div className="mt-12 border-t border-(--border) pt-8 text-center text-sm text-(--text-3)">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-(--text-2)">RuangOrtu</span>. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
