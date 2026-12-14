"use client";

import React from "react";
import { motion } from "framer-motion";

// Định nghĩa kiểu dữ liệu cho từng tính năng
export interface FeatureItem {
  icon: React.ReactNode;
  title: string;
  desc: string;
  badge?: string; // Thêm tùy chọn nhãn (vd: "Mới" / "New")
}

interface FeatureGridProps {
  features: FeatureItem[];
  title?: string;
  description?: string;
  className?: string;
}

const FeatureGrid = ({
  features,
  title = "Tính năng nổi bật",
  description,
  className = "bg-gray-50 dark:bg-gray-950",
}: FeatureGridProps) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.45 } },
  };

  return (
    <section
      className={`flex flex-col justify-center items-center py-20 lg:py-24 ${className}`}
    >
      <div className="container mx-auto px-6">
        {/* --- HEADER --- */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4"
          >
            {title}
          </motion.h2>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </div>

        {/* --- FLEX GRID TỰ CĂN GIỮA HÀNG CUỐI --- */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-wrap justify-center gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`relative w-full md:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)] bg-white dark:bg-gray-900 p-8 rounded-2xl border shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col ${
                feature.badge
                  ? "border-blue-200/90 dark:border-blue-900/70 hover:border-blue-400 dark:hover:border-blue-700"
                  : "border-gray-100 dark:border-gray-800 hover:border-blue-200 dark:hover:border-blue-900"
              }`}
            >
              {/* Nhãn Mới (nếu có) */}
              {feature.badge && (
                <span className="absolute top-6 right-6 px-2.5 py-1 rounded-full bg-blue-600 text-white text-[11px] font-bold uppercase tracking-wider shadow-sm">
                  {feature.badge}
                </span>
              )}

              {/* Icon Box */}
              <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center text-3xl mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white group-hover:-rotate-6 transition-all duration-300 shadow-inner">
                {feature.icon}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed text-[15px]">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeatureGrid;
