import { Button } from "../../components/ui/button";
import { ArrowRight, Check } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
  const features = [
    "Tanpa kartu kredit",
    "Akses instan",
    "Batal kapan saja"
  ];

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 md:py-24">
      {/* Background with gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, var(--brand) 0%, var(--brand-dark) 100%)`
        }}
      />
      
      {/* Decorative circles */}
      <motion.div
        className="absolute top-10 right-10 w-64 h-64 rounded-full opacity-20"
        style={{ backgroundColor: 'var(--brand-light)' }}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div
        className="absolute -bottom-10 -left-10 w-80 h-80 rounded-full opacity-10"
        style={{ backgroundColor: 'var(--brand-contrast)' }}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, -45, 0]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8 lg:px-16 xl:px-24">
        <div className="text-center space-y-6 max-w-4xl mx-auto">
          {/* Heading */}
          <motion.h2 
            className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight"
            style={{ color: 'var(--brand-contrast)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Siap Memulai Perjalanan Parenting yang Lebih Baik?
          </motion.h2>

          {/* Subheading */}
          <motion.p 
            className="text-base sm:text-lg md:text-xl leading-relaxed opacity-90"
            style={{ color: 'var(--brand-contrast)' }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Bergabung dengan ribuan orang tua yang sudah merasakan manfaatnya. Gratis untuk memulai!
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button 
                size="lg" 
                className="group transition-all duration-300 hover:shadow-2xl w-full px-8 py-6 text-base font-semibold"
                style={{ 
                  backgroundColor: 'var(--brand-contrast)', 
                  color: 'var(--brand)' 
                }}
              >
                Daftar Sekarang
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto"
            >
              <Button 
                size="lg"
                variant="outline"
                className="transition-all duration-300 hover:shadow-lg w-full px-8 py-6 text-base font-semibold border-2"
                style={{ 
                  borderColor: 'var(--brand-contrast)',
                  color: 'var(--brand-contrast)',
                  backgroundColor: 'transparent'
                }}
              >
                Pelajari Lebih Lanjut
              </Button>
            </motion.div>
          </motion.div>

          {/* Features */}
          <motion.div 
            className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 pt-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature}
                className="flex items-center gap-2"
                style={{ color: 'var(--brand-contrast)' }}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.1 }}
              >
                <motion.div
                  className="flex items-center justify-center w-5 h-5 rounded-full"
                  style={{ backgroundColor: 'var(--brand-contrast)' }}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.3 }}
                >
                  <Check className="w-3 h-3" style={{ color: 'var(--brand)' }} />
                </motion.div>
                <span className="text-sm sm:text-base font-medium opacity-90">
                  {feature}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}