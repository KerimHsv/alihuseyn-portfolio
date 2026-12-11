import { useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'

export default function Navbar({ language, setLanguage, t }) {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: t.nav[0], href: '#home' },
    { name: t.nav[1], href: '#about' },
    { name: t.nav[2], href: '#projects' },
    { name: t.nav[3], href: '#customers' },
    { name: t.nav[4], href: '#contact' },
  ]

  const languages = [
    { code: 'en', label: 'EN', name: 'English', flag: 'gb' },
    { code: 'tr', label: 'TR', name: 'Türkçe', flag: 'tr' },
    { code: 'az', label: 'AZ', name: 'Azərbaycanca', flag: 'az' },
  ]

  const selectedLanguage = languages.find((item) => item.code === language)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 animated-navbar-background backdrop-blur-md border-b border-white/20 shadow-lg shadow-primary/10">
      <div className="max-w-6xl mx-auto pr-4 sm:pr-6 lg:pr-8">
        <div className="flex items-center justify-between h-16 pl-0">
          <div className="flex-shrink-0 ml-2 sm:ml-0">
            <a href="#home" className="flex items-center justify-center gap-3 rounded-xl border border-white/20 bg-gradient-to-r from-[#1e3a5f] via-[#2a4a7f] to-[#1e3a5f] bg-[length:200%_200%] animate-gradient px-4 text-2xl backdrop-blur-md shadow-lg max-sm:border-0 max-sm:bg-transparent max-sm:px-2 max-sm:backdrop-blur-none max-sm:shadow-none">
              <img src="/Ali_Huseyn_LOGO.png" alt="AH Logo" className="h-10 w-auto object-contain max-sm:h-12 max-sm:drop-shadow-2xl max-sm:brightness-75" />
              <span className="font-bold tracking-wide bg-gradient-to-r from-white via-white/80 to-white bg-clip-text text-transparent animate-gradient-text max-sm:hidden" style={{ fontFamily: 'Agency, sans-serif' }}>
                Ali Huseyn
              </span>
            </a>
          </div>
          
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-foreground hover:text-primary transition-colors"
                >
                  {item.name}
                </a>
              ))}
              <LanguageDropdown
                languages={languages}
                selectedLanguage={selectedLanguage}
                setLanguage={setLanguage}
              />
            </div>
          </div>

          <div className="md:hidden flex items-center space-x-4">
            <LanguageDropdown
              languages={languages}
              selectedLanguage={selectedLanguage}
              setLanguage={setLanguage}
              compact
            />
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-accent transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background border-b">
          <div className="px-4 pt-2 pb-4 space-y-2">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block px-3 py-2 rounded-lg hover:bg-accent transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

function LanguageDropdown({ languages, selectedLanguage, setLanguage, compact = false }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 rounded-xl border border-primary/20 bg-background/80 shadow-lg shadow-primary/5 backdrop-blur-md transition-all hover:border-primary/50 hover:bg-accent ${
          compact ? 'px-2 py-2 text-xs' : 'px-3 py-2 text-sm'
        }`}
      >
        <FlagIcon code={selectedLanguage.flag} />
        {!compact && <span className="font-medium">{selectedLanguage.label}</span>}
        <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full pt-2">
          <div className="min-w-40 overflow-hidden rounded-2xl border border-primary/20 bg-background/95 p-2 shadow-2xl shadow-primary/10 backdrop-blur-xl">
            {languages.map((item) => (
              <button
                key={item.code}
                onClick={() => {
                  setLanguage(item.code)
                  setIsOpen(false)
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                  selectedLanguage.code === item.code
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-accent'
                }`}
              >
                <FlagIcon code={item.flag} />
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function AhLogo() {
  return (
    <svg viewBox="0 0 120 80" className="h-10 w-14 drop-shadow-lg" aria-hidden="true">
      <defs>
        <linearGradient id="ahLogoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFC81E" />
          <stop offset="45%" stopColor="#E87F24" />
          <stop offset="100%" stopColor="#D94A00" />
        </linearGradient>
      </defs>
      <path
        fill="url(#ahLogoGradient)"
        d="M14 72 45 8l31 64H60L45 38 29 72H14Zm58-64h17v25h20V8h17v64h-17V47H89v25H72V8Z"
      />
      <path
        fill="#B93A00"
        opacity="0.65"
        d="M29 72c27-25 54-39 91-39v14c-32 0-57 9-84 25h-7Z"
      />
      <path
        fill="#FF7A00"
        d="M19 72c30-30 60-45 101-45v14c-36 0-65 11-94 31h-7Z"
      />
    </svg>
  )
}

function FlagIcon({ code }) {
  const flags = {
    gb: (
      <svg viewBox="0 0 60 40" className="h-4 w-6 rounded-sm shadow-sm">
        <path fill="#012169" d="M0 0h60v40H0z" />
        <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
        <path stroke="#C8102E" strokeWidth="4" d="m0 0 60 40M60 0 0 40" />
        <path stroke="#fff" strokeWidth="14" d="M30 0v40M0 20h60" />
        <path stroke="#C8102E" strokeWidth="8" d="M30 0v40M0 20h60" />
      </svg>
    ),
    tr: (
      <svg viewBox="0 0 60 40" className="h-4 w-6 rounded-sm shadow-sm">
        <path fill="#E30A17" d="M0 0h60v40H0z" />
        <circle cx="25" cy="20" r="10" fill="#fff" />
        <circle cx="28" cy="20" r="8" fill="#E30A17" />
        <path fill="#fff" d="m38 14 1.8 4.1 4.4-1.3-2.3 3.9 3.8 2.6-4.5.7.3 4.6-3.5-3-3.5 3 .3-4.6-4.5-.7 3.8-2.6-2.3-3.9 4.4 1.3z" />
      </svg>
    ),
    az: (
      <svg viewBox="0 0 60 40" className="h-4 w-6 rounded-sm shadow-sm">
        <path fill="#00B5E2" d="M0 0h60v13.33H0z" />
        <path fill="#EF3340" d="M0 13.33h60v13.34H0z" />
        <path fill="#509E2F" d="M0 26.67h60V40H0z" />
        <circle cx="29" cy="20" r="6.5" fill="#fff" />
        <circle cx="31" cy="20" r="5.2" fill="#EF3340" />
        <path fill="#fff" d="m39 15.5 1.1 2.5 2.7-.8-1.4 2.4 2.3 1.6-2.8.4.2 2.8-2.1-1.8-2.1 1.8.2-2.8-2.8-.4 2.3-1.6-1.4-2.4 2.7.8z" />
      </svg>
    ),
  }

  return flags[code]
}
