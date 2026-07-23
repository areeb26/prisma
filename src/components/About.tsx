import { useRef } from 'react'
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle'
import { ScrollRevealText } from './AnimatedLetter'

const BODY =
  'Over the last seven years, I have worked with Parallax, a Berlin-based production house that crafts cinema, series, and Noir Studio in Paris. Together, we have created work that has earned international acclaim at several major festivals.'

export function About() {
  const bodyRef = useRef<HTMLDivElement>(null)

  return (
    <section id="our-story" className="bg-black px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl rounded-2xl bg-[#101010] px-5 py-12 text-center sm:px-8 sm:py-16 md:px-12 md:py-20">
        <p className="mb-6 text-[10px] text-primary sm:mb-8 sm:text-xs">Visual arts</p>

        <h2 className="mx-auto mb-8 max-w-3xl text-3xl font-normal leading-[0.95] sm:mb-10 sm:text-4xl sm:leading-[0.9] md:text-5xl lg:text-6xl xl:text-7xl">
          <WordsPullUpMultiStyle
            segments={[
              { text: 'I am Marcus Chen,', className: 'font-normal' },
              {
                text: 'a self-taught director.',
                className: 'italic font-serif font-normal',
              },
              {
                text: 'I have skills in color grading, visual effects, and narrative design.',
                className: 'font-normal',
              },
            ]}
            className="justify-center"
          />
        </h2>

        <div ref={bodyRef} className="mx-auto max-w-2xl">
          <ScrollRevealText
            text={BODY}
            targetRef={bodyRef}
            className="m-0 text-xs sm:text-sm md:text-base"
            style={{ color: '#DEDBC8', lineHeight: 1.55 }}
          />
        </div>
      </div>
    </section>
  )
}
