import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle'

const FEATURE_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_133058_0504132a-0cf3-4450-a370-8ea3b05c95d4.mp4'

const ICON_STORYBOARD =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171918_4a5edc79-d78f-4637-ac8b-53c43c220606.png&w=1280&q=85'

const ICON_CRITIQUES =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171741_ed9845ab-f5b2-4018-8ce7-07cc01823522.png&w=1280&q=85'

const ICON_CAPSULE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260405_171809_f56666dc-c099-4778-ad82-9ad4f209567b.png&w=1280&q=85'

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

type ChecklistCardProps = {
  number: string
  title: string
  icon: string
  items: string[]
  delay: number
  inView: boolean
}

function ChecklistCard({ number, title, icon, items, delay, inView }: ChecklistCardProps) {
  return (
    <motion.article
      className="flex min-h-0 min-w-0 flex-col justify-between rounded-2xl bg-[#212121] p-4 sm:p-5 md:p-6"
      initial={{ scale: 0.95, opacity: 0 }}
      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
      transition={{ duration: 0.6, delay, ease: EASE }}
    >
      <div>
        <img
          src={icon}
          alt=""
          className="mb-6 h-10 w-10 rounded object-cover sm:mb-8 sm:h-12 sm:w-12"
        />
        <h3 className="mb-4 text-base font-medium text-primary sm:mb-5 sm:text-lg md:text-xl">
          <span className="mr-2 text-xs text-gray-500 sm:text-sm">{number}</span>
          {title}
        </h3>
        <ul className="flex flex-col gap-2.5 sm:gap-3">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-xs text-gray-400 sm:text-sm">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary sm:h-4 sm:w-4" strokeWidth={2.5} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <a
        href="#inquiries"
        className="mt-6 inline-flex items-center gap-2 text-xs text-primary transition-opacity hover:opacity-80 sm:mt-8 sm:text-sm"
      >
        Learn more
        <ArrowRight className="h-3.5 w-3.5 -rotate-45 sm:h-4 sm:w-4" strokeWidth={2} />
      </a>
    </motion.article>
  )
}

export function Features() {
  const gridRef = useRef<HTMLDivElement>(null)
  const inView = useInView(gridRef, { once: true, margin: '-100px' })

  return (
    <section
      id="programs"
      className="relative min-h-screen overflow-hidden bg-black px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24"
    >
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-[0.15]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-10 text-center sm:mb-12 md:mb-16">
          <h2 className="m-0">
            <span className="mb-2 block text-xl font-normal sm:mb-3 sm:text-2xl md:text-3xl lg:text-4xl">
              <WordsPullUpMultiStyle
                segments={[
                  {
                    text: 'Studio-grade workflows for visionary creators.',
                    className: 'font-normal text-primary',
                  },
                ]}
              />
            </span>
            <span className="block text-xl font-normal sm:text-2xl md:text-3xl lg:text-4xl">
              <WordsPullUpMultiStyle
                segments={[
                  {
                    text: 'Built for pure vision. Powered by art.',
                    className: 'font-normal text-gray-500',
                  },
                ]}
              />
            </span>
          </h2>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-3 sm:gap-2 md:grid-cols-2 md:gap-1 lg:grid-cols-4 lg:h-[480px]"
        >
          <motion.article
            className="relative min-h-[280px] min-w-0 overflow-hidden rounded-2xl md:min-h-[320px] lg:min-h-0"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.6, delay: 0, ease: EASE }}
          >
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={FEATURE_VIDEO}
              autoPlay
              loop
              muted
              playsInline
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <p
              className="absolute bottom-0 left-0 right-0 m-0 p-4 text-sm font-medium sm:p-5 sm:text-base md:text-lg"
              style={{ color: '#E1E0CC' }}
            >
              Your creative canvas.
            </p>
          </motion.article>

          <ChecklistCard
            number="01"
            title="Project Storyboard."
            icon={ICON_STORYBOARD}
            delay={0.15}
            inView={inView}
            items={[
              'Shot-by-shot sequencing',
              'Scene notes & references',
              'Collaborative timelines',
              'Export-ready boards',
            ]}
          />

          <ChecklistCard
            number="02"
            title="Smart Critiques."
            icon={ICON_CRITIQUES}
            delay={0.3}
            inView={inView}
            items={[
              'AI frame analysis',
              'Creative director notes',
              'Tool integrations',
            ]}
          />

          <ChecklistCard
            number="03"
            title="Immersion Capsule."
            icon={ICON_CAPSULE}
            delay={0.45}
            inView={inView}
            items={[
              'Notification silencing',
              'Ambient soundscapes',
              'Schedule syncing',
            ]}
          />
        </div>
      </div>
    </section>
  )
}
