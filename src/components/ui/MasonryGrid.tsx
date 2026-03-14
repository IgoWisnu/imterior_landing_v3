'use client';

import { motion } from 'framer-motion';

export interface MasonryItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category?: string;
}

interface MasonryGridProps {
  items: MasonryItem[];
  columns?: 2 | 3 | 4;
}

export default function MasonryGrid({ items, columns = 3 }: MasonryGridProps) {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-4 md:gap-6 max-w-7xl mx-auto p-4 md:p-6 space-y-4 md:space-y-6">
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
          }}
          className="break-inside-avoid mb-4 md:mb-6 group relative overflow-hidden rounded-2xl shadow-lg"
        >
          {/* Image */}
          <div className="relative overflow-hidden">
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-auto transform group-hover:scale-110 transition-transform duration-500"
            />
            
            {/* Overlay - Hidden by default, shown on hover */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                <h3 className="font-heading text-white text-lg md:text-xl font-bold mb-2">
                  {item.title}
                </h3>
                <p className="font-body text-white/90 text-sm leading-relaxed">
                  {item.description}
                </p>
                {item.category && (
                  <span className="inline-block mt-3 px-3 py-1 bg-primary/80 text-white text-xs rounded-full">
                    {item.category}
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
