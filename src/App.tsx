import Header from "./components/header"
import FeatureCard from "./components/feature-card"
import { motion } from "framer-motion"
import { PlayCircle, FileText, Users, BookOpen } from "lucide-react"

export default function App() {
  const features = [
    {
      id: "video",
      title: "Video Edukasi",
      description: "Video parenting 1–3 menit yang praktis dan mudah dipahami",
      icon: <PlayCircle size={20} />,
    },
    {
      id: "artikel",
      title: "Artikel Praktis",
      description: "Tips dan panduan pengasuhan anak berbasis ilmiah",
      icon: <FileText size={20} />,
    },
    {
      id: "forum",
      title: "Forum Komunitas",
      description: "Berbagi pengalaman dengan sesama orang tua",
      icon: <Users size={20} />,
    },
    {
      id: "jurnal",
      title: "Jurnal Tumbuh Kembang",
      description: "Catat dan pantau perkembangan anak Anda",
      icon: <BookOpen size={20} />,
    },
  ]

  return (
    <>
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-8 md:py-12">
        <motion.section
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="text-center"
        >
          <h1 className="text-pretty text-3xl font-bold text-(--foreground) sm:text-4xl">
            Selamat Datang di RuangOrtu
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-balance text-sm leading-relaxed text-(--muted) sm:text-base">
            Platform edukasi parenting untuk membantu Anda mengasuh anak dengan cara yang ilmiah dan praktis
          </p>
        </motion.section>

        <motion.section
          className="mt-8 grid gap-4 sm:gap-6 md:mt-10 md:grid-cols-2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            show: {
              transition: { staggerChildren: 0.08, delayChildren: 0.05 },
            },
          }}
        >
          {features.map((f) => (
            <FeatureCard key={f.id} id={f.id} title={f.title} description={f.description} icon={f.icon} />
          ))}
        </motion.section>
      </main>
    </>
  )
}