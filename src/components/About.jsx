export default function About({ t }) {
  return (
    <section id="about" className="py-20 px-4 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-600 via-gray-800 to-gray-900 animate-gradient">
      <div className="w-full">
        <h2 className="mb-10 text-center text-4xl font-bold sm:text-5xl md:text-6xl bg-gradient-to-r from-accent via-background to-secondary bg-clip-text text-transparent animate-gradient-text">
          {t.aboutTitle}
        </h2>

        <div className="flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <div className="rounded-2xl bg-gradient-to-r from-[#1e3a5f] via-[#2a4a7f] to-[#1e3a5f] bg-[length:200%_200%] animate-gradient p-8 md:p-10">
              <p className="text-left text-lg sm:text-xl md:text-2xl font-medium leading-relaxed text-white sm:text-3xl sm:leading-relaxed md:text-[2rem] md:leading-[1.8]">
                {t.aboutText}
              </p>
            </div>
          </div>
          <div className="flex-1">
            <img
              src="/cartoon-character.png"
              alt="Cartoon character"
              className="w-4/5 mx-auto rounded-2xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
