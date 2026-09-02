export default function Home() {
  const experiences = [
    {
      name: "Easy Hike",
      duration: "2 hours",
      price: "90,000 MGA",
      description: "A relaxed walk through the rainforest, perfect for discovering Ranomafana at your own pace.",
    },
    {
      name: "Medium Hike",
      duration: "4 hours",
      price: "150,000 MGA",
      description: "Go deeper into the rainforest and discover more of Ranomafana with your local guide.",
    },
    {
      name: "Afternoon Hike",
      duration: "3 hours",
      price: "120,000 MGA",
      description: "Explore the forest in the afternoon and experience its changing atmosphere.",
    },
    {
      name: "Night Walk",
      duration: "2 hours",
      price: "40,000 MGA / person",
      description: "Discover the nocturnal side of Ranomafana and look for species that come alive after dark.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#18251D] text-white">

      {/* NAVIGATION */}
      <nav className="flex items-center justify-between px-8 py-6 md:px-12">
        <a
          href="/"
          className="text-2xl font-semibold tracking-wide"
        >
          guideko
        </a>

        <div className="hidden items-center gap-8 text-sm md:flex">
          <a
            href="/find-guide"
            className="text-white/80 transition hover:text-white"
          >
            Find a guide
          </a>

          <a
            href="#how-it-works"
            className="text-white/80 transition hover:text-white"
          >
            How it works
          </a>

          <a
            href="#experiences"
            className="text-white/80 transition hover:text-white"
          >
            Experiences
          </a>

          <a
            href="#faq"
            className="text-white/80 transition hover:text-white"
          >
            FAQ
          </a>

          <a
            href="/find-guide"
            className="rounded-full bg-[#D8C39F] px-5 py-2.5 text-[#18251D] transition hover:bg-white"
          >
            Get started
          </a>
        </div>
      </nav>


      {/* HERO */}
      <section className="relative flex min-h-[85vh] items-center overflow-hidden px-8 md:px-12">

        <div className="absolute right-[-120px] top-20 h-[450px] w-[450px] rounded-full border border-white/10" />

        <div className="absolute right-[-50px] top-40 h-[300px] w-[300px] rounded-full border border-[#D8C39F]/10" />

        <div className="relative z-10 max-w-4xl">

          <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-[#D8C39F]">
            Ranomafana National Park
          </p>

          <h1 className="text-6xl font-semibold leading-[0.95] tracking-tight md:text-8xl">
            Find your
            <br />
            <span className="text-[#D8C39F]">
              local guide.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-white/70 md:text-xl">
            Discover Ranomafana through the people who know it best.
            Choose your experience, date, language and starting time.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">

            <a
              href="/find-guide"
              className="rounded-full bg-[#D8C39F] px-8 py-4 text-center font-medium text-[#18251D] transition hover:scale-105"
            >
              Find a guide →
            </a>

            <a
              href="#how-it-works"
              className="rounded-full border border-white/20 px-8 py-4 text-center font-medium text-white transition hover:bg-white/10"
            >
              How it works
            </a>

          </div>

          <div className="mt-12 flex flex-wrap gap-6 text-sm text-white/40">
            <span>✓ Local guides</span>
            <span>✓ English & French</span>
            <span>✓ Flexible starting times</span>
          </div>

        </div>
      </section>


      {/* RANOMAFANA */}
      <section className="border-t border-white/10 px-8 py-24 md:px-12">

        <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">

          <div>

            <p className="text-sm uppercase tracking-[0.3em] text-[#D8C39F]">
              The destination
            </p>

            <h2 className="mt-4 text-4xl font-semibold md:text-6xl">
              Discover Ranomafana.
            </h2>

          </div>

          <div>

            <p className="text-lg leading-8 text-white/60">
              Ranomafana National Park is one of Madagascar&apos;s most
              remarkable rainforest destinations. Its dense forest,
              wildlife and unique atmosphere make every walk different.
            </p>

            <p className="mt-6 text-lg leading-8 text-white/60">
              A local guide helps you understand what you are seeing,
              where to look and how to experience the forest responsibly.
            </p>

          </div>

        </div>
      </section>


      {/* WHY LOCAL GUIDE */}
      <section className="px-8 py-24 md:px-12">

        <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#D8C39F]/20 bg-[#D8C39F]/5 p-8 md:p-12">

          <div className="max-w-3xl">

            <p className="text-sm uppercase tracking-[0.3em] text-[#D8C39F]">
              Local knowledge
            </p>

            <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
              A local guide is essential.
            </h2>

            <p className="mt-6 text-lg leading-8 text-white/60">
              Exploring Ranomafana is not just about following a trail.
              Local guides know the forest, its wildlife and its hidden
              details. They make the experience safer, richer and more meaningful.
            </p>

          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-2xl">01</p>
              <h3 className="mt-4 text-xl font-semibold">
                Local knowledge
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/50">
                Learn about the rainforest, wildlife and local culture from someone who knows the area.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-2xl">02</p>
              <h3 className="mt-4 text-xl font-semibold">
                Better discovery
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/50">
                Your guide can help you spot animals and discover details you could easily miss alone.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="text-2xl">03</p>
              <h3 className="mt-4 text-xl font-semibold">
                Responsible tourism
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/50">
                Explore the park with someone who understands the local environment and rules.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-t border-white/10 px-8 py-24 md:px-12"
      >

        <div className="mx-auto max-w-6xl">

          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            How it works
          </p>

          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
            Discover Ranomafana differently.
          </h2>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <p className="text-sm text-[#D8C39F]">01</p>

              <h3 className="mt-4 text-xl font-semibold">
                Choose your experience
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/50">
                Pick your hike, date, language and preferred starting time.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <p className="text-sm text-[#D8C39F]">02</p>

              <h3 className="mt-4 text-xl font-semibold">
                Find a local guide
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/50">
                See which local guide is available for your chosen experience.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
              <p className="text-sm text-[#D8C39F]">03</p>

              <h3 className="mt-4 text-xl font-semibold">
                Enjoy Ranomafana
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/50">
                Meet your guide and discover the national park through local knowledge.
              </p>
            </div>

          </div>

        </div>
      </section>


      {/* EXPERIENCES */}
      <section
        id="experiences"
        className="border-t border-white/10 px-8 py-24 md:px-12"
      >

        <div className="mx-auto max-w-6xl">

          <p className="text-sm uppercase tracking-[0.3em] text-[#D8C39F]">
            Experiences
          </p>

          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
            Choose your adventure.
          </h2>

          <p className="mt-5 max-w-2xl text-lg text-white/50">
            From a relaxed rainforest walk to a night exploration,
            choose the experience that fits your trip.
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2">

            {experiences.map((experience) => (

              <div
                key={experience.name}
                className="group rounded-3xl border border-white/10 bg-white/5 p-7 transition hover:border-[#D8C39F]/40 hover:bg-white/10"
              >

                <div className="flex items-start justify-between gap-5">

                  <div>

                    <h3 className="text-2xl font-semibold">
                      {experience.name}
                    </h3>

                    <p className="mt-2 text-sm text-white/40">
                      {experience.duration}
                    </p>

                  </div>

                  <p className="whitespace-nowrap text-lg font-semibold text-[#D8C39F]">
                    {experience.price}
                  </p>

                </div>

                <p className="mt-6 max-w-lg text-sm leading-6 text-white/50">
                  {experience.description}
                </p>

              </div>

            ))}

          </div>

          <div className="mt-10">

            <a
              href="/find-guide"
              className="inline-block rounded-full bg-[#D8C39F] px-8 py-4 font-medium text-[#18251D] transition hover:scale-105"
            >
              Find your guide →
            </a>

          </div>

        </div>
      </section>


      {/* FAQ */}
      <section
        id="faq"
        className="border-t border-white/10 px-8 py-24 md:px-12"
      >

        <div className="mx-auto max-w-4xl">

          <p className="text-sm uppercase tracking-[0.3em] text-white/40">
            FAQ
          </p>

          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
            Questions, answered.
          </h2>

          <div className="mt-12 space-y-4">

            <details className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <summary className="cursor-pointer text-lg font-semibold">
                Is a local guide required in Ranomafana?
              </summary>

              <p className="mt-4 text-sm leading-6 text-white/50">
                Yes. Visitors exploring Ranomafana National Park must be accompanied by a local guide.
              </p>
            </details>

            <details className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <summary className="cursor-pointer text-lg font-semibold">
                What languages are available?
              </summary>

              <p className="mt-4 text-sm leading-6 text-white/50">
                Guideko currently offers English and French-speaking guides.
              </p>
            </details>

            <details className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <summary className="cursor-pointer text-lg font-semibold">
                Can I choose my starting time?
              </summary>

              <p className="mt-4 text-sm leading-6 text-white/50">
                Yes. Guideko lets you select an available starting time when you search for your guide.
              </p>
            </details>

            <details className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <summary className="cursor-pointer text-lg font-semibold">
                How do I book a guide?
              </summary>

              <p className="mt-4 text-sm leading-6 text-white/50">
                Choose your date, language, experience and starting time, then submit your contact details to request your booking.
              </p>
            </details>

          </div>

        </div>
      </section>


      {/* FINAL CTA */}
      <section className="border-t border-white/10 px-8 py-24 md:px-12">

        <div className="mx-auto max-w-5xl rounded-[2rem] bg-[#D8C39F] p-10 text-center text-[#18251D] md:p-16">

          <p className="text-sm uppercase tracking-[0.3em] opacity-60">
            Your Ranomafana experience starts here
          </p>

          <h2 className="mt-5 text-4xl font-semibold md:text-6xl">
            Ready to meet your guide?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-lg opacity-70">
            Choose your experience, date and language and find the right local guide for your visit.
          </p>

          <a
            href="/find-guide"
            className="mt-8 inline-block rounded-full bg-[#18251D] px-8 py-4 font-medium text-white transition hover:scale-105"
          >
            Find a guide →
          </a>

        </div>

      </section>


      {/* FOOTER */}
      <footer className="border-t border-white/10 px-8 py-10 md:px-12">

        <div className="flex flex-col justify-between gap-4 md:flex-row">

          <div>
            <p className="text-lg font-semibold">
              guideko
            </p>

            <p className="mt-2 text-sm text-white/40">
              Discover with a local.
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm text-white/40 md:items-end">

            <p>
              Ranomafana, Madagascar
            </p>

            <p>
              More destinations coming soon
            </p>

          </div>

        </div>

      </footer>

    </main>
  );
}
