"use client";

import { motion } from "motion/react";

export function TestimonialSection() {
  return (
    <section className="py-[80px] sm:py-[160px] px-4 sm:px-6">
      <div className="max-w-[700px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Company logo */}
          <div className="mb-8 flex justify-center">
            <div 
              style={{ fontFamily: 'var(--font-geist)', fontSize: '14px', fontWeight: 500 }}
              className="text-text-100 opacity-50"
            >
              Crunchbase
            </div>
          </div>
          
          {/* Quote */}
          <blockquote 
            className="text-text-100 mb-8 text-[20px] sm:text-[24px] md:text-[28px]"
            style={{ fontFamily: 'var(--font-geist)', fontWeight: 400, lineHeight: 1.5 }}
          >
            "Their library has been a game changer for how we power brand data across Crunchbase."
          </blockquote>
          
          {/* Attribution */}
          <div 
            style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '13px' }}
            className="text-text-40"
          >
            Jeanie Fang · Director, Data Management · Crunchbase
          </div>
        </motion.div>
      </div>
    </section>
  );
}





