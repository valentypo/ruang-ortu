import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

type FeatureCardProps = {
  title: string;
  description: string;
  id?: string;
  icon?: ReactNode;
};

export default function FeatureCard({ title, description, id, icon }: FeatureCardProps) {
  const CardContent = (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="h-full cursor-pointer rounded-2xl border border-(--border) bg-(--surface) p-6 shadow-sm transition-shadow hover:shadow-md text-center"
    >
      {icon && (
        <div className="mb-3 mx-auto inline-flex h-10 w-10 items-center justify-center rounded-xl border border-(--border) bg-(--bg) text-(--brand)">
          {icon}
        </div>
      )}
      <h3 className="text-base font-semibold text-(--foreground)">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-(--muted)">{description}</p>
    </motion.article>
  );

  return id ? <Link to={id} className="block h-full">{CardContent}</Link> : CardContent;
}