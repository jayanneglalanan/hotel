"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import type { ReactNode } from "react"

interface FadeInSectionProps {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  once?: boolean
}

export default function FadeInSection({
  children,
  className = "",
  delay = 0,
  duration = 0.8,
  once = true,
}: FadeInSectionProps) {
  const [ref, inView] = useInView({
    triggerOnce: once,
    threshold: 0.15,
  })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
