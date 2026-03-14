'use client';

import { motion } from 'framer-motion';
import { Award, Users, Heart, Lightbulb } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import siteConfig from '@/data/siteConfig.json';

export default function AboutPage() {
  const stats = [
    { icon: Award, number: '150+', label: 'Projects Completed' },
    { icon: Users, number: '100+', label: 'Happy Clients' },
    { icon: Heart, number: '15+', label: 'Years Experience' },
    { icon: Lightbulb, number: '25+', label: 'Design Awards' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
            alt="About Us"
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
            About Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            Crafting beautiful spaces since 2010
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
                  Our Story
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mt-4 mb-6">
                  A Passion for Design Excellence
                </h2>
                <p className="font-body text-gray-600 text-lg leading-relaxed mb-4">
                  Founded in 2010, {siteConfig.site.name} began with a simple belief: that every space 
                  has the potential to inspire and transform. What started as a small studio has grown 
                  into a full-service interior design firm, but our core values remain unchanged.
                </p>
                <p className="font-body text-gray-600 text-lg leading-relaxed mb-4">
                  We approach each project with fresh eyes and creative energy, combining timeless 
                  design principles with contemporary innovation. Our team of talented designers 
                  brings diverse perspectives and expertise to create spaces that are both beautiful 
                  and functional.
                </p>
                <p className="font-body text-gray-600 text-lg leading-relaxed">
                  From residential retreats to commercial landmarks, we&apos;ve had the privilege of 
                  working on projects that have enhanced how people live, work, and experience their 
                  environments.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80"
                  alt="Our Work"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1616109907244-898fdc3795d5?w=400&q=80"
                  alt="Our Team"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover mt-8"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <ScrollReveal
                key={index}
                direction="up"
                delay={index * 0.1}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <stat.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="font-heading text-4xl md:text-5xl font-bold text-dark mb-2">
                  {stat.number}
                </div>
                <div className="font-body text-gray-600">
                  {stat.label}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up">
            <div className="text-center mb-16">
              <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
                Our Values
              </span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mt-4 mb-4">
                What Drives Us
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Client-Centered Design',
                description:
                  'We listen deeply to understand your vision, lifestyle, and needs. Every design decision is made with your unique requirements in mind.',
              },
              {
                title: 'Quality & Craftsmanship',
                description:
                  'We partner with skilled artisans and premium suppliers to ensure every element meets our exacting standards for quality and durability.',
              },
              {
                title: 'Sustainable Practices',
                description:
                  'We prioritize eco-friendly materials and sustainable design practices to create beautiful spaces that are kind to our planet.',
              },
            ].map((value, index) => (
              <ScrollReveal key={index} direction="up" delay={index * 0.1}>
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="w-12 h-1 bg-primary mb-6" />
                  <h3 className="font-heading text-xl font-bold text-dark mb-4">
                    {value.title}
                  </h3>
                  <p className="font-body text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">
              Let&apos;s Create Something Beautiful Together
            </h2>
            <p className="font-body text-gray-300 text-lg mb-8">
              Ready to transform your space? We&apos;d love to hear about your project.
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
