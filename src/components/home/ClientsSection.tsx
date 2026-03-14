'use client';

import ScrollReveal from '@/components/ui/ScrollReveal';
import clientsData from '@/data/clients.json';
import { MapPin } from 'lucide-react';

export default function ClientsSection() {
  return (
    <section className="py-20 md:py-28 bg-surface/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="font-body text-primary text-sm font-semibold tracking-wider uppercase">
              Testimonials
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-dark mt-4 mb-4">
              Our Happy Clients
            </h2>
            <p className="font-body text-gray-600 text-lg max-w-2xl mx-auto">
              Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with us.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {clientsData.clients.map((client, index) => (
            <ScrollReveal key={client.id} direction="up" delay={index * 0.1}>
              <div className="bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                {/* Quote Icon */}
                <div className="text-5xl text-primary/30 font-heading leading-none mb-4">
                  &ldquo;
                </div>
                
                {/* Testimonial */}
                <p className="font-body text-gray-700 leading-relaxed mb-6 italic">
                  {client.testimonial}
                </p>

                {/* Divider */}
                <div className="w-12 h-0.5 bg-primary mb-4" />

                {/* Client Info */}
                <div>
                  <h4 className="font-heading text-lg font-bold text-dark">
                    {client.name}
                  </h4>
                  <div className="flex items-center text-gray-500 text-sm mt-1">
                    <MapPin className="w-4 h-4 mr-1" />
                    {client.location}
                  </div>
                  <p className="font-body text-primary text-sm mt-2">
                    {client.project}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
