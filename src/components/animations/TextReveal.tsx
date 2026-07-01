"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

interface TextRevealProps {
  text: string
  className?: string
  delay?: number
  once?: boolean
}

export default function TextReveal({
  text,
  className = "",
  delay = 0,
  once = true,
}: TextRevealProps) {
  const [ref, inView] = useInView({
    triggerOnce: once,
    threshold: 0.1,
  })

  const lines = text.split("\n")

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: delay,
      },
    },
  }

  const lineVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      variants={containerVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {lines.map((line, i) => (
        <motion.p key={i} variants={lineVariants} className="leading-relaxed">
          {line || "\u00A0"}
        </motion.p>
      ))}
    </motion.div>
  )
}
