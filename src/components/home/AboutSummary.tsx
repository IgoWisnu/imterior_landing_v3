'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ScrollReveal from '@/components/ui/ScrollReveal';
import siteConfig from '@/data/siteConfig.json';

export default function AboutSummary() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image Grid */}
          <ScrollReveal direction="left">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img
                  src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80"
                  alt="Interior Design 1"
                  className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1616109907244-898fdc3795d5?w=400&q=80"
                  alt="Interior Design 2"
                  className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover"
                />
              </div>
              <div className="space-y-4 pt-8">
                <img
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=400&q=80"
                  alt="Interior Design 3"
                  className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1616594039964-40891a909d99?w=400&q=80"
                  alt="Interior Design 4"
                  className="rounded-2xl shadow-lg w-full h-48 md:h-64 object-cover"
                />
              </div>
            </div>
          </ScrollReveal>

          {/* Content */}
          <ScrollReveal direction="right">
            <div>
              <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
                About Us
              </span>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-4 mb-6">
                Crafting Spaces That Tell Your Story
              </h2>
              <p className="font-body text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                At {siteConfig.site.name}, we believe that great design goes beyond aesthetics. 
                It&apos;s about creating environments that enhance how you live, work, and feel. 
                Our team of experienced designers brings passion and expertise to every project.
              </p>
              <p className="font-body text-gray-600 text-base md:text-lg leading-relaxed mb-8">
                From concept to completion, we work closely with you to understand your vision 
                and transform it into a reality that exceeds expectations.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center bg-dark hover:bg-primary text-white font-body px-8 py-4 rounded-full transition-all duration-300 hover:shadow-lg"
              >
                Learn More About Us
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
