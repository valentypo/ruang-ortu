import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export const PageHeader = ({ title, subtitle }: PageHeaderProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center mb-8 md:mb-10 relative"
    >
      <div className="relative inline-block">
        <h1 className="text-3xl md:text-4xl font-bold text-(--brand) mb-2 relative">
          {title}
          <div className="absolute -bottom-2 left-0 right-0 h-1 bg-(--brand) opacity-20 rounded-full" />
        </h1>
      </div>

      {subtitle && (
        <p className="text-(--text-2) text-base md:text-lg px-4 mt-4 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};