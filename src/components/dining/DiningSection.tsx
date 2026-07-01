"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import FadeInSection from "@/components/animations/FadeInSection"

export default function DiningSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 120])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.05, 1, 1.05])

  return (
    <section id="dining" ref={ref} className="relative h-[80vh] min-h-[600px] overflow-hidden">
      <motion.img
        src="https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=2674&auto=format&fit=crop"
        alt="Fine dining"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ y, scale }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/30 to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/20" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <FadeInSection>
          <div className="mb-4">
            <span className="font-script-alt text-gold text-lg tracking-widest uppercase">Culinary Excellence</span>
          </div>
          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl text-cream mb-6">
            Savor Every Moment
          </h2>
          <div className="w-16 h-px bg-gold/60 mx-auto mb-8" />
          <p className="font-serif-alt text-cream/80 text-lg md:text-xl max-w-2xl italic leading-relaxed">
            An extraordinary culinary journey awaits — where each dish is a masterpiece, each flavor a story, and every meal an unforgettable memory.
          </p>
          <div className="mt-8">
            <svg
              viewBox="0 0 200 30"
              className="w-40 mx-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 15 Q50 5 100 15 Q150 25 180 15"
                stroke="#C9A66B"
                strokeWidth="1.5"
                fill="none"
                opacity="0.7"
              />
              <path
                d="M30 20 Q55 12 100 20 Q145 28 170 20"
                stroke="#C9A66B"
                strokeWidth="1"
                fill="none"
                opacity="0.4"
              />
            </svg>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
