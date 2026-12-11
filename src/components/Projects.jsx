import { useState } from 'react'
import { Brush, ExternalLink, Instagram, Palette, Video, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import InfiniteMarquee from './InfiniteMarquee'

const featuredWorks = [
  { src: '/portfolio/portfolio-1.png', alt: 'Roblox thumbnail design' },
  { src: '/portfolio/portfolio-2.png', alt: 'Minecraft elephant thumbnail' },
  { src: '/portfolio/portfolio-3.png', alt: 'Minecraft prison thumbnail' },
  { src: '/portfolio/portfolio-4.png', alt: 'Minecraft SEN thumbnail' },
  { src: '/portfolio/portfolio-5.png', alt: 'Minecraft airport thumbnail' },
  { src: '/portfolio/portfolio-6.png', alt: 'Minecraft tunnel thumbnail' },
  { src: '/portfolio/portfolio-7.png', alt: 'Horror chase thumbnail' },
  { src: '/portfolio/portfolio-8.png', alt: 'Minecraft wolf thumbnail' },
  { src: '/portfolio/portfolio-9.png', alt: 'Clown chase thumbnail' },
]

const projects = (t) => [
  {
    title: t.portfolioOne,
    links: [
      { label: 'Behance', href: 'https://www.behance.net/alihuseyn', icon: Palette },
      { label: 'Fiverr', href: 'https://www.fiverr.com/alihuseynyt', icon: Brush },
      { label: 'X', href: 'https://x.com/AliHuuseyn', icon: ExternalLink },
    ],
    color: 'from-primary to-accent',
  },
  {
    title: t.portfolioTwo,
    links: [
      { label: 'Instagram', href: 'https://www.instagram.com/alivrix', icon: Instagram },
    ],
    color: 'from-primary to-secondary',
  },
]

export default function Projects({ t }) {
  const [lightboxImage, setLightboxImage] = useState(null)
  const portfolioProjects = projects(t)

  return (
    <section id="projects" className="py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl md:text-5xl bg-gradient-to-r from-accent via-background to-secondary bg-clip-text text-transparent animate-gradient-text">
            {t.featuredTitle}
          </h2>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mb-14 w-full overflow-hidden"
      >
        <InfiniteMarquee items={featuredWorks} onSelect={setLightboxImage} />
      </motion.div>

      <div className="mx-auto max-w-7xl">

        <motion.div className="grid gap-6 md:grid-cols-2">
          {portfolioProjects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group relative overflow-hidden rounded-2xl border border-white/15 bg-background/25 backdrop-blur-md transition-all duration-300 hover:shadow-2xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 transition-opacity duration-300 group-hover:opacity-10`} />

              <div className="relative p-6">
                <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${project.color}`}>
                  {index === 1 ? <Video className="h-6 w-6 text-white" /> : <Brush className="h-6 w-6 text-white" />}
                </div>
                <h4 className="mb-6 text-2xl font-semibold">{project.title}</h4>

                <div className="flex flex-wrap gap-4">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-muted-foreground transition-colors hover:text-primary"
                    >
                      <link.icon className="mr-2 h-4 w-4" />
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setLightboxImage(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="max-h-[90vh] max-w-full rounded-xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
