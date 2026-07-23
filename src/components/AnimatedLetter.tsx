import type { CSSProperties, RefObject } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

type AnimatedLetterProps = {
  char: string
  index: number
  total: number
  scrollYProgress: MotionValue<number>
}

export function AnimatedLetter({ char, index, total, scrollYProgress }: AnimatedLetterProps) {
  const charProgress = index / Math.max(total - 1, 1)
  const opacity = useTransform(
    scrollYProgress,
    [charProgress - 0.1, charProgress + 0.05],
    [0.2, 1],
  )

  return (
    <motion.span style={{ opacity }} className="inline">
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  )
}

type ScrollRevealTextProps = {
  text: string
  className?: string
  style?: CSSProperties
  targetRef: RefObject<HTMLElement | null>
}

export function ScrollRevealText({ text, className = '', style, targetRef }: ScrollRevealTextProps) {
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start 0.8', 'end 0.2'],
  })

  const chars = text.split('')

  return (
    <p className={className} style={style}>
      {chars.map((char, i) => (
        <AnimatedLetter
          key={`${i}-${char}`}
          char={char}
          index={i}
          total={chars.length}
          scrollYProgress={scrollYProgress}
        />
      ))}
    </p>
  )
}
