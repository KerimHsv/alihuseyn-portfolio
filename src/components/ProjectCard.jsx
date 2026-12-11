import { useRef } from 'react'
import { ZoomIn } from 'lucide-react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'

const springConfig = { damping: 28, stiffness: 160, mass: 0.55 }
const parallaxStrength = 14

export default function ProjectCard({ work, index, onClick }) {
  const cardRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'center center'],
  })

  const depthOffset = (index % 3) * 12

  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.45, 1], [0, 0.35, 1])
  const scrollY = useTransform(scrollYProgress, [0, 1], [50 + depthOffset, 0])
  const depthBlur = useTransform(scrollYProgress, [0, 1], [6, 0])
  const filter = useTransform(depthBlur, (v) => `blur(${v}px)`)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const offsetX = (event.clientX - (rect.left + rect.width / 2)) / rect.width
    const offsetY = (event.clientY - (rect.top + rect.height / 2)) / rect.height

    mouseX.set(offsetX * parallaxStrength)
    mouseY.set(offsetY * parallaxStrength)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity, y: scrollY, filter }}
      className="will-change-transform"
    >
      <motion.button
        type="button"
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.4, ease: 'easeInOut' }}
        className="group relative w-full overflow-hidden rounded-2xl border border-white/15 bg-background/20 text-left shadow-lg shadow-primary/10 backdrop-blur-md hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <motion.div
          style={{ x: springX, y: springY }}
          className="relative aspect-video overflow-hidden"
        >
          <motion.img
            src={work.src}
            alt={work.alt}
            loading="lazy"
            draggable={false}
            className="h-[115%] w-[115%] max-w-none -translate-x-[7.5%] -translate-y-[7.5%] object-cover"
          />

          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            whileHover={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileHover={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 text-primary-foreground shadow-xl">
              <ZoomIn className="h-7 w-7" />
            </span>
          </motion.div>
        </motion.div>
      </motion.button>
    </motion.div>
  )
}
