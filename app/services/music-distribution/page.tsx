export default function MusicDistributionPage() {
  const platforms = [
    'Spotify',
    'Apple Music',
    'YouTube Music',
    'Amazon Music',
    'JioSaavn',
    'Wynk Music',
  ];

  return (
    <main className="bg-black text-white overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-screen overflow-hidden">
        {/* HERO IMAGE */}
        <div className="absolute inset-0">
          <img
            src="https://i.ibb.co/SDYvXwN8/music-distribution-hero.png"
            alt="Music Distribution Hero"
            className="w-full h-full object-cover"
          />

          {/* OVERLAYS */}
          <div className="absolute inset-0 bg-black/20" />

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-t
              from-black
              via-black/20
              to-black/30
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
              w-[700px]
              h-[700px]
              bg-purple-500/20
              blur-[180px]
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
              <h1 className="text-3xl font-black">ITMP</h1>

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
                Contact
              </a>
            </nav>

            {/* BUTTON */}
            <a
  href="https://indietamilmusicproduction-hz3.caffeine.xyz/"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-flex
    items-center
    justify-center
    rounded-full
    bg-gradient-to-r
    from-purple-500
    to-blue-500
    px-7
    py-3
    text-sm
    font-semibold
    hover:scale-105
    transition
    shadow-[0_0_40px_rgba(168,85,247,0.5)]
  "
>
  Start Distribution
</a>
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
          <div className="max-w-5xl">
            {/* BADGE */}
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
              Music Distribution
            </div>

            {/* TITLE */}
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
              From Local Talent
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
                To Global Streams
              </span>
            </h1>

            {/* DESC */}
            <p
              className="
                mt-8
                max-w-2xl
                text-xl
                text-gray-300
                leading-relaxed
              "
            >
              Distribute your music worldwide across every major streaming
              platform and grow your audience globally.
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
              <a
  href="https://indietamilmusicproduction-hz3.caffeine.xyz/"
  target="_blank"
  rel="noopener noreferrer"
  className="
    inline-flex
    items-center
    justify-center
    rounded-full
    bg-gradient-to-r
    from-purple-500
    to-blue-500
    px-7
    py-3
    text-sm
    font-semibold
    hover:scale-105
    transition
    shadow-[0_0_40px_rgba(168,85,247,0.5)]
  "
>
  Release Your Song 
</a>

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
                View Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STREAMING PLATFORMS */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p
              className="
                uppercase
                tracking-[0.2em]
                text-purple-400
                text-sm
              "
            >
              Streaming Platforms
            </p>

            <h2
              className="
                mt-4
                text-4xl
                md:text-6xl
                font-black
                uppercase
              "
            >
              Reach Every Platform
            </h2>
          </div>

          <div
            className="
              grid
              md:grid-cols-3
              lg:grid-cols-6
              gap-6
            "
          >
            {platforms.map((platform, index) => (
              <div
                key={index}
                className="
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.03]
                  backdrop-blur-2xl
                  p-8
                  text-center
                  hover:border-purple-500/30
                  transition
                "
              >
                <h3
                  className="
                    text-xl
                    font-bold
                  "
                >
                  {platform}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DISTRIBUTION PROCESS */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <p
              className="
                uppercase
                tracking-[0.2em]
                text-purple-400
                text-sm
              "
            >
              Distribution Process
            </p>

            <h2
              className="
                mt-4
                text-4xl
                md:text-7xl
                font-black
                uppercase
                leading-tight
              "
            >
              Your Music.
              <br />
              Worldwide Release.
            </h2>
          </div>

          <div
            className="
              grid
              md:grid-cols-4
              gap-8
              relative
            "
          >
            <div
              className="
                hidden
                md:block
                absolute
                top-16
                left-0
                w-full
                h-px
                bg-gradient-to-r
                from-purple-500
                via-fuchsia-500
                to-blue-500
              "
            />

            {[
              {
                step: '01',
                title: 'Upload',
                desc: 'Send your audio, artwork and release details.',
              },
              {
                step: '02',
                title: 'Review',
                desc: 'Our team checks quality and platform standards.',
              },
              {
                step: '03',
                title: 'Distribution',
                desc: 'Your music goes live across global platforms.',
              },
              {
                step: '04',
                title: 'Monetize',
                desc: 'Track streams, royalties and audience growth.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="
                  relative
                  z-10
                  text-center
                "
              >
                <div
                  className="
                    mx-auto
                    w-32
                    h-32
                    rounded-full
                    border
                    border-purple-500/30
                    bg-black
                    backdrop-blur-2xl
                    flex
                    items-center
                    justify-center
                    text-4xl
                    font-black
                    shadow-[0_0_50px_rgba(168,85,247,0.2)]
                  "
                >
                  {item.step}
                </div>

                <h3
                  className="
                    mt-10
                    text-3xl
                    font-bold
                  "
                >
                  {item.title}
                </h3>

                <p
                  className="
                    mt-5
                    text-gray-400
                    text-lg
                    leading-relaxed
                  "
                >
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT SERVICES */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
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
                Supporting Services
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
                More Than
                <br />
                Distribution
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
              We help artists protect, monetize and grow their music career
              beyond streaming platforms.
            </p>
          </div>

          {/* CARDS */}
          <div
            className="
              grid
              md:grid-cols-2
              lg:grid-cols-4
              gap-8
            "
          >
            {[
              {
                title: 'YouTube Content ID',
                desc: 'Protect your music and monetize copyright claims automatically.',
              },
              {
                title: 'Official Artist Channel',
                desc: 'Apply and manage your YouTube Official Artist Channel professionally.',
              },
              {
                title: 'Royalty Collection',
                desc: 'Track and collect earnings from global streaming platforms.',
              },
              {
                title: '24/7 Artist Support',
                desc: 'Dedicated support for releases, analytics and distribution help.',
              },
            ].map((service, index) => (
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
                    top-0
                    left-1/2
                    -translate-x-1/2
                    w-[200px]
                    h-[120px]
                    bg-purple-500/10
                    blur-[80px]
                  "
                />

                <div
                  className="
                    relative
                    z-10
                    text-6xl
                    font-black
                    text-white/10
                  "
                >
                  0{index + 1}
                </div>

                <h3
                  className="
                    relative
                    z-10
                    mt-8
                    text-3xl
                    font-bold
                    leading-tight
                  "
                >
                  {service.title}
                </h3>

                <p
                  className="
                    relative
                    z-10
                    mt-6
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

      {/* PRICING */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <p
              className="
                uppercase
                tracking-[0.2em]
                text-purple-400
                text-sm
              "
            >
              Pricing Plans
            </p>

            <h2
              className="
                mt-4
                text-4xl
                md:text-7xl
                font-black
                uppercase
                leading-tight
              "
            >
              Choose Your
              <br />
              Distribution Plan
            </h2>
          </div>

          <div
            className="
              grid
              md:grid-cols-3
              gap-8
            "
          >
            {[
              {
                title: 'Starter',
                price: '₹999',
                desc: 'Best for independent artists releasing their first music.',
                features: [
                  'Global Distribution',
                  'Spotify & Apple Music',
                  'Basic Analytics',
                  '1 Release',
                ],
              },
              {
                title: 'Professional',
                price: '₹2999',
                featured: true,
                desc: 'Perfect for growing artists and serious releases.',
                features: [
                  'Unlimited Releases',
                  'YouTube Content ID',
                  'Royalty Collection',
                  'Priority Support',
                ],
              },
              {
                title: 'Label',
                price: 'Custom',
                desc: 'For labels and artist management operations.',
                features: [
                  'Multi Artist Access',
                  'Dedicated Manager',
                  'OAC Support',
                  'Advanced Analytics',
                ],
              },
            ].map((plan, index) => (
              <div
                key={index}
                className={`
                  relative
                  overflow-hidden
                  rounded-[40px]
                  border
                  p-12
                  backdrop-blur-2xl
                  ${
                    plan.featured
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-white/10 bg-white/[0.03]'
                  }
                `}
              >
                <div
                  className="
                    absolute
                    top-0
                    left-1/2
                    -translate-x-1/2
                    w-[300px]
                    h-[180px]
                    bg-purple-500/10
                    blur-[100px]
                  "
                />

                <div className="relative z-10">
                  <h3
                    className="
                      text-3xl
                      font-black
                    "
                  >
                    {plan.title}
                  </h3>

                  <div
                    className="
                      mt-8
                      text-6xl
                      font-black
                      text-purple-400
                    "
                  >
                    {plan.price}
                  </div>

                  <p
                    className="
                      mt-6
                      text-gray-400
                      text-lg
                      leading-relaxed
                    "
                  >
                    {plan.desc}
                  </p>

                  <div className="mt-10 space-y-5">
                    {plan.features.map((feature, i) => (
                      <div
                        key={i}
                        className="
                          flex
                          items-center
                          gap-4
                        "
                      >
                        <div
                          className="
                            w-2
                            h-2
                            rounded-full
                            bg-purple-400
                          "
                        />

                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    className="
                      mt-12
                      w-full
                      rounded-full
                      bg-gradient-to-r
                      from-purple-500
                      to-blue-500
                      py-5
                      text-lg
                      font-semibold
                      hover:scale-[1.02]
                      transition
                    "
                  >
                    Get Started
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
