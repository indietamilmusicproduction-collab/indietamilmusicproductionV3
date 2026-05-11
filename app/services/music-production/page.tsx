export default function MusicProductionPage() {
  const services = [
    {
      title: 'Beat Production',
      desc: 'Industry-level beats crafted uniquely for your identity.',
    },
    {
      title: 'Vocal Recording',
      desc: 'Professional vocal recording with cinematic clarity.',
    },
    {
      title: 'Music Arrangement',
      desc: 'Powerful arrangements that elevate emotion and impact.',
    },
    {
      title: 'Mixing & Mastering',
      desc: 'Radio-ready sound optimized for all streaming platforms.',
    },
    {
      title: 'Background Scores',
      desc: 'Immersive cinematic scores for films and visuals.',
    },
    {
      title: 'Artist Development',
      desc: 'Helping artists evolve from raw talent to global recognition.',
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Concept',
      desc: 'We understand your vision, sound and artistic direction.',
    },
    {
      step: '02',
      title: 'Production',
      desc: 'Recording, arrangement and full production workflow.',
    },
    {
      step: '03',
      title: 'Mix & Master',
      desc: 'Perfecting sound quality with cinematic engineering.',
    },
    {
      step: '04',
      title: 'Release',
      desc: 'Preparing your music for worldwide distribution.',
    },
  ];

  return (
    <main className="bg-black text-white overflow-hidden">

      {/* HERO */}
      <section
        className="
          relative
          min-h-screen
          overflow-hidden
        "
      >

        {/* BACKGROUND IMAGE */}
        <div className="absolute inset-0">

          <img
            src="/hero-music-production.png.jpg"
            alt="Music Production Hero"
            className="
              w-full
              h-full
              object-cover
            "
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/35" />

          {/* CINEMATIC OVERLAY */}
          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black
              via-transparent
              to-black/20
            "
          />

          {/* PURPLE GLOW */}
          <div
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              w-[500px]
              h-[500px]
              bg-purple-500/20
              blur-[160px]
            "
          />

        </div>

        {/* NAVBAR */}
        <header
          className="
            fixed
            top-5
            left-1/2
            -translate-x-1/2
            z-50
            w-[95%]
            max-w-7xl
          "
        >

          <div
            className="
              flex
              items-center
              justify-between
              px-8
              py-4
              rounded-full
              border
              border-white/10
              bg-black/30
              backdrop-blur-2xl
            "
          >

            {/* LOGO */}
            <div className="flex items-center gap-4">

              <h1
                className="
                  text-3xl
                  font-black
                "
              >
                ITMP
              </h1>

              <div className="w-px h-8 bg-white/10" />

              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.2em]
                  text-gray-300
                  leading-relaxed
                "
              >
                Indie Tamil
                <br />
                Music Production
              </p>

            </div>

            {/* MENU */}
            <nav
              className="
                hidden
                lg:flex
                items-center
                gap-12
                text-sm
                text-gray-300
              "
            >

              <a href="#" className="hover:text-white transition">
                Home
              </a>

              <a href="#" className="hover:text-white transition">
                Services
              </a>

              <a href="#" className="hover:text-white transition">
                Portfolio
              </a>

              <a href="#" className="hover:text-white transition">
                About
              </a>

              <a href="#" className="hover:text-white transition">
                Contact
              </a>

            </nav>

            {/* BUTTON */}
            <button
              className="
                rounded-full
                bg-gradient-to-r
                from-purple-500
                to-blue-500
                px-7
                py-3
                text-sm
                font-semibold
                shadow-[0_0_40px_rgba(168,85,247,0.5)]
                transition
                hover:scale-105
              "
            >
              Start Project
            </button>

          </div>

        </header>

        {/* HERO CONTENT */}
        <div
          className="
            relative
            z-20
            min-h-screen
            flex
            items-end
            px-6
            md:px-16
            pb-24
          "
        >

          <div className="max-w-4xl">

            <div
              className="
                inline-flex
                items-center
                px-5
                py-2
                rounded-full
                border
                border-purple-500/30
                bg-purple-500/10
                backdrop-blur-xl
                text-purple-300
                uppercase
                tracking-[0.2em]
                text-sm
              "
            >
              Music Production
            </div>

            <h1
              className="
                mt-8
                text-5xl
                md:text-8xl
                font-black
                uppercase
                leading-[0.9]
              "
            >
              From Bedroom
              <br />
              Dreams To
              <br />

              <span
                className="
                  bg-gradient-to-r
                  from-purple-400
                  via-fuchsia-500
                  to-blue-400
                  bg-clip-text
                  text-transparent
                "
              >
                Global Stages
              </span>

            </h1>

            <p
              className="
                mt-8
                max-w-2xl
                text-xl
                text-gray-300
                leading-relaxed
              "
            >
              We transform independent artists into cinematic music experiences
              the world remembers.
            </p>

            {/* BUTTONS */}
            <div
              className="
                flex
                flex-col
                md:flex-row
                gap-5
                mt-12
              "
            >

              <button
                className="
                  rounded-full
                  bg-gradient-to-r
                  from-purple-500
                  to-blue-500
                  px-10
                  py-5
                  text-lg
                  font-semibold
                  shadow-[0_0_50px_rgba(168,85,247,0.5)]
                  transition
                  hover:scale-105
                "
              >
                Start Your Project
              </button>

              <button
                className="
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                  backdrop-blur-xl
                  px-10
                  py-5
                  text-lg
                  font-semibold
                  hover:bg-white/10
                  transition
                "
              >
                Explore Our Work
              </button>

            </div>

            {/* STATS */}
            <div
              className="
                flex
                flex-wrap
                gap-12
                mt-20
              "
            >

              {[
                ['150+', 'Songs Produced'],
                ['50+', 'Artists Worked'],
                ['10M+', 'Streams Generated'],
              ].map((item, index) => (
                <div key={index}>

                  <h3
                    className="
                      text-5xl
                      font-black
                      text-purple-400
                    "
                  >
                    {item[0]}
                  </h3>

                  <p className="mt-2 text-gray-400">
                    {item[1]}
                  </p>

                </div>
              ))}

            </div>

          </div>

        </div>

      </section>

      {/* SERVICES */}
      <section className="py-32 px-6 relative z-10">

        <div className="max-w-7xl mx-auto">

          {/* HEADING */}
          <div
            className="
              flex
              flex-col
              lg:flex-row
              justify-between
              gap-12
              mb-20
            "
          >

            <div>

              <p
                className="
                  uppercase
                  tracking-[0.2em]
                  text-purple-400
                  text-sm
                "
              >
                What We Offer
              </p>

              <h2
                className="
                  mt-4
                  text-4xl
                  md:text-6xl
                  font-black
                  uppercase
                  leading-tight
                "
              >
                Complete Music
                <br />
                Production Solutions
              </h2>

            </div>

            <p
              className="
                max-w-xl
                text-gray-400
                text-xl
                leading-relaxed
              "
            >
              From the first beat to the final master,
              we handle everything with cinematic precision.
            </p>

          </div>

          {/* CARDS */}
          <div
            className="
              grid
              md:grid-cols-2
              lg:grid-cols-3
              gap-8
            "
          >

            {services.map((service, index) => (
              <div
                key={index}
                className="
                  relative
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-white/10
                  bg-white/[0.03]
                  backdrop-blur-2xl
                  p-10
                  hover:border-purple-500/30
                  transition
                "
              >

                <div
                  className="
                    absolute
                    inset-0
                    opacity-0
                    hover:opacity-100
                    transition
                    bg-gradient-to-br
                    from-purple-500/10
                    to-blue-500/10
                  "
                />

                <div
                  className="
                    text-6xl
                    font-black
                    text-white/10
                  "
                >
                  0{index + 1}
                </div>

                <h3
                  className="
                    mt-8
                    text-3xl
                    font-bold
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-gray-400
                    text-lg
                    leading-relaxed
                  "
                >
                  {service.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* PROCESS */}
      <section className="py-32 px-6 relative z-10">

        <div className="max-w-7xl mx-auto">

          <p
            className="
              uppercase
              tracking-[0.2em]
              text-purple-400
              text-sm
            "
          >
            Our Process
          </p>

          <h2
            className="
              mt-4
              text-4xl
              md:text-6xl
              font-black
              uppercase
              leading-tight
            "
          >
            Your Journey,
            <br />
            Our Process
          </h2>

          <div
            className="
              grid
              md:grid-cols-4
              gap-12
              mt-24
            "
          >

            {process.map((step, index) => (
              <div
                key={index}
                className="
                  text-center
                "
              >

                <div
                  className="
                    mx-auto
                    w-28
                    h-28
                    rounded-full
                    border
                    border-purple-500/30
                    bg-white/[0.03]
                    backdrop-blur-xl
                    flex
                    items-center
                    justify-center
                    text-3xl
                    font-black
                  "
                >
                  {step.step}
                </div>

                <h3
                  className="
                    mt-10
                    text-3xl
                    font-bold
                  "
                >
                  {step.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-gray-400
                    text-lg
                    leading-relaxed
                  "
                >
                  {step.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </section>

      {/* CTA */}
      <section className="py-32 px-6">

        <div
          className="
            relative
            max-w-6xl
            mx-auto
            overflow-hidden
            rounded-[40px]
            border
            border-white/10
            bg-white/[0.03]
            backdrop-blur-2xl
            p-12
            md:p-24
            text-center
          "
        >

          <div
            className="
              absolute
              left-1/2
              top-0
              -translate-x-1/2
              w-[600px]
              h-[300px]
              bg-purple-500/20
              blur-[140px]
            "
          />

          <div className="relative z-10">

            <h2
              className="
                text-5xl
                md:text-7xl
                font-black
                uppercase
                leading-[0.95]
              "
            >
              Ready To Build
              <br />
              Your Sound?
            </h2>

            <p
              className="
                mt-8
                max-w-2xl
                mx-auto
                text-xl
                text-gray-400
                leading-relaxed
              "
            >
              Let’s transform your vision into
              a cinematic music experience.
            </p>

            <button
              className="
                mt-12
                rounded-full
                bg-gradient-to-r
                from-purple-500
                to-blue-500
                px-12
                py-5
                text-lg
                font-semibold
                shadow-[0_0_50px_rgba(168,85,247,0.5)]
                transition
                hover:scale-105
              "
            >
              Start Your Project
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}