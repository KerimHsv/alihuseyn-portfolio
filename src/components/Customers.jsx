import { ExternalLink, Play } from 'lucide-react'
import { motion } from 'framer-motion'

const designCustomers = [
  {
    name: 'Cash',
    channelId: 'UC0eLBYhxW9HC0P9PXQ73mpQ',
    subscribers: '10M+',
    avatar: '/channels4_profile.jpg',
  },
  {
    name: 'Samet Parlak 2',
    channelUrl: 'https://www.youtube.com/@SametParlak2',
    subscribers: '4.3M+',
    avatar: '/channels4_profile (1).jpg',
  },
  {
    name: 'Lia',
    channelUrl: 'https://www.youtube.com/@liabloxx',
    subscribers: '1.3M+',
    avatar: '/channels4_profile (2).jpg',
  },
  {
    name: 'Enes Arslan',
    channelId: 'UCOsvKKA3QwPV2Wo05q2m8tg',
    subscribers: '2.73M+',
    avatar: '/channels4_profile (3).jpg',
  },
  {
    name: 'Sbriser',
    channelUrl: 'https://www.youtube.com/@sbriser',
    subscribers: '2.26M+',
    avatar: '/channels4_profile (4).jpg',
  },
  {
    name: 'Harika Panda',
    channelUrl: 'https://www.youtube.com/@OfficialHarikaPanda',
    subscribers: '2.12M+',
    avatar: '/channels4_profile (5).jpg',
  },
  {
    name: 'Gürol Çalışkan',
    channelUrl: 'https://www.youtube.com/@gürolçalışkan',
    subscribers: '1.55M+',
    avatar: '/channels4_profile (6).jpg',
  },
  {
    name: 'Moni',
    channelUrl: 'https://www.youtube.com/@moni-mc',
    subscribers: '689K+',
    avatar: '/channels4_profile (7).jpg',
  },
  {
    name: 'LFLN Ademcan',
    channelUrl: 'https://www.youtube.com/@LFLN-Ademcan',
    subscribers: '560K+',
    avatar: '/channels4_profile (8).jpg',
  },
  {
    name: 'Wollech',
    channelUrl: 'https://www.youtube.com/@Wollech',
    subscribers: '533K+',
    avatar: '/channels4_profile (9).jpg',
  },
  {
    name: 'Lumi',
    channelUrl: 'https://www.youtube.com/@Lumi-mc',
    subscribers: '500K+',
    avatar: '/channels4_profile (10).jpg',
  },
  {
    name: 'KidMave',
    channelUrl: 'https://www.youtube.com/@kidmave',
    subscribers: '561K+',
    avatar: '/channels4_profile (11).jpg',
  },
]

const videographyCustomers = [
  {
    name: 'ENERGIZER PUBG Mobile',
    channelUrl: 'https://www.youtube.com/@ENERGIZERPUBGMOBILE',
    subscribers: '376K+',
    avatar: '/channels4_profile (12).jpg',
  },
  {
    name: 'ENERGIZER Gaming',
    channelUrl: 'https://www.youtube.com/@ENERGIZERGAMINGGG',
    subscribers: '55.8K+',
    avatar: '/channels4_profile (13).jpg',
  },
  {
    name: 'Ceyhuno',
    channelUrl: 'https://www.youtube.com/@Ceyhunoo',
    subscribers: '2.2K+',
    avatar: '/channels4_profile (14).jpg',
  },
]

export default function Customers({ t }) {
  return (
    <section id="customers" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-accent via-background to-secondary bg-clip-text text-transparent animate-gradient-text"
        >
          {t.customersTitle}
        </motion.h2>

        <div className="space-y-12">
          <CustomerGroup title={t.designCustomers} customers={designCustomers} color="from-accent to-primary" />
          <CustomerGroup title={t.videographyCustomers} customers={videographyCustomers} color="from-secondary to-accent" emptyText={t.noVideographyCustomers} />
        </div>
      </div>
    </section>
  )
}

function CustomerGroup({ title, customers, color, emptyText }) {
  const sortedCustomers = [...customers].sort((a, b) => parseSubscribers(b.subscribers) - parseSubscribers(a.subscribers))

  return (
    <div>
      <div className="mb-6 inline-block rounded-xl border border-white/20 bg-gradient-to-r from-[#1e3a5f] via-[#2a4a7f] to-[#1e3a5f] bg-[length:200%_200%] animate-gradient px-4 py-2">
        <h3 className="text-2xl font-bold text-white">{title}</h3>
      </div>
      {customers.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sortedCustomers.map((customer, index) => (
            <CustomerCard key={customer.channelId || customer.channelUrl} customer={customer} color={color} index={index} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/15 bg-background/20 p-6 text-muted-foreground backdrop-blur-md">
          {emptyText}
        </div>
      )}
    </div>
  )
}

function parseSubscribers(value) {
  const normalized = value.toLowerCase().replace('+', '').trim()
  const number = parseFloat(normalized)

  if (normalized.includes('m')) return number * 1000000
  if (normalized.includes('k')) return number * 1000

  return Number.isNaN(number) ? 0 : number
}

function CustomerCard({ customer, color, index }) {
  const channelUrl = customer.channelUrl || `https://www.youtube.com/channel/${customer.channelId}`

  return (
    <motion.a
      href={channelUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6, scale: 1.03 }}
      className="group relative overflow-hidden rounded-3xl border border-white/15 bg-background/25 p-6 shadow-xl shadow-primary/10 backdrop-blur-md transition-all hover:border-white/30 hover:shadow-2xl"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-10 transition-opacity group-hover:opacity-20`}></div>

      <div className="relative flex flex-col items-center text-center">
        <div className={`mb-5 flex h-28 w-28 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br ${color} p-1 shadow-lg`}>
          {customer.avatar ? (
            <img src={customer.avatar} alt={customer.name} className="h-full w-full rounded-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center rounded-full bg-black text-white">
              <Play className="h-10 w-10 fill-white" />
            </div>
          )}
        </div>

        <h4 className="mb-2 text-xl font-bold text-foreground">{customer.name}</h4>
        {customer.subscribers && (
          <p className="mb-4 text-sm font-semibold text-primary">{customer.subscribers} subscribers</p>
        )}

        <div className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium text-foreground transition-colors group-hover:bg-white/25">
          YouTube Channel
          <ExternalLink className="h-4 w-4" />
        </div>
      </div>
    </motion.a>
  )
}
