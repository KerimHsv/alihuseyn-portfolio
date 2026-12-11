import { motion } from 'framer-motion'
import { Youtube, ExternalLink } from 'lucide-react'

export default function Channels() {
  const channels = [
    {
      name: 'Main Channel',
      subscribers: '100K+',
      views: '50M+',
      description: 'Roblox dünyasında sınır tanımayan maceralarla dolu eğlenceli anlar.',
      link: 'https://youtube.com',
      color: 'from-red-500 to-pink-500',
    },
    {
      name: 'Gaming Channel',
      subscribers: '50K+',
      views: '25M+',
      description: 'Minecraft ve diğer oyunlardan harika içerikler.',
      link: 'https://youtube.com',
      color: 'from-green-500 to-emerald-500',
    },
    {
      name: 'Vlog Channel',
      subscribers: '25K+',
      views: '10M+',
      description: 'Günlük yaşam ve vlog içerikleri.',
      link: 'https://youtube.com',
      color: 'from-blue-500 to-cyan-500',
    },
  ]

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-4 text-center"
        >
          Kanallarımız
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-lg text-muted-foreground mb-12 text-center max-w-2xl mx-auto"
        >
          İzleyicilerin ilgisini çeken, gençleri ve aileleri ekran başına kilitleyen güvenilir kanallardan oluşan büyüyen bir portföyü yönetiyoruz.
        </motion.p>
        
        <div className="grid md:grid-cols-3 gap-6">
          {channels.map((channel, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-accent to-background border border-border hover:shadow-2xl transition-all duration-300"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${channel.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              <div className="relative p-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${channel.color} flex items-center justify-center mb-4`}>
                  <Youtube className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{channel.name}</h3>
                
                <div className="flex space-x-4 mb-4 text-sm">
                  <div>
                    <span className="font-semibold">{channel.subscribers}</span>
                    <span className="text-muted-foreground ml-1">Abone</span>
                  </div>
                  <div>
                    <span className="font-semibold">{channel.views}</span>
                    <span className="text-muted-foreground ml-1">İzlenme</span>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6">{channel.description}</p>
                
                <a
                  href={channel.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  <span>Kanala Git</span>
                  <ExternalLink className="w-4 h-4 ml-2" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
