'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ScrollReveal from '@/components/ui/ScrollReveal';
import MasonryGrid from '@/components/ui/MasonryGrid';
import projectsData from '@/data/projects.json';

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const allProjects = projectsData.categories.flatMap((cat) =>
    cat.projects.map((p) => ({
      ...p,
      category: cat.title,
    }))
  );

  const filteredProjects = activeCategory
    ? allProjects.filter((p) => p.category?.toLowerCase() === activeCategory.toLowerCase())
    : allProjects;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
            alt="Portfolio"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            Discover our collection of thoughtfully designed spaces
          </motion.p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setActiveCategory(null)}
                className={`font-body px-6 py-3 rounded-full transition-all duration-300 ${
                  activeCategory === null
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-dark hover:bg-primary/20'
                }`}
              >
                All Projects
              </button>
              {projectsData.categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`font-body px-6 py-3 rounded-full transition-all duration-300 ${
                    activeCategory === category.id
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-white text-dark hover:bg-primary/20'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Sections */}
      {projectsData.categories.map((category) => {
        if (activeCategory && activeCategory !== category.id) return null;

        return (
          <section key={category.id} className="py-16 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <ScrollReveal direction="up">
                <div className="mb-12">
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-4">
                    {category.title}
                  </h2>
                  <p className="font-body text-gray-600 text-lg max-w-3xl">
                    {category.description}
                  </p>
                </div>
              </ScrollReveal>

              <MasonryGrid
                items={category.projects.map((p) => ({
                  id: p.id,
                  title: p.title,
                  description: p.description,
                  image: p.image,
                  category: category.title,
                }))}
                columns={3}
              />
            </div>
          </section>
        );
      })}

      {/* CTA Section */}
      <section className="py-20 bg-surface/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-gray-600 text-lg mb-8">
              Let&apos;s create something beautiful together. Schedule a consultation today.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center bg-primary hover:bg-primary-dark text-white font-body px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
            >
              Get in Touch
            </a>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
