import Link from "next/link";
import Image from "next/image";

export const metadata = {
  title: "Peak Digital | Customer Acquisition & Local SEO Hamilton",
  description:
    "Peak Digital helps Hamilton businesses attract more customers through local SEO, website optimization, and better enquiry and booking experiences. Explore our free 7-day improvement trial.",
};

const services = [
  {
    number: "01",
    title: "Local SEO & Visibility",
    description: "Help potential customers discover your business when they search for the services you offer.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    tags: ["Google visibility", "Local search", "Google Business Profile"],
    href: "/local-seo-hamilton",
  },
  {
    number: "02",
    title: "Websites & Landing Pages",
    description: "Create a better first impression with pages designed to communicate your value and encourage action.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1000&q=85",
    tags: ["Landing pages", "Mobile experience", "Website design"],
    href: "/website-optimization-hamilton",
  },
  {
    number: "03",
    title: "Enquiries & Bookings",
    description:
      "Identify friction in your customer journey and make it easier for visitors to become paying customers.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=85",
    tags: ["Booking experience", "Conversion", "Enquiry forms"],
    href: "/booking-optimization-hamilton",
  },
  {
    number: "04",
    title: "Performance Tracking",
    description: "Understand what is working, where customers drop off, and which improvements deserve attention.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=85",
    tags: ["Analytics", "Conversion tracking", "Reporting"],
  },
];

const steps = [
  {
    number: "01",
    title: "Identify the opportunity",
    description: "We examine your online presence and customer journey to find an improvement worth making.",
  },
  {
    number: "02",
    title: "Make a focused improvement",
    description: "We work on one agreed opportunity within the seven-day trial, with a clear scope.",
  },
  {
    number: "03",
    title: "Review the results",
    description: "We show you what changed, what we learned, and where further opportunities may exist.",
  },
];

const faqs = [
  {
    question: "What is the free 7-day trial?",
    answer:
      "It is a short, no-obligation opportunity for us to identify and implement one agreed improvement to your online customer acquisition process. The exact work depends on your business and what we find during the initial review.",
  },
  {
    question: "Do you guarantee first-page or top-three Google rankings?",
    answer:
      "No. Search rankings depend on many factors, including competition, relevance, distance and prominence. We focus on meaningful improvements and transparent reporting rather than promising rankings we cannot control.",
  },
  {
    question: "Will I have to pay anything during the trial?",
    answer:
      "There is no charge for an approved seven-day trial. If you decide to continue afterwards, we will explain the recommended work, pricing and expectations before you commit.",
  },
  {
    question: "What types of businesses do you work with?",
    answer:
      "We focus on local service businesses in Hamilton and surrounding communities, particularly businesses that rely on enquiries, consultations and appointments.",
  },
  {
    question: "What happens after the seven days?",
    answer:
      "We review the work together, explain what was completed and discuss whether ongoing improvements make sense. There is no obligation to continue.",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
      {diagonal ? (
        <path
          d="M7 17 17 7M7 7h10v10"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M4 12h16m-7-7 7 7-7 7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0">
      <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="overflow-hidden bg-white text-[#21152f]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#21152f] text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-10 lg:pb-28 lg:pt-20">
          {/* Hero content */}
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-purple-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-purple-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-purple-300" />
                Helping Hamilton businesses grow
              </div>

              <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Turn more online visitors into{" "}
                <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-purple-200 bg-clip-text text-transparent">
                  customers.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-purple-100/75">
                Your online presence should do more than look good. We help local businesses get discovered, build
                trust, and turn more visitors into enquiries and bookings.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 px-7 py-4 font-bold text-white shadow-xl shadow-purple-950/40 transition hover:-translate-y-1 hover:shadow-purple-500/30"
                >
                  Apply for a free 7-day trial
                  <ArrowIcon />
                </Link>
                <a
                  href="#approach"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  See how it works
                  <ArrowIcon />
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-purple-100/70">
                <span className="flex items-center gap-2">
                  <CheckIcon /> No-cost trial
                </span>
                <span className="flex items-center gap-2">
                  <CheckIcon /> No obligation
                </span>
                <span className="flex items-center gap-2">
                  <CheckIcon /> One focused improvement
                </span>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-purple-500/30 to-fuchsia-500/20 blur-2xl" />

              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-2 shadow-2xl shadow-black/30 backdrop-blur-sm">
                <Image
                  src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90"
                  alt="Bright, modern business workspace"
                  width={1400}
                  height={1000}
                  loading="eager"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-[430px] w-full rounded-[1.5rem] object-cover sm:h-[500px]"
                />

                <div className="absolute inset-x-2 bottom-2 rounded-b-[1.5rem] bg-gradient-to-t from-[#21152f] via-[#21152f]/90 to-transparent px-7 pb-8 pt-32">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
                    Better online experiences
                  </p>
                </div>
              </div>

              {/* Floating visual card */}
              <div className="absolute -left-5 top-12 hidden rounded-2xl border border-white/15 bg-[#30203f]/90 p-4 shadow-2xl backdrop-blur-xl sm:block">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-500/20 text-purple-200">
                    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                      <path
                        d="M4 17V7m0 10h16M7 14l4-4 3 2 5-6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-purple-200/70">The goal</p>
                    <p className="text-sm font-bold text-white">More qualified enquiries</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-4 hidden rounded-2xl border border-white/15 bg-[#30203f]/95 p-4 shadow-2xl backdrop-blur-xl sm:block">
                <p className="text-xs text-purple-200/70">Our approach</p>
                <p className="mt-1 text-lg font-bold text-white">Find. Improve. Measure.</p>
                <div className="mt-3 flex gap-1.5">
                  <span className="h-1.5 w-10 rounded-full bg-purple-400" />
                  <span className="h-1.5 w-10 rounded-full bg-fuchsia-400" />
                  <span className="h-1.5 w-10 rounded-full bg-purple-200" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO / VALUE PROPOSITION */}
      <section className="relative bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">Your online presence matters</p>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              A website visit is only the beginning.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Potential customers need to find your business, understand what you offer, trust your service, and feel
              confident taking the next step. A problem at any point can cost you an opportunity.
            </p>
            <Link
              href="/apply"
              className="mt-8 inline-flex items-center gap-3 font-bold text-purple-700 transition hover:gap-5"
            >
              Find opportunities in your business <ArrowIcon />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-7 shadow-lg shadow-purple-900/5">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8" />
                  <path d="m16 16 4 4M8 11h6M11 8v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-lg font-bold">Poor visibility</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                The right customers may not be finding you when they search.
              </p>
            </div>

            <div className="mt-0 rounded-3xl bg-[#2b1c3a] p-7 text-white shadow-lg shadow-purple-900/10 sm:mt-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-400/20 text-purple-200">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <path
                    d="M4 5h16v14H4zM8 9h8M8 13h5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold">Weak first impressions</h3>
              <p className="mt-2 text-sm leading-6 text-purple-100/65">
                Your website may not communicate your value or build confidence.
              </p>
            </div>

            <div className="rounded-3xl bg-white p-7 shadow-lg shadow-purple-900/5">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100 text-purple-700">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.8" />
                  <path
                    d="M8 3v4m8-4v4M4 10h16m-11 4h6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold">Booking friction</h3>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Unnecessary steps can discourage customers from completing an enquiry.
              </p>
            </div>

            <div className="mt-0 rounded-3xl bg-gradient-to-br from-purple-600 to-fuchsia-600 p-7 text-white shadow-lg shadow-purple-900/10 sm:mt-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <path
                    d="M4 19V5m0 14h16M7 15l4-4 3 2 5-7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-bold">Limited insight</h3>
              <p className="mt-2 text-sm leading-6 text-white/75">
                Without measurement, it is difficult to know what needs improving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER JOURNEY */}
      <section className="bg-white px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">The customer journey</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Every step should move customers closer to choosing you.
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              We look beyond individual marketing activities and examine the complete path from a customer&apos;s first
              search to their enquiry.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            <div className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg shadow-purple-900/5 transition hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85"
                  alt="Modern city buildings representing local business visibility"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-purple-600 px-4 py-2 text-xs font-bold text-white">
                  STEP 01
                </span>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-bold">Get discovered</h3>
                <p className="mt-3 leading-7 text-gray-500">
                  Improve your visibility so the right people can find your business when they need your services.
                </p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg shadow-purple-900/5 transition hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85"
                  alt="Website being developed on a laptop"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-purple-600 px-4 py-2 text-xs font-bold text-white">
                  STEP 02
                </span>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-bold">Build trust</h3>
                <p className="mt-3 leading-7 text-gray-500">
                  Give visitors the information, confidence and experience they need to consider your business.
                </p>
              </div>
            </div>

            <div className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg shadow-purple-900/5 transition hover:-translate-y-2 hover:shadow-xl">
              <div className="relative h-56 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1000&q=85"
                  alt="Customer completing a transaction"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <span className="absolute left-5 top-5 rounded-full bg-purple-600 px-4 py-2 text-xs font-bold text-white">
                  STEP 03
                </span>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-bold">Generate enquiries</h3>
                <p className="mt-3 leading-7 text-gray-500">
                  Make it straightforward for interested customers to contact you, request information or book an
                  appointment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section
        id="approach"
        className="scroll-mt-24 relative overflow-hidden bg-[#24162f] px-6 py-20 text-white lg:px-10 lg:py-28"
      >
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-purple-600/20 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-300">Our approach</p>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              We don&apos;t just add more marketing. We find what needs improving.
            </h2>
            <p className="mt-6 leading-8 text-purple-100/70">
              More website traffic is not always the answer. If visitors are already arriving but not booking,
              increasing traffic may simply send more people into the same problem.
            </p>
            <p className="mt-4 leading-8 text-purple-100/70">
              We examine the customer acquisition process and prioritize improvements based on the opportunity, the
              evidence and the effort involved.
            </p>
          </div>

          <div className="space-y-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition hover:border-purple-300/40 hover:bg-white/[0.09]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-500 font-bold shadow-lg shadow-purple-950/40">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 leading-7 text-purple-100/65">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-24 bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">What we improve</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                The right improvements make a difference.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-gray-500">
              Every business is different. We focus on the areas that offer the clearest opportunity to improve your
              customer acquisition.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => {
              const card = (
                <article className="group overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-lg shadow-purple-900/5 transition hover:-translate-y-1 hover:shadow-xl">
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-5 top-5 rounded-full bg-[#24162f]/85 px-4 py-2 text-xs font-bold text-white backdrop-blur">
                      {service.number}
                    </span>
                  </div>

                  <div className="p-7 sm:p-8">
                    <h3 className="text-2xl font-extrabold">{service.title}</h3>

                    <p className="mt-3 max-w-xl leading-7 text-gray-500">{service.description}</p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {service.href && (
                      <span className="mt-7 inline-flex items-center gap-2 font-bold text-purple-700 transition group-hover:gap-3">
                        Explore service <ArrowIcon />
                      </span>
                    )}
                  </div>
                </article>
              );

              return service.href ? (
                <Link
                  key={service.number}
                  href={service.href}
                  className="block rounded-3xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300"
                  aria-label={`Explore ${service.title} services in Hamilton`}
                >
                  {card}
                </Link>
              ) : (
                <div key={service.number} className="contents">
                  {card}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FREE TRIAL */}
      <section className="relative overflow-hidden bg-white px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#38204f] via-[#542c77] to-[#8c45c7] px-7 py-14 text-white shadow-2xl shadow-purple-900/20 sm:px-12 lg:px-16 lg:py-20">
            <div className="pointer-events-none absolute -right-20 -top-32 h-96 w-96 rounded-full border-[50px] border-white/5" />
            <div className="pointer-events-none absolute -bottom-48 right-1/3 h-96 w-96 rounded-full bg-fuchsia-400/20 blur-[100px]" />

            <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_0.8fr]">
              <div>
                <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em]">
                  A no-cost opportunity
                </span>
                <h2 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl">
                  Let&apos;s find an opportunity in your business.
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
                  Apply for a free seven-day improvement trial. We will review your online presence, agree on one
                  focused improvement and show you what we accomplished.
                </p>
                <Link
                  href="/apply"
                  className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-purple-800 shadow-xl transition hover:-translate-y-1 hover:bg-purple-50"
                >
                  Apply for the free trial <ArrowIcon />
                </Link>
                <p className="mt-5 text-sm text-white/65">
                  No obligation to continue. Trial availability is limited and applications are reviewed for
                  suitability.
                </p>
              </div>

              <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-100">What to expect</p>
                <div className="mt-7 space-y-6">
                  {[
                    "A review of your online presence",
                    "One agreed, focused improvement",
                    "A clear explanation of the work completed",
                    "A review of further opportunities",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-0.5 text-purple-200">
                        <CheckIcon />
                      </div>
                      <p className="font-medium leading-6 text-white/90">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 border-t border-white/20 pt-6">
                  <p className="text-sm leading-6 text-white/65">
                    The trial scope will be agreed before any work begins. Access and implementation requirements depend
                    on the improvement selected.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / VALUES */}
      <section id="about" className="scroll-mt-24 bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-purple-300/40 to-fuchsia-300/30 blur-xl" />

            <div className="relative h-[420px] w-full overflow-hidden rounded-[2rem] shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=90"
                alt="Team collaborating around a table"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-[#24162f] px-6 py-5 text-white shadow-xl sm:-right-5">
              <p className="text-xs font-semibold uppercase tracking-widest text-purple-300">Based in</p>
              <p className="mt-1 text-xl font-bold">Hamilton, Ontario</p>
            </div>
          </div>

          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">Why Peak Digital</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Practical improvements. Honest communication.
            </h2>
            <p className="mt-6 leading-8 text-gray-600">
              We believe good marketing starts with understanding the business, its customers and the problems standing
              between interest and a confirmed customer.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <CheckIcon />
                </div>
                <div>
                  <h3 className="font-bold">Performance before appearance</h3>
                  <p className="mt-1 leading-6 text-gray-500">
                    A good-looking website matters, but it should also serve a clear business purpose.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <CheckIcon />
                </div>
                <div>
                  <h3 className="font-bold">Evidence over promises</h3>
                  <p className="mt-1 leading-6 text-gray-500">
                    We explain what we can measure, what we cannot guarantee, and where the opportunities are.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <CheckIcon />
                </div>
                <div>
                  <h3 className="font-bold">Continuous improvement</h3>
                  <p className="mt-1 leading-6 text-gray-500">
                    We focus on learning what works and improving the customer journey over time.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">Frequently asked questions</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Good questions deserve clear answers.
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              Want to understand whether the trial is suitable for your business? Get in touch and we can discuss it.
            </p>
            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-3 font-bold text-purple-700 transition hover:gap-5"
            >
              Contact Peak Digital <ArrowIcon />
            </Link>
          </div>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-gray-200 bg-[#faf8fc] p-6 open:border-purple-200 open:bg-purple-50/50"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-bold text-[#21152f] marker:hidden">
                  {faq.question}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-purple-700 shadow-sm transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl leading-7 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden bg-[#24162f] px-6 py-20 text-center text-white lg:px-10 lg:py-24">
        <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-purple-600/25 blur-[100px]" />
        <div className="relative mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-300">
            Your next improvement starts here
          </p>
          <h2 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl">
            Ready to make more of your online presence?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-purple-100/70">
            Let&apos;s take a closer look at your business and identify where a focused improvement could make a
            difference.
          </p>
          <Link
            href="/apply"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 px-8 py-4 font-bold text-white shadow-xl shadow-purple-950/40 transition hover:-translate-y-1"
          >
            Apply for your free 7-day trial <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
