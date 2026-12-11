import { useState } from 'react'
import { motion } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Customers from './components/Customers'
import Contact from './components/Contact'
import Navbar from './components/Navbar'

const translations = {
  en: {
    nav: ['Home', 'About', 'Portfolio', 'Customers', 'Contact'],
    heroText: 'Creating stunning visual designs and compelling video content for brands and creators.',
    scroll: 'View portfolio',
    aboutTitle: 'Who Am I?',
    aboutText:
      'Hello, I am Ali Huseyn. Since 2021, I have been working as both a Graphic Designer and Videographer. In the Graphic Design section, I mostly create game designs, especially for Minecraft and Roblox. The channels I have worked with so far range from 5 million+ to 10 million+ subscribers. I recommend scrolling through my website to the end to explore my Graphic Design and Videography portfolio.',
    portfolioOne: 'Graphic Design',
    portfolioTwo: 'Videography',
    focus: 'Focus',
    focusText: 'Design, video editing, social media content',
    featuredTitle: 'Portfolio',
    projectsTitle: 'Ali Huseyn Portfolio',
    graphicDescription: 'Logos, posters, social media designs, brand visuals, and creative compositions.',
    videoDescription: 'Video shooting, editing, reels, and dynamic visual content for social media.',
    contactTitle: 'Contact and Social Media',
    customersTitle: 'Customers',
    designCustomers: 'Design Customers',
    videographyCustomers: 'Videography Customers',
    noVideographyCustomers: 'Videography customers will be added soon.',
    contactText: 'Ali Huseyn’s graphic design and videography portfolio links.',
    graphicLabel: 'Graphic Design',
    videoLabel: 'Videography',
    name: 'Name',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'your@email.com',
    message: 'Message',
    messagePlaceholder: 'Your message...',
    send: 'Send message',
    footer: '© 2026 Ali Huseyn. All Rights Reserved. Design by Sypre',
  },
  tr: {
    nav: ['Ana sayfa', 'Hakkında', 'Portfolyo', 'Müşteriler', 'İletişim'],
    heroText: 'Markalar ve içerik üreticileri için çarpıcı görsel tasarımlar ve etkileyici video içerikleri oluşturuyorum.',
    scroll: 'Portfolyoyu gör',
    aboutTitle: 'Ben kimim?',
    aboutText:
      'Merhaba, ben Ali Huseyn. 2021 yılından beri hem Grafik Tasarımcı hem de Videographer olarak çalışıyorum. Grafik Tasarım bölümünde çoğunluk olarak Minecraft ve Roblox olmak üzere oyun tasarımları yapmaktayım. Şu ana kadar çalıştığım kanalların büyüklüğü 5 milyon+ ile 10 milyon+ arasında değişiyor. Grafik Tasarım ve Videography portfolyomu görmek için web sitemi sonuna kadar incelemenizi tavsiye ederim.',
    portfolioOne: 'Grafik Tasarım',
    portfolioTwo: 'Videografi',
    focus: 'Odak',
    focusText: 'Tasarım, video montaj, sosyal medya içerikleri',
    featuredTitle: 'Portfolyo',
    projectsTitle: 'Ali Huseyn Portfolyo',
    graphicDescription: 'Logo, poster, sosyal medya tasarımları, marka görselleri ve kreatif kompozisyonlar.',
    videoDescription: 'Video çekimi, montaj, reels ve sosyal medya için dinamik görsel içerikler.',
    contactTitle: 'İletişim ve Sosyal Media',
    customersTitle: 'Müşteriler',
    designCustomers: 'Tasarım müşterileri',
    videographyCustomers: 'Videografi müşterileri',
    noVideographyCustomers: 'Videografi müşterileri yakında eklenecek.',
    contactText: 'Ali Huseyn’in grafik tasarım ve video portfolyo linkleri.',
    graphicLabel: 'Grafik Tasarım',
    videoLabel: 'Videografi',
    name: 'Ad',
    namePlaceholder: 'Adınız',
    emailPlaceholder: 'email adresiniz',
    message: 'Mesaj',
    messagePlaceholder: 'Mesajınız...',
    send: 'Mesaj gönder',
    footer: '© 2026 Ali Huseyn. Tüm Hakları Saklıdır. Design by Sypre',
  },
  az: {
    nav: ['Ana səhifə', 'Haqqında', 'Portfolio', 'Müştərilər', 'Əlaqə'],
    heroText: 'Markalar və kontent yaradıcıları üçün möhtəşəm vizual dizaynlar və təsirli video kontentlər hazırlayıram.',
    scroll: 'Portfolioya bax',
    aboutTitle: 'Mən kiməm?',
    aboutText:
      'Salam, mən Ali Huseyn. 2021-ci ildən bəri həm Qrafik Dizayner, həm də Videoqraf kimi çalışıram. Qrafik Dizayn bölməsində əsasən Minecraft və Roblox olmaqla oyun dizaynları hazırlayıram. İndiyə qədər çalışdığım kanalların böyüklüyü 5 milyon+ ilə 10 milyon+ arasında dəyişir. Qrafik Dizayn və Videoqrafiya portfoliomu görmək üçün veb saytımı sonuna qədər nəzərdən keçirməyinizi tövsiyə edirəm.',
    portfolioOne: 'Qrafik Dizayn',
    portfolioTwo: 'Videoqrafiya',
    focus: 'Fokus',
    focusText: 'Dizayn, video montaj, sosial media kontenti',
    featuredTitle: 'Portfolio',
    projectsTitle: 'Ali Huseyn Portfolio',
    graphicDescription: 'Logo, poster, sosial media dizaynları, brend vizualları və kreativ kompozisiyalar.',
    videoDescription: 'Video çəkiliş, montaj, reels və sosial media üçün dinamik vizual kontent.',
    contactTitle: 'Əlaqə və Sosial Media',
    customersTitle: 'Müştərilər',
    designCustomers: 'Dizayn müştəriləri',
    videographyCustomers: 'Videoqrafiya müştəriləri',
    noVideographyCustomers: 'Videoqrafiya müştəriləri tezliklə əlavə olunacaq.',
    contactText: 'Ali Huseyn-in qrafik dizayn və videoqrafiya portfoliomu linkləri.',
    graphicLabel: 'Qrafik Dizayn',
    videoLabel: 'Videoqrafiya',
    name: 'Ad',
    namePlaceholder: 'Adınız',
    emailPlaceholder: 'email@adresiniz.com',
    message: 'Mesaj',
    messagePlaceholder: 'Mesajınız...',
    send: 'Mesaj göndər',
    footer: '© 2026 Ali Huseyn. Bütün hüquqlar qorunur. Design by Sypre',
  },
}

