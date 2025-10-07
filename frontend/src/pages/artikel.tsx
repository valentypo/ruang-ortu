import { motion } from "framer-motion"
import { FileText } from "lucide-react"

export default function ArtikelPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        <h1 className="flex items-center gap-2 text-2xl font-semibold text-(--foreground)">
          <FileText className="text-(--brand)" size={22} />
          Artikel Praktis
        </h1>
        <p className="mt-2 text-sm text-(--muted)">Halaman sementara. Artikel akan segera hadir.</p>
      </motion.div>
    </main>
  )
}