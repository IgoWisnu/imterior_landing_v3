'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import servicesData from '@/data/services.json';

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1616109907244-898fdc3795d5?w=1920&q=80"
            alt="Services"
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
            Our Services
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-lg md:text-xl text-white/90 max-w-2xl mx-auto"
          >
            Comprehensive design solutions for every space
          </motion.p>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20 md:space-y-28">
            {servicesData.services.map((service, index) => (
              <ScrollReveal key={service.id} direction="up">
                <div
                  id={service.id}
                  className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center ${
                    index % 2 === 1 ? 'md:direction-reverse' : ''
                  }`}
                >
                  {/* Image */}
                  <div
                    className={`${
                      index % 2 === 1 ? 'md:order-2' : 'md:order-1'
                    }`}
                  >
                    <div className="relative overflow-hidden rounded-2xl shadow-2xl aspect-[4/3]">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`${
                      index % 2 === 1 ? 'md:order-1' : 'md:order-2'
                    }`}
                  >
                    <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
                      Service {index + 1}
                    </span>
                    <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mt-4 mb-6">
                      {service.title}
                    </h2>
                    <p className="font-body text-gray-600 text-lg leading-relaxed mb-8">
                      {service.description}
                    </p>

                    {/* Features List */}
                    <ul className="space-y-4 mb-8">
                      {service.features.map((feature, i) => (
                        <li
                          key={i}
                          className="flex items-start text-gray-700"
                        >
                          <CheckCircle className="w-5 h-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                          <span className="font-body">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="inline-flex items-center bg-dark hover:bg-primary text-white font-body px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
                    >
                      Learn More
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-surface/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal direction="up">
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-4">
              Ready to Get Started?
            </h2>
            <p className="font-body text-gray-600 text-lg mb-8">
              Schedule a free consultation with our design experts and discover how we can transform your space.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center bg-primary hover:bg-primary-dark text-white font-body px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
            >
              Free Consultation Now
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
