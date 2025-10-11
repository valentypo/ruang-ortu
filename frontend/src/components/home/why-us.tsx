import { motion } from "framer-motion";
import { Target, Heart, Users, Sparkles, RefreshCw, Gift, CheckCircle2 } from "lucide-react";

export default function WhyUs() {
  const leftFeatures = [
    {
      id: "solution",
      icon: Target,
      title: "Fokus pada Solusi",
      description: "Bukan hanya teori, tapi solusi praktis untuk masalah parenting sehari-hari",
      color: "var(--brand)"
    },
    {
      id: "judgement",
      icon: Heart,
      title: "Tanpa Judgement",
      description: "Ruang aman untuk berbagi, bertanya, dan belajar bersama",
      color: "var(--accent-1)"
    }
  ];

  const rightFeatures = [
    {
      id: "research",
      icon: CheckCircle2,
      title: "Berbasis Riset Ilmiah",
      description: "Semua konten dikurasi dan direview oleh psikolog anak dan ahli perkembangan",
      color: "var(--brand)"
    },
    {
      id: "practical",
      icon: Sparkles,
      title: "Praktis & Aplikatif",
      description: "Tips yang langsung bisa diterapkan dalam kehidupan sehari-hari",
      color: "var(--accent-2)"
    },
    {
      id: "community",
      icon: Users,
      title: "Komunitas Supportif",
      description: "Bertemu dengan orang tua lain yang memiliki pengalaman serupa",
      color: "var(--accent-3)"
    },
    {
      id: "personalized",
      icon: Sparkles,
      title: "Personalisasi",
      description: "Rekomendasi konten sesuai usia dan kebutuhan anak Anda",
      color: "var(--brand-muted)"
    },
    {
      id: "updates",
      icon: RefreshCw,
      title: "Update Berkala",
      description: "Konten baru setiap minggu dari para ahli terpercaya",
      color: "var(--accent-2)"
    },
    {
      id: "free",
      icon: Gift,
      title: "Gratis Untuk Memulai",
      description: "Akses konten pilihan tanpa biaya, upgrade kapan saja",
      color: "var(--accent-1)"
    }
  ];

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 md:py-24" style={{ backgroundColor: 'var(--surface-2)' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 xl:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="space-y-8">
            {/* Header */}
            <motion.div
              className="space-y-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="inline-block px-3 py-1 rounded-full text-sm font-medium"
                style={{
                  backgroundColor: 'var(--brand-light)',
                  color: 'var(--brand-dark)'
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                Kenapa RuangOrtu
              </motion.div>

              <h2
                className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
                style={{ color: 'var(--text-1)' }}
              >
                Parenting Modern dengan Pendekatan Ilmiah
              </h2>

              <p
                className="text-base sm:text-lg leading-relaxed"
                style={{ color: 'var(--text-2)' }}
              >
                Kami memahami tantangan menjadi orang tua di era digital. RuangOrtu hadir sebagai teman Anda dalam perjalanan mengasuh anak yang penuh warna.
              </p>
            </motion.div>

            {/* Left Features */}
            <div className="space-y-4">
              {leftFeatures.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  className="rounded-xl p-5 sm:p-6 transition-all duration-300 hover:shadow-lg"
                  style={{
                    backgroundColor: 'var(--surface-1)',
                    border: '1px solid var(--border)'
                  }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-start gap-4">
                    <motion.div
                      className="flex items-center justify-center w-12 h-12 rounded-lg flex-shrink-0"
                      style={{ backgroundColor: `${feature.color}15` }}
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.6 }}
                    >
                      <feature.icon className="w-6 h-6" style={{ color: feature.color }} />
                    </motion.div>
                    <div className="space-y-1 flex-1">
                      <h3
                        className="text-lg sm:text-xl font-bold"
                        style={{ color: 'var(--text-1)' }}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className="text-sm sm:text-base"
                        style={{ color: 'var(--text-2)' }}
                      >
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {rightFeatures.map((feature, index) => (
              <motion.div
                key={feature.id}
                className="rounded-xl p-5 transition-all duration-300 hover:shadow-lg"
                style={{
                  backgroundColor: 'var(--surface-1)',
                  border: '1px solid var(--border)'
                }}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ x: -5 }}
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0"
                    style={{ backgroundColor: `${feature.color}15` }}
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <feature.icon className="w-5 h-5" style={{ color: feature.color }} />
                  </motion.div>
                  <div className="space-y-1 flex-1">
                    <h3
                      className="text-base sm:text-lg font-bold"
                      style={{ color: 'var(--text-1)' }}
                    >
                      {feature.title}
                    </h3>
                    <p
                      className="text-sm"
                      style={{ color: 'var(--text-3)' }}
                    >
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}