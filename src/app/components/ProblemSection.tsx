"use client";
import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useRef, useEffect, useState } from "react";

const problems = [
  {
    title: 'Scraping brand sites manually',
    description: 'Breaks constantly. Inconsistent formats.',
  },
  {
    title: 'Stitching together 5 APIs',
    description: 'Clearbit for logos. Hunter for emails. 3 others.',
  },
  {
    title: 'Updating logos by hand',
    description: 'Brands rebrand. Your data gets stale.',
  },
];

export function ProblemSection() {
  const arrowRef = useRef<HTMLDivElement>(null);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > lastScrollY;

      if (arrowRef.current) {
        const rect = arrowRef.current.getBoundingClientRect();
        // Hide if scrolling down AND the arrow is in the top half of the viewport
        if (isScrollingDown && rect.top < window.innerHeight * 0.5) {
          setIsHidden(true);
        } else if (!isScrollingDown) {
          // Always show when scrolling up
          setIsHidden(false);
        }
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="py-[80px] sm:py-[140px] px-4 sm:px-6 relative">
      <div className="max-w-[1160px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Section label */}
          <div className="mb-6">
            <span style={{ fontFamily: 'var(--font-geist-mono)', fontSize: '11px', fontWeight: 500, letterSpacing: '0.12em' }}
                  className="text-text-40 uppercase">
              The Problem
            </span>
          </div>
          
          <h2 className="text-text-100 mb-10 sm:mb-16 text-[28px] sm:text-[36px] md:text-[44px]"
              style={{ fontFamily: 'var(--font-geist)', fontWeight: 500, lineHeight: 1.2 }}>
            You're solving the wrong problem.
          </h2>
          
          {/* Problem cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
            {problems.map((problem, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card border-l-2 border-l-destructive/40 rounded-lg p-7"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-5 h-5 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-geist)', fontSize: '16px', fontWeight: 500, lineHeight: 1.4 }}
                      className="text-text-100">
                    {problem.title}
                  </h3>
                </div>
                <p style={{ fontFamily: 'var(--font-geist)', fontSize: '14px', lineHeight: 1.6 }}
                   className="text-text-70 pl-8">
                  {problem.description}
                </p>
              </motion.div>
            ))}
          </div>
          
          {/* Better way callout */}
          <motion.div 
            ref={arrowRef}
            className="flex flex-col items-center gap-4"
            animate={{ opacity: isHidden ? 0 : 1, pointerEvents: isHidden ? 'none' : 'auto' }}
            transition={{ duration: 0.3 }}
          >
            <p style={{ fontFamily: 'var(--font-geist)', fontSize: '20px', fontWeight: 400 }}
               className="text-text-70">
              There's a better way.
            </p>
            <ArrowDown className="w-5 h-5 text-accent-volt animate-bounce" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}





