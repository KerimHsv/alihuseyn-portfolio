import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
} from 'framer-motion'

const GAP = 20
const LOOP_DURATION = 35

function MarqueeCard({ item, onSelect }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelect(item)}
      whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
      className="group w-[min(85vw,320px)] shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-background/20 text-left shadow-lg shadow-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:w-[300px] md:w-[320px] lg:w-[340px]"
    >
      <motion.div className="relative aspect-video overflow-hidden">
        <img
          src={item.src}
          alt={item.alt}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover"
        />
        <motion.div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-80 transition-opacity group-hover:opacity-100" />
      </motion.div>
    </motion.button>
  )
}

export default function InfiniteMarquee({ items, onSelect }) {
  const trackRef = useRef(null)
  const controlsRef = useRef(null)
  const isDragging = useRef(false)
  const isHovered = useRef(false)
  const [loopWidth, setLoopWidth] = useState(0)

  const x = useMotionValue(0)
  const duplicated = [...items, ...items]

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (!track) return

      const children = Array.from(track.children)
      const half = children.length / 2
      if (half === 0) return

      let width = 0
      for (let i = 0; i < half; i += 1) {
        width += children[i].getBoundingClientRect().width + GAP
      }

      setLoopWidth(width)
    }

    measure()

    const observer = new ResizeObserver(measure)
    if (trackRef.current) observer.observe(trackRef.current)

    return () => observer.disconnect()
  }, [items])

  const wrapPosition = (value) => {
    if (loopWidth <= 0) return value
    if (value <= -loopWidth) return value + loopWidth
    if (value > 0) return value - loopWidth
    return value
  }

  useMotionValueEvent(x, 'change', (latest) => {
    if (!isDragging.current) return
    const wrapped = wrapPosition(latest)
    if (wrapped !== latest) x.set(wrapped)
  })

  const stopMarquee = () => {
    controlsRef.current?.stop()
    controlsRef.current = null
  }

  const startMarquee = () => {
    if (loopWidth <= 0 || isDragging.current || isHovered.current) return

    stopMarquee()

    const current = wrapPosition(x.get())
    x.set(current)

    // repeat: Infinity — current → current - loopWidth, then seamless loop back
    controlsRef.current = animate(x, [current, current - loopWidth], {
      ease: 'linear',
      duration: LOOP_DURATION,
      repeat: Infinity,
    })
  }

  useEffect(() => {
    startMarquee()
    return stopMarquee
  }, [loopWidth])

  const handleDragStart = () => {
    isDragging.current = true
    stopMarquee()
  }

  const handleDragEnd = () => {
    isDragging.current = false
    x.set(wrapPosition(x.get()))
    startMarquee()
  }

  return (
    <div
      className="relative w-full overflow-hidden py-2"
      onMouseEnter={() => {
        isHovered.current = true
        stopMarquee()
      }}
      onMouseLeave={() => {
        isHovered.current = false
        startMarquee()
      }}
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-background/95 to-transparent sm:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-background/95 to-transparent sm:w-16" />

      <motion.div
        ref={trackRef}
        style={{ x, gap: GAP }}
        drag="x"
        dragElastic={0.08}
        dragMomentum
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        className="flex w-max cursor-grab touch-pan-y active:cursor-grabbing"
      >
        {duplicated.map((item, index) => (
          <MarqueeCard key={`${item.src}-${index}`} item={item} onSelect={onSelect} />
        ))}
      </motion.div>
    </div>
  )
}