function App() {
  const [language, setLanguage] = useState('en')
  const t = translations[language]

  return (
    <div>
      <div className="relative min-h-screen overflow-hidden text-foreground transition-colors duration-300">
        <div className="fixed inset-0 -z-10 animated-orange-background"></div>
        <div className="fixed inset-0 -z-10 bg-black/10 backdrop-blur-[1px]"></div>
        <Navbar language={language} setLanguage={setLanguage} t={t} />
        <Hero t={t} />
        <About t={t} />
        <Projects t={t} />
        <Customers t={t} />
        <Contact t={t} />
        <footer className="bg-[#1e3a5f] border-t border-white/20 shadow-lg shadow-primary/10 py-6 pl-0 pr-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center md:text-left"
              >
                <p className="text-xs sm:text-sm md:text-[1.05rem] font-medium text-white">
                  {t.footer}
                </p>
              </motion.div>
              <div className="flex items-center justify-center space-x-2 sm:space-x-4 md:space-x-6 flex-1 flex-wrap">
                {t.nav.map((item, index) => {
                  const hrefs = ['#home', '#about', '#projects', '#customers', '#contact']
                  return (
                    <motion.a
                      key={item}
                      href={hrefs[index]}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 }}
                      className="text-xs sm:text-sm md:text-[1.05rem] font-medium text-white hover:text-primary transition-colors"
                    >
                      {item}
                    </motion.a>
                  )
                })}
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-center md:text-right"
              >
                <a href="mailto:info@alihuseyn.net" className="text-xs sm:text-sm md:text-[1.05rem] font-medium text-white hover:text-primary transition-colors">
                  info@alihuseyn.net
                </a>
              </motion.div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App
