import { useRef, type CSSProperties, type ReactNode } from 'react'
import { motion, useInView } from 'framer-motion'

type WordsPullUpProps = {
  text: string
  className?: string
  style?: CSSProperties
  showAsterisk?: boolean
}

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

export function WordsPullUp({ text, className = '', style, showAsterisk = false }: WordsPullUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.01 })
  const words = text.split(' ')

  return (
    <span ref={ref} className={`inline-flex flex-wrap ${className}`} style={style}>
      {words.map((word, i) => {
        const isLast = i === words.length - 1
        const lastAIndex = showAsterisk && isLast ? word.toLowerCase().lastIndexOf('a') : -1

        let content: ReactNode = word
        if (lastAIndex >= 0) {
          content = (
            <>
              {word.slice(0, lastAIndex)}
              <span className="relative inline-block">
                {word[lastAIndex]}
                <span
                  aria-hidden
                  className="absolute top-[0.65em] -right-[0.3em] text-[0.31em] font-medium leading-none"
                >
                  *
                </span>
              </span>
              {word.slice(lastAIndex + 1)}
            </>
          )
        }

        return (
          <span
            key={`${word}-${i}`}
            className={`relative inline-block overflow-hidden mr-[0.2em] last:mr-0 ${
              showAsterisk && isLast ? 'pr-[0.35em]' : ''
            }`}
          >
            <motion.span
              className="inline-block whitespace-nowrap"
              initial={{ y: 20, opacity: 0 }}
              animate={inView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: EASE }}
            >
              {content}
            </motion.span>
          </span>
        )
      })}
    </span>
  )
}
