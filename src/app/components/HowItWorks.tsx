"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { DOCS_URL } from "@/lib/site";

const steps = [
  {
    number: '01',
    title: 'Install',
    description: 'One command. No config.',
    code: 'npm install\nBrandApi-sdk',
  },
  {
    number: '02',
    title: 'Fetch',
    description: 'No config.',
    code: 'BrandApi\n  .getBrand(\n    \'stripe.com\'\n  )',
  },
  {
    number: '03',
    title: 'Display',
    description: 'Your UI, now with logos, colors, fonts. Done.',
    code: '<Brand\n  logo={data}\n  colors={}\n/>',
  },
];

export function HowItWorks() {
  return (
    <section className="py-[60px] sm:py-[80px] px-4 sm:px-6">
      <div className="max-w-[1160px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                {/* Large step number as background */}
                <div 
                  style={{ 
                    fontFamily: 'var(--font-geist-mono)', 
                    fontSize: '96px', 
                    fontWeight: 600,
                    lineHeight: 1
                  }}
                  className="text-text-40 mb-4"
                >
                  {step.number}
                </div>
                
                <h3 style={{ fontFamily: 'var(--font-geist)', fontSize: '20px', fontWeight: 500 }}
                    className="text-text-100 mb-2">
                  {step.title}
                </h3>
                
                <p style={{ fontFamily: 'var(--font-geist)', fontSize: '14px', lineHeight: 1.6 }}
                   className="text-text-70 mb-6">
                  {step.description}
                </p>
                
                {/* Code snippet */}
                <div className="bg-bg-surface-1 border border-border-subtle rounded-lg p-4">
                  <pre style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '13px', lineHeight: 1.6 }}
                       className="text-text-70">
                    {step.code}
                  </pre>
                </div>
              </motion.div>
            ))}
          </div>
          
          {/* Docs link */}
          <div className="flex justify-center">
            <a 
              href={DOCS_URL}
              className="inline-flex items-center gap-2 text-accent-volt hover:brightness-110 transition-colors"
              style={{ fontFamily: 'var(--font-geist)', fontSize: '14px' }}
            >
              Read the full docs
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}





