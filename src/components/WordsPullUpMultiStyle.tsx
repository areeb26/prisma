import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

type Segment = {
  text: string
  className?: string
}

type WordsPullUpMultiStyleProps = {
  segments: Segment[]
  className?: string
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function WordsPullUpMultiStyle({ segments, className = '' }: WordsPullUpMultiStyleProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.01 })

  const words = segments.flatMap((seg, si) => {
    const parts = seg.text.split(' ').filter(Boolean)
    return parts.map((word, wi) => ({
      word,
      className: seg.className ?? '',
      key: `${si}-${wi}-${word}`,
    }))
  })

  return (
    <span ref={ref} className={`inline-flex flex-wrap justify-center ${className}`}>
      {words.map((item, i) => (
        <span key={item.key} className="inline-block overflow-hidden mr-[0.28em] last:mr-0">
          <motion.span
            className={`inline-block ${item.className}`}
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
          >
            {item.word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
