'use client';

import { motion } from 'framer-motion';

const services = [
  'Music Production',
  'Music Video Production',
  'Music Distribution',
  'Mixing & Mastering',
  'Short Film Production',
  'Content Management',
  'Copyright Protection',
  'Artist Support',
];

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-5">
        <div
          className="
            max-w-7xl
            mx-auto
            flex
            items-center
            justify-between
            backdrop-blur-xl
            bg-white/10
            border
            border-white/10
            rounded-full
            px-6
            py-4
          "
        >
          {/* Logo */}
          <div className="text-lg md:text-2xl font-black tracking-widest">
            ITMP
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8 text-sm tracking-wide text-gray-300">
            <a href="#services" className="hover:text-white transition">
              Services
            </a>

            <a href="#portfolio" className="hover:text-white transition">
              Portfolio
            </a>

            <a href="#about" className="hover:text-white transition">
              About
            </a>

            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </div>

          {/* CTA Button */}
          <button className="bg-white text-black px-5 py-2 rounded-full font-semibold hover:bg-gray-300 transition">
            Start Project
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-blue-950" />

        {/* Glow Effects */}
        <motion.div
          animate={{
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
          }}
          className="absolute top-10 left-10 w-96 h-96 bg-purple-500/20 blur-3xl rounded-full"
        />

        <motion.div
          animate={{
            x: [0, -40, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
          }}
          className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500/20 blur-3xl rounded-full"
        />

        {/* Hero Card */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="
            relative z-10
            max-w-6xl
            w-full
            backdrop-blur-xl
            bg-white/10
            border border-white/20
            rounded-[40px]
            p-10 md:p-20
            text-center
          "
        >
          <div className="inline-block px-4 py-2 rounded-full border border-white/20 bg-white/10 text-sm tracking-widest text-gray-300">
            INDEPENDENT TAMIL ENTERTAINMENT COMPANY
          </div>

          <h1 className="mt-8 text-5xl md:text-8xl font-black leading-tight tracking-wide">
            INDIE TAMIL
            <br />
            MUSIC PRODUCTION
          </h1>

          <p className="mt-8 text-lg md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            Creating cinematic Tamil music experiences through production,
            distribution, artist support, visual storytelling, and premium audio
            engineering.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6 mt-12">
            <button className="bg-white text-black px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-300 transition">
              Start Your Project
            </button>

            <button className="bg-white/10 border border-white/20 backdrop-blur-md px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition">
              Explore Portfolio
            </button>
          </div>
        </motion.div>
      </section>

      {/* SERVICES SECTION */}
<section
  id="services"
  className="py-32 px-6 max-w-7xl mx-auto"
>

  <div className="text-center mb-20">
    <h2 className="text-4xl md:text-6xl font-bold">
      OUR SERVICES
    </h2>

    <p className="text-gray-400 mt-6 text-lg md:text-xl">
      Complete creative solutions for independent Tamil artists and creators.
    </p>
  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

    {[
      {
        title: "Music Production",
        link: "/services/music-production",
      },
      {
        title: "Music Video Production",
        link: "/services/music-video-production",
      },
      {
        title: "Music Distribution",
        link: "/services/music-distribution",
      },
      {
        title: "Mixing & Mastering",
        link: "/services/mixing-mastering",
      },
      {
        title: "Short Film Production",
        link: "/services/short-film-production",
      },
      {
        title: "Content Management",
        link: "/services/content-management",
      },
      {
        title: "Copyright Protection",
        link: "/services/copyright-protection",
      },
      {
        title: "Artist Support",
        link: "/services/artist-support",
      },
    ].map((service, index) => (
      <motion.div
        key={index}
        whileHover={{
          y: -10,
          scale: 1.02,
        }}
        className="
          bg-white/5
          border border-white/10
          backdrop-blur-xl
          rounded-3xl
          p-8
          hover:bg-white/10
          transition
          flex
          flex-col
          justify-between
        "
      >

        <div>

          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 mb-6" />

          <h3 className="text-2xl font-bold leading-snug">
            {service.title}
          </h3>

          <p className="text-gray-400 mt-4">
            Professional quality solutions crafted for modern Tamil entertainment.
          </p>

        </div>

        {/* ACCESS BUTTON */}
        <a
          href={service.link}
          className="
            mt-8
            inline-flex
            items-center
            justify-center
            bg-white
            text-black
            px-6
            py-3
            rounded-full
            font-semibold
            hover:bg-gray-300
            transition
          "
        >
          Access Service
        </a>

      </motion.div>
    ))}

  </div>

</section>

      {/* PORTFOLIO SECTION */}
      <section id="portfolio" className="py-32 px-6 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold">FEATURED WORK</h2>

            <p className="text-gray-400 mt-6 text-lg md:text-xl">
              Music, visuals, and cinematic storytelling experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                whileHover={{ scale: 1.03 }}
                className="
                  overflow-hidden
                  rounded-3xl
                  border border-white/10
                  bg-white/5
                "
              >
                <div className="h-72 bg-gradient-to-br from-purple-500/30 to-blue-500/30" />

                <div className="p-6">
                  <h3 className="text-2xl font-bold">Tamil Indie Project</h3>

                  <p className="text-gray-400 mt-3">
                    Premium cinematic production crafted for modern audiences.
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="py-32 px-6 max-w-5xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold">ABOUT US</h2>

        <p className="mt-10 text-gray-400 text-lg md:text-2xl leading-relaxed">
          Indie Tamil Music Production is a creative entertainment company
          focused on empowering independent Tamil artists through high-end music
          production, visual storytelling, distribution, branding, copyright
          protection, and artist growth support.
        </p>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-32 px-6">
        <div
          className="
            max-w-5xl
            mx-auto
            text-center
            bg-white/5
            border border-white/10
            rounded-[40px]
            p-10 md:p-20
            backdrop-blur-xl
          "
        >
          <h2 className="text-4xl md:text-6xl font-bold">
            LET'S BUILD YOUR SOUND
          </h2>

          <p className="mt-8 text-gray-400 text-lg md:text-2xl leading-relaxed">
            From music production to global distribution — we help independent
            Tamil creators grow professionally.
          </p>

          <div className="flex flex-col md:flex-row justify-center gap-6 mt-12">
            <button className="bg-white text-black px-10 py-5 rounded-full font-semibold text-lg hover:bg-gray-300 transition">
              Contact Us
            </button>

            <button className="bg-white/10 border border-white/20 px-10 py-5 rounded-full font-semibold text-lg hover:bg-white/20 transition">
              View Services
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
