'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import siteConfig from '@/data/siteConfig.json';

export default function ConsultantCTA() {
  return (
    <section className="py-20 md:py-28 bg-dark relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary rounded-full blur-3xl transform translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
            Get Started Today
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4 mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="font-body text-gray-300 text-lg md:text-xl leading-relaxed mb-8 max-w-2xl mx-auto">
            Schedule a free consultation with our design experts and take the first step 
            toward creating your dream interior.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary-dark text-white font-body px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              Book Free Consultation
              <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
            <a
              href={`tel:${siteConfig.contact.phone.replace(/[^0-9]/g, '')}`}
              className="inline-flex items-center justify-center bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-body px-8 py-4 rounded-full border border-white/30 transition-all duration-300"
            >
              <Phone className="mr-2 w-5 h-5" />
              {siteConfig.contact.phone}
            </a>
          </div>

          <p className="font-body text-gray-400 text-sm mt-8">
            No obligation • Free estimate • Expert advice
          </p>
        </motion.div>
      </div>
    </section>
  );
}
