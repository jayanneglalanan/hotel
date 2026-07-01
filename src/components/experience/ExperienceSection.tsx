"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import FadeInSection from "@/components/animations/FadeInSection"
import momentsImage from "@/assets/moments.png"

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1, 1.1])

  return (
    <section ref={ref} className="relative h-[80vh] min-h-[600px] overflow-hidden">
      <motion.img
        src={momentsImage}
        alt="Experience unforgettable moments"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ y, scale }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-black/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
        <FadeInSection>
          <div className="mb-6">
            <svg
              viewBox="0 0 200 20"
              className="w-32 mx-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 10 Q50 0 100 10 Q150 20 190 10"
                stroke="#C9A66B"
                strokeWidth="1.5"
                fill="none"
              />
            </svg>
          </div>
          <h2 className="font-script text-5xl md:text-6xl lg:text-7xl text-cream mb-6">
            Experience Unforgettable Moments
          </h2>
          <div className="w-16 h-px bg-gold/60 mx-auto mb-6" />
          <p className="font-serif-alt text-cream/80 text-lg md:text-xl max-w-2xl italic">
            Where every sunrise paints a memory and every sunset whispers serenity.
          </p>
        </FadeInSection>
      </div>
    </section>
  )
}
