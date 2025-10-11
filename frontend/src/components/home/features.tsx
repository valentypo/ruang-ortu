import { motion } from "framer-motion";
import { PlayCircle, FileText, Users, BookOpen, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Features() {
    const navigate = useNavigate();

    const features = [
        {
        id: "videos",
        title: "Video Edukasi",
        description: "Video parenting 1-3 menit yang praktis dan mudah dipahami. Dari cara mengatasi tantrum hingga stimulasi perkembangan anak.",
        icon: PlayCircle,
        stat: "200+ video",
        locked: false,
        iconBg: "var(--brand-light)",
        iconColor: "var(--brand)",
        path: "/videos"
        },
        {
        id: "artikel",
        title: "Artikel Praktis",
        description: "Tips dan panduan pengasuhan anak berbasis riset ilmiah. Ditulis oleh psikolog dan ahli perkembangan anak.",
        icon: FileText,
        stat: "500+ artikel",
        locked: false,
        iconBg: "var(--brand-light)",
        iconColor: "var(--brand)",
        path: "/artikel"
        },
        {
        id: "forum",
        title: "Forum Komunitas",
        description: "Berbagi pengalaman dengan sesama orang tua dalam komunitas yang supportif dan tanpa judgement.",
        icon: Users,
        stat: "10k+ anggota",
        locked: true,
        iconBg: "#f1f5f9",
        iconColor: "var(--text-3)",
        path: "/forum"
        },
        {
        id: "jurnal",
        title: "Jurnal Tumbuh Kembang",
        description: "Catat dan pantau milestone perkembangan anak. Dapatkan insight personalisasi sesuai usia anak Anda.",
        icon: BookOpen,
        stat: "Track unlimited",
        locked: true,
        iconBg: "#f1f5f9",
        iconColor: "var(--text-3)",
        path: "/jurnal"
        },
    ];

    const handleFeatureClick = (feature: typeof features[0]) => {
        navigate(feature.path);
    };

    return (
        <section className="relative overflow-hidden py-12 sm:py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 md:px-8 lg:px-12">
            {/* Header */}
            <motion.div
            className="text-center space-y-3 mb-10 sm:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            >
            <h2 
                className="text-2xl sm:text-3xl md:text-4xl font-bold"
                style={{ color: 'var(--text-1)' }}
            >
                Fitur Lengkap untuk Perjalanan Parenting Anda
            </h2>
            <p 
                className="text-sm sm:text-base md:text-lg max-w-2xl mx-auto"
                style={{ color: 'var(--text-2)' }}
            >
                Semua yang Anda butuhkan untuk mengasuh anak dengan lebih percaya diri dan ilmiah
            </p>
            </motion.div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {features.map((feature, index) => (
                <motion.div
                key={feature.id}
                className="relative group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                <motion.div
                    className="relative h-full rounded-xl p-5 sm:p-6 transition-all duration-300 cursor-pointer"
                    style={{
                    backgroundColor: 'var(--surface-1)',
                    border: '1px solid var(--border)',
                    opacity: feature.locked ? 0.7 : 1
                    }}
                    whileHover={{ 
                    y: -6,
                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.1)'
                    }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleFeatureClick(feature)}
                >
                    {/* Lock Badge */}
                    {feature.locked && (
                    <motion.div
                        className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium"
                        style={{ 
                        backgroundColor: 'var(--surface-3)',
                        color: 'var(--text-3)'
                        }}
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
                    >
                        <Lock className="w-3 h-3" />
                        Login diperlukan
                    </motion.div>
                    )}

                    {/* Icon */}
                    <motion.div
                    className="flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-lg mb-4"
                    style={{ backgroundColor: feature.iconBg }}
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    >
                    <feature.icon 
                        className="w-6 h-6 sm:w-7 sm:h-7"
                        style={{ color: feature.iconColor }}
                    />
                    </motion.div>

                    {/* Content */}
                    <div className="space-y-2">
                    <h3 
                        className="text-lg sm:text-xl font-bold"
                        style={{ color: 'var(--text-1)' }}
                    >
                        {feature.title}
                    </h3>
                    <p 
                        className="text-xs sm:text-sm leading-relaxed line-clamp-3"
                        style={{ color: 'var(--text-2)' }}
                    >
                        {feature.description}
                    </p>
                    
                    {/* Stat Badge */}
                    <motion.div
                        className="inline-block px-2.5 py-1 rounded-full text-xs font-semibold"
                        style={{ 
                        backgroundColor: feature.locked ? 'var(--surface-3)' : 'var(--brand-light)',
                        color: feature.locked ? 'var(--text-3)' : 'var(--brand-dark)'
                        }}
                        whileHover={{ scale: 1.05 }}
                    >
                        {feature.stat}
                    </motion.div>
                    </div>

                    {/* Hover Gradient Border Effect */}
                    {!feature.locked && (
                    <div 
                        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                        style={{
                        background: `linear-gradient(135deg, var(--brand) 0%, var(--brand-dark) 100%)`,
                        padding: '2px',
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        maskComposite: 'exclude'
                        }}
                    />
                    )}
                </motion.div>
                </motion.div>
            ))}
            </div>

            {/* Bottom decoration */}
            <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            >
            <p 
                className="text-xs sm:text-sm flex items-center justify-center gap-1.5"
                style={{ color: 'var(--text-3)' }}
            >
                <Lock size={12} className="text-(--text-3)" />
                Fitur premium memerlukan akun. Daftar gratis untuk mulai!
            </p>
            </motion.div>

            {/* Decorative divider line */}
            <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40%] h-[1px]"
                style={{ backgroundColor: "var(--border)" }}
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: "40%", opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            />
        </div>
        </section>
    );
}