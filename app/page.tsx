
import Image from "next/image";
import Link from "next/link";

const experiences = [
  {
    name: "Easy Hike",
    duration: "2 hours",
    description:
      "A gentle introduction to the rainforest. Discover its rich vegetation and look out for lemurs, chameleons and colourful frogs.",
  },
  {
    name: "Medium Hike",
    duration: "4 hours",
    description:
      "Explore deeper into the forest along winding trails, surrounded by lush vegetation and diverse wildlife.",
  },
  {
    name: "Afternoon Hike",
    duration: "3 hours",
    description:
      "Experience the rainforest in the afternoon, surrounded by its sounds, atmosphere and wildlife.",
  },
  {
    name: "Night Walk",
    duration: "2 hours",
    description:
      "Discover nocturnal wildlife after dark, including mouse lemurs, chameleons and frogs. This walk takes place outside the national park.",
  },
];

const faqs = [
  {
    question: "Do I need a guide to visit Ranomafana National Park?",
    answer:
      "Yes. Visits inside Ranomafana National Park must be accompanied by a guide. A local guide can help you explore the forest and discover its wildlife.",
  },
  {
    question: "Can I choose my preferred language?",
    answer:
      "Yes. You can select English or French when submitting your booking request.",
  },
  {
    question: "Can I choose my starting time?",
    answer:
      "Yes. Available starting times depend on the experience you choose. You can select your preferred date and starting time in the booking form.",
  },
  {
    question: "How does booking work?",
    answer:
      "Choose your experience, date, starting time and preferred language. Submit your contact details and your request will be reviewed before you are contacted.",
  },
  {
    question: "Are park entrance fees included?",
    answer:
      "No. The national park entrance fee is not included in the experience price. It must be paid separately.",
  },
  {
    question: "Does the Night Walk take place inside the park?",
    answer:
      "No. The Night Walk takes place along the road outside Ranomafana National Park.",
  },
  {
    question: "Will I definitely see lemurs?",
    answer:
      "Wildlife sightings depend on nature, weather and animal activity. Your guide will help you look for wildlife, but sightings cannot be guaranteed.",
  },
  {
    question: "Can I book for more than one person?",
    answer:
      "Yes. You can indicate the number of visitors when submitting your booking request.",
  },
];

const photos = {
  forest:
    "https://www.reisgraag.nl/images/cached/gs-e981553ff6-Ranomafana_1.jpg",
  lemur:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Golden_Bamboo_Lemur%2C_Ranomafana_National_Park_%283953013213%29.jpg/960px-Golden_Bamboo_Lemur%2C_Ranomafana_National_Park_%283953013213%29.jpg",
  chameleon:
    "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Calumma_crypticum_50704289.jpg/1280px-Calumma_crypticum_50704289.jpg",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-[#18251D] text-[#F5F0E7]">
      {/* HEADER */}
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" aria-label="Guideko home">
            <Image
              src="/logo-guideko.png"
              alt="Guideko"
              width={170}
              height={65}
              priority
              className="h-auto w-[145px] object-contain"
            />
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#about" className="hover:text-[#D8C39F]">About</a>
            <a href="#experiences" className="hover:text-[#D8C39F]">Experiences</a>
            <a href="#how-it-works" className="hover:text-[#D8C39F]">How it works</a>
            <a href="#faq" className="hover:text-[#D8C39F]">FAQ</a>
          </nav>

          <Link
            href="/find-guide"
            className="rounded-full bg-[#D8C39F] px-5 py-3 text-sm font-medium text-[#18251D] transition hover:bg-[#E9D9BC]"
          >
            Find a guide
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
        <div>
          <p className="mb-6 text-xs uppercase tracking-[0.28em] text-[#D8C39F]">
            Discover Ranomafana · Madagascar
          </p>

          <h1 className="font-serif text-5xl font-normal leading-[1.12] md:text-7xl">
            Find your
            <br />
            <span className="italic text-[#D8C39F]">local guide.</span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-white/65">
            Discover Ranomafana through the people who know it best.
            Explore the rainforest, encounter remarkable wildlife and
            experience Madagascar with a local guide.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/find-guide"
              className="rounded-full bg-[#D8C39F] px-8 py-4 text-sm font-medium text-[#18251D] hover:bg-[#E9D9BC]"
            >
              Explore experiences →
            </Link>

            <a
              href="#about"
              className="rounded-full border border-white/25 px-8 py-4 text-sm hover:border-[#D8C39F] hover:text-[#D8C39F]"
            >
              Discover Ranomafana
            </a>
          </div>

          <div className="mt-14 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-7">
            <div>
              <p className="text-sm text-[#D8C39F]">Local guides</p>
              <p className="mt-2 text-xs leading-5 text-white/45">Discover the forest</p>
            </div>
            <div>
              <p className="text-sm text-[#D8C39F]">English & French</p>
              <p className="mt-2 text-xs leading-5 text-white/45">Choose your language</p>
            </div>
            <div>
              <p className="text-sm text-[#D8C39F]">Your experience</p>
              <p className="mt-2 text-xs leading-5 text-white/45">Choose your adventure</p>
            </div>
          </div>
        </div>

        {/* PANORAMIC PHOTO */}
        <div className="relative">
          <div className="overflow-hidden rounded-t-[180px] rounded-b-2xl">
            <img
              src={photos.forest}
              alt="Panoramic view of the green landscape around Ranomafana"
              className="h-[520px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#F0EBDD] text-[#18251D]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#78836C]">
              A remarkable destination
            </p>
            <h2 className="mt-5 max-w-lg font-serif text-4xl leading-tight md:text-5xl">
              Discover the beauty of Ranomafana.
            </h2>
            <p className="mt-7 leading-8 text-[#596354]">
              Located in southeastern Madagascar, Ranomafana is known for
              its lush tropical rainforest and extraordinary biodiversity.
              Its forest is home to lemurs, chameleons, frogs and many
              remarkable plant species.
            </p>
            <p className="mt-5 leading-8 text-[#596354]">
              Every walk offers a different way to discover this unique
              natural environment. With a local guide, you can learn more
              about the forest and the wildlife that lives within it.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <img
              src={photos.lemur}
              alt="Golden bamboo lemur in Ranomafana"
              className="mt-10 h-64 w-full rounded-t-full object-cover"
            />
            <img
              src={photos.chameleon}
              alt="Cryptic chameleon in Ranomafana"
              className="h-64 w-full rounded-b-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* WHY LOCAL GUIDE */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D8C39F]">
            More than a walk
          </p>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            Discover the forest with a local guide.
          </h2>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Local knowledge",
              text: "Explore with guides who know the forest, its paths and its surroundings.",
            },
            {
              number: "02",
              title: "Discover wildlife",
              text: "Learn about the animals, plants and biodiversity that make Ranomafana special.",
            },
            {
              number: "03",
              title: "Your own experience",
              text: "Choose an experience, a date and a language that suit your visit.",
            },
          ].map((item) => (
            <div key={item.number} className="border-t border-[#D8C39F]/40 pt-6">
              <p className="text-sm text-[#D8C39F]">{item.number}</p>
              <h3 className="mt-5 text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-white/55">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="experiences" className="bg-[#213127]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#D8C39F]">
                Explore the rainforest
              </p>
              <h2 className="mt-5 font-serif text-4xl md:text-5xl">
                Find your experience.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-white/55">
              From gentle forest walks to longer explorations and night
              discoveries, choose the adventure that suits you.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {experiences.map((experience, index) => (
              <article
                key={experience.name}
                className="rounded-2xl border border-white/10 bg-[#18251D] p-7 transition hover:border-[#D8C39F]/40 md:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs tracking-[0.2em] text-[#D8C39F]">
                    EXPERIENCE 0{index + 1}
                  </span>
                  <span className="text-xs text-white/50">
                    {experience.duration}
                  </span>
                </div>

                <h3 className="mt-6 font-serif text-3xl">{experience.name}</h3>

                <p className="mt-4 text-sm leading-7 text-white/60">
                  {experience.description}
                </p>

                <Link
                  href="/find-guide"
                  className="mt-7 inline-block text-sm text-[#D8C39F] hover:text-white"
                >
                  Discover this experience →
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-24">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#D8C39F]">
            Simple and straightforward
          </p>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            How it works.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/55">
            Planning your forest experience is simple. Just follow three steps.
          </p>
        </div>

        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {[
            {
              number: "01",
              title: "Choose your experience",
              text: "Explore the available walks and choose the one that suits you.",
            },
            {
              number: "02",
              title: "Plan your visit",
              text: "Select your date, starting time, language and number of visitors.",
            },
            {
              number: "03",
              title: "Send your request",
              text: "Submit your details. Your request will be reviewed and followed up.",
            },
          ].map((step) => (
            <div key={step.number} className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#D8C39F]/50 font-serif text-xl text-[#D8C39F]">
                {step.number}
              </div>
              <h3 className="mt-6 text-lg">{step.title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-white/55">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/find-guide"
            className="inline-block rounded-full bg-[#D8C39F] px-8 py-4 text-sm font-medium text-[#18251D] hover:bg-[#E9D9BC]"
          >
            Start your booking →
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#F0EBDD] text-[#18251D]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[0.8fr_1.2fr] lg:px-10 lg:py-24">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-[#78836C]">
              Good to know
            </p>
            <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
              Frequently asked questions.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-[#596354]">
              A few useful answers to help you plan your visit to Ranomafana.
            </p>
          </div>

          <div className="divide-y divide-[#18251D]/15">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-medium">
                  {faq.question}
                  <span className="text-2xl font-light text-[#78836C] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pt-4 text-sm leading-7 text-[#596354]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24 text-center lg:py-28">
        <p className="text-xs uppercase tracking-[0.25em] text-[#D8C39F]">
          Your experience starts here
        </p>
        <h2 className="mx-auto mt-6 max-w-3xl font-serif text-4xl leading-tight md:text-6xl">
          The forest is waiting to be discovered.
        </h2>
        <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/55">
          Find your local guide and make your visit to Ranomafana a memorable
          experience.
        </p>
        <Link
          href="/find-guide"
          className="mt-9 inline-block rounded-full bg-[#D8C39F] px-9 py-4 text-sm font-medium text-[#18251D] hover:bg-[#E9D9BC]"
        >
          Find your guide →
        </Link>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-7 px-6 py-10 lg:px-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <Link href="/">
              <Image
                src="/logo-guideko.png"
                alt="Guideko"
                width={135}
                height={52}
                className="h-auto w-[120px] object-contain"
              />
            </Link>

            <div className="flex flex-wrap gap-6 text-xs text-white/50">
              <a href="#about" className="hover:text-[#D8C39F]">About</a>
              <a href="#experiences" className="hover:text-[#D8C39F]">Experiences</a>
              <a href="#faq" className="hover:text-[#D8C39F]">FAQ</a>
              <Link href="/find-guide" className="hover:text-[#D8C39F]">
                Find a guide
              </Link>
            </div>

            <p className="text-xs text-white/35">
              © {new Date().getFullYear()} Guideko. All rights reserved.
            </p>
          </div>

          <div className="border-t border-white/10 pt-5 text-[10px] leading-5 text-white/35">
            Photo credits:
            {" "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Golden_Bamboo_Lemur,_Ranomafana_National_Park_(3953013213).jpg"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#D8C39F]"
            >
              Golden bamboo lemur — Antony Stanley (CC BY-SA 2.0)
            </a>
            {" · "}
            <a
              href="https://commons.wikimedia.org/wiki/File:Calumma_crypticum_50704289.jpg"
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-[#D8C39F]"
            >
              Chameleon — Louis Imbeau (CC BY 4.0)
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
