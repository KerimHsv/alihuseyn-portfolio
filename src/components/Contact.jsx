import { useState } from 'react'

export default function Contact({ t }) {
  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-r from-gray-600 via-gray-800 to-gray-900 bg-[length:200%_200%] animate-gradient">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-accent via-background to-secondary bg-clip-text text-transparent animate-gradient-text">{t.contactTitle}</h2>
        
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-row gap-6 items-start flex-wrap justify-center">
            <a
              href="https://www.behance.net/alihuseyn"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 transition-transform hover:scale-105"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#1769ff] text-xl font-black text-white shadow-lg shadow-[#1769ff]/30">
                Be
              </span>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#1769ff] to-[#4a8dff] bg-clip-text text-transparent animate-gradient-text">Behance</span>
            </a>

            <a
              href="https://www.fiverr.com/alihuseynyt"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 transition-transform hover:scale-105"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#1dbf73] text-xl font-black text-white shadow-lg shadow-[#1dbf73]/30">
                fi
              </span>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#1dbf73] to-[#4ade80] bg-clip-text text-transparent animate-gradient-text">Fiverr</span>
            </a>

            <a
              href="https://www.instagram.com/alivrix"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 transition-transform hover:scale-105"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#515bd4] shadow-lg shadow-[#dd2a7b]/30">
                <svg viewBox="0 0 24 24" className="h-8 w-8 text-white" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2.2" />
                  <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="2.2" />
                  <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
                </svg>
              </span>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#515bd4] bg-clip-text text-transparent animate-gradient-text">Instagram</span>
            </a>

            <a
              href="https://x.com/AliHuuseyn"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 transition-transform hover:scale-105"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-black text-2xl font-black text-white shadow-lg shadow-black/30">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-white" fill="currentColor">
                  <path d="M18.9 2.5h3.1l-6.8 7.8 8 11.2h-6.3l-4.9-6.9-5.6 6.9H3.2l7.3-8.5L2.8 2.5h6.4l4.4 6.2 5.3-6.2Zm-1.1 17h1.7L8.2 4.4H6.4l11.4 15.1Z" />
                </svg>
              </span>
              <span className="text-2xl font-bold bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent animate-gradient-text">X</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
