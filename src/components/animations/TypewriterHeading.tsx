"use client"

import { useState, useEffect } from "react"

interface TypewriterHeadingProps {
  text: string
  className?: string
  speed?: number
  delay?: number
  onComplete?: () => void
}

export default function TypewriterHeading({
  text,
  className = "",
  speed = 60,
  delay = 500,
  onComplete,
}: TypewriterHeadingProps) {
  const [displayedText, setDisplayedText] = useState("")
  const [showCursor, setShowCursor] = useState(true)
  const [hasStarted, setHasStarted] = useState(false)

  useEffect(() => {
    const startTimeout = setTimeout(() => {
      setHasStarted(true)
    }, delay)

    return () => clearTimeout(startTimeout)
  }, [delay])

  useEffect(() => {
    if (!hasStarted) return

    let index = 0
    const interval = setInterval(() => {
      index++
      setDisplayedText(text.slice(0, index))
      if (index >= text.length) {
        clearInterval(interval)
        setShowCursor(false)
        onComplete?.()
      }
    }, speed)

    return () => clearInterval(interval)
  }, [hasStarted, text, speed, onComplete])

  return (
    <span className={className}>
      {displayedText}
      {showCursor && (
        <span className="inline-block w-[2px] h-[0.8em] bg-gold ml-1 animate-pulse" />
      )}
    </span>
  )
}
