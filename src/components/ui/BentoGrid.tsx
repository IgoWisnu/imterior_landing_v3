'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export interface BentoItem {
  id: string;
  title: string;
  content: ReactNode;
  className?: string;
  image?: string;
}

interface BentoGridProps {
  items: BentoItem[];
  columns?: 3 | 4;
}

export default function BentoGrid({ items, columns = 3 }: BentoGridProps) {
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-${columns} gap-4 md:gap-6 max-w-7xl mx-auto p-4 md:p-6 auto-rows-[200px] md:auto-rows-[250px]`}
    >
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
          }}
          className={`rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 ${
            item.className || `md:col-span-1 md:row-span-1`
          }`}
        >
          {item.image ? (
            <div className="relative w-full h-full">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="font-heading text-white text-lg md:text-xl font-bold">
                  {item.title}
                </h3>
                {item.content && (
                  <div className="text-white/90 text-sm mt-2 font-body">
                    {item.content}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white h-full p-6 flex flex-col justify-center">
              <h3 className="font-heading text-dark text-lg md:text-xl font-bold mb-2">
                {item.title}
              </h3>
              {item.content && (
                <div className="font-body text-gray-600 text-sm">
                  {item.content}
                </div>
              )}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
