'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import projectsData from '@/data/projects.json';

export default function TopProjects() {
  const topProjects = projectsData.categories
    .flatMap((cat) => cat.projects)
    .slice(0, 3);

  return (
    <section className="py-20 md:py-28 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
              Portfolio
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-4 mb-4">
              Featured Projects
            </h2>
            <p className="font-body text-gray-600 text-lg max-w-2xl mx-auto">
              Explore our latest work and discover how we transform spaces into stunning realities.
            </p>
          </div>
        </ScrollReveal>

        {/* Projects - 2/3 image, 1/3 description layout */}
        <div className="space-y-8 md:space-y-12">
          {topProjects.map((project, index) => (
            <ScrollReveal key={project.id} direction="up" delay={index * 0.1}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-center">
                {/* Large Image - 2/3 */}
                <div className="md:col-span-2">
                  <div className="relative overflow-hidden rounded-2xl shadow-xl aspect-[16/10] md:aspect-[2/1]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>

                {/* Description - 1/3 */}
                <div className="md:col-span-1 space-y-4">
                  <span className="font-body text-primary text-sm font-semibold uppercase tracking-wider">
                    {project.category}
                  </span>
                  <h3 className="font-heading text-2xl md:text-3xl font-bold text-dark">
                    {project.title}
                  </h3>
                  <p className="font-body text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Show More Button */}
        <ScrollReveal direction="up" delay={0.4}>
          <div className="text-center mt-12">
            <Link
              href="/portfolio"
              className="inline-flex items-center bg-dark hover:bg-primary text-white font-body px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
            >
              View All Projects
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
