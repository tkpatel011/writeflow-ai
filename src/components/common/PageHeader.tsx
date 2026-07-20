import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  icon?: LucideIcon;
}

export default function PageHeader({ title, subtitle, icon: Icon }: PageHeaderProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mb-8 flex items-start gap-4"
    >
      {Icon && (
        <div className="bg-primary-light dark:bg-primary/20 p-3.5 rounded-2xl shrink-0 mt-1">
          <Icon className="w-8 h-8 text-primary dark:text-blue-400" />
        </div>
      )}
      <div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-text tracking-tight mb-2">
          {title}
        </h1>
        {subtitle && (
          <p className="text-text-secondary text-lg max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </motion.div>
  );
}
