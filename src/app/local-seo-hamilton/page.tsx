import Link from "next/link";

export const metadata = {
  title: "Local SEO Hamilton | Get More Customers from Google | Peak Digital",
  description:
    "Help your Hamilton business attract more customers with local SEO. Improve Google Maps visibility, organic search performance and qualified enquiries with Peak Digital.",
  alternates: {
    canonical: "https://peakdigital.ca/local-seo-hamilton",
  },
};

const services = [
  {
    number: "01",
    title: "Google Business Profile & Maps",
    description: "Improve how your business appears when nearby customers search for the services you offer.",
    items: [
      "Business categories, services and information",
      "Profile content and photo opportunities",
      "Review and reputation improvements",
      "Ongoing profile updates",
    ],
  },
  {
    number: "02",
    title: "Local Keyword & Competitor Research",
    description:
      "Understand what potential customers search for and identify opportunities to compete in your local market.",
    items: [
      "Local keyword research",
      "Search intent analysis",
      "Competitor website analysis",
      "Service and geographic search opportunities",
    ],
  },
  {
    number: "03",
    title: "On-Page & Local Website SEO",
    description:
      "Make your website easier for search engines to understand and more relevant to the searches that matter to your business.",
    items: [
      "Page titles and meta descriptions",
      "Headings and website content",
      "Internal linking and site structure",
      "Service and location targeting",
    ],
  },
  {
    number: "04",
    title: "Service & Location Landing Pages",
    description:
      "Create or improve dedicated pages that connect the services you offer with the searches potential customers make.",
    items: [
      "Service-specific landing pages",
      "Location-focused content",
      "Search-intent alignment",
      "Clear paths to contact or booking",
    ],
  },
  {
    number: "05",
    title: "Technical SEO",
    description:
      "Identify technical issues that could make it harder for search engines to access, understand or index your website.",
    items: [
      "Indexing and crawlability",
      "Mobile usability and page performance",
      "Broken links and redirects",
      "Structured data and technical structure",
    ],
  },
  {
    number: "06",
    title: "Content, Reputation & Measurement",
    description:
      "Strengthen the information and trust signals that help customers evaluate your business, while measuring progress.",
    items: [
      "Existing content improvements",
      "Educational content opportunities",
      "Customer review strategy",
      "Search and enquiry performance tracking",
    ],
  },
];

const journey = [
  {
    number: "01",
    title: "Get discovered",
    description:
      "Improve your visibility across relevant Google searches and Maps so potential customers can find your business.",
  },
  {
    number: "02",
    title: "Build trust",
    description:
      "Give visitors useful information, a professional experience and reasons to feel confident choosing your business.",
  },
  {
    number: "03",
    title: "Generate enquiries",
    description:
      "Make it easier for interested visitors to contact your business, request information or book an appointment.",
  },
];

const faqs = [
  {
    question: "What is local SEO?",
    answer:
      "Local SEO is the process of improving your online visibility when people search for businesses and services in a particular geographic area. It includes Google Business Profile optimization, local website SEO, relevant content and other improvements that help potential customers discover your business.",
  },
  {
    question: "How long does local SEO take to work?",
    answer:
      "SEO is a long-term process. Some improvements can be implemented relatively quickly, but changes in search visibility and organic traffic can take weeks or months. Results depend on competition, your website's current condition and the improvements required.",
  },
  {
    question: "Can you guarantee first-page Google rankings?",
    answer:
      "No. Search rankings depend on many factors outside our control. We focus on meaningful improvements, monitoring performance and working toward stronger visibility for relevant searches.",
  },
  {
    question: "Do you only work with medical aesthetics clinics?",
    answer:
      "No. Medical aesthetics and cosmetic clinics are an important focus, but we also work with other established local businesses that rely on enquiries, consultations and bookings.",
  },
  {
    question: "Do you offer one-time SEO projects or ongoing management?",
    answer:
      "Both. We can help with specific SEO projects or provide ongoing management focused on continuous improvements. The right approach depends on your business, goals and current online presence.",
  },
  {
    question: "How much does local SEO cost?",
    answer:
      "The cost depends on your website, competition, current online presence and the work required. We first identify opportunities and understand your goals before recommending an approach.",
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

export default function LocalSeoHamiltonPage() {
  return (
    <main className="overflow-hidden bg-white text-[#21152f]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#21152f] text-white">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 lg:px-10 lg:pb-28 lg:pt-20">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-purple-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-purple-200">
                <span className="h-2 w-2 animate-pulse rounded-full bg-purple-300" />
                Local SEO services in Hamilton, Ontario
              </div>

              <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Get found by more potential customers{" "}
                <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-purple-200 bg-clip-text text-transparent">
                  on Google.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-purple-100/75">
                We help Hamilton businesses improve their visibility across Google Search and Maps, attract relevant
                website visitors, and turn more searches into customer enquiries and bookings.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 px-7 py-4 font-bold text-white shadow-xl shadow-purple-950/40 transition hover:-translate-y-1 hover:shadow-purple-500/30"
                >
                  Apply for a free 7-day trial <ArrowIcon />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Discuss your business <ArrowIcon diagonal />
                </Link>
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

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-purple-500/30 to-fuchsia-500/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#49315e] via-[#30203f] to-[#21152f] p-7 shadow-2xl shadow-black/30 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">The local search journey</p>
                <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.07] p-5">
                  <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm text-gray-500">
                    <span className="text-lg">⌕</span>
                    <span>services your customers are searching for</span>
                  </div>
                  <div className="mt-5 space-y-3">
                    {[
                      "Your business gets discovered",
                      "Customers explore your services",
                      "A potential customer contacts you",
                    ].map((item, index) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#21152f]/60 p-4"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-purple-400/20 text-sm font-bold text-purple-200">
                          0{index + 1}
                        </span>
                        <span className="text-sm font-semibold text-white/90">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-purple-200/70">The objective</p>
                    <p className="mt-1 text-lg font-bold text-white">More qualified enquiries</p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-fuchsia-500">
                    <ArrowIcon diagonal />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="relative bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Your local visibility matters
            </p>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Your next customer could be searching for you right now.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Potential customers use Google to discover local businesses, compare providers and decide who to contact.
              But simply having a website or Google Business Profile doesn&apos;t mean your business will appear when it
              matters.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Poor local visibility", "Competitors may appear more prominently when nearby customers search."],
              ["Missing service pages", "Your website may not target the specific services people are looking for."],
              ["An incomplete profile", "Your Google Business Profile may be missing useful information or content."],
              ["Unclear next steps", "Visitors may reach your website but struggle to understand how to contact you."],
            ].map(([title, description], index) => (
              <div
                key={title}
                className={`rounded-3xl p-7 shadow-lg shadow-purple-900/5 ${
                  index === 1
                    ? "bg-[#2b1c3a] text-white"
                    : index === 3
                      ? "bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white"
                      : "bg-white"
                }`}
              >
                <div
                  className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${index === 1 ? "bg-purple-400/20 text-purple-200" : index === 3 ? "bg-white/15 text-white" : "bg-purple-100 text-purple-700"}`}
                >
                  <span className="text-lg font-bold">0{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p
                  className={`mt-2 text-sm leading-6 ${index === 1 ? "text-purple-100/65" : index === 3 ? "text-white/75" : "text-gray-500"}`}
                >
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="scroll-mt-24 bg-white px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">Local SEO services</p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                A complete approach to improving your visibility.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-gray-500">
              Local search involves more than one profile or page. We look at the areas that influence how customers
              discover and evaluate your business.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                key={service.number}
                className="rounded-3xl border border-gray-100 bg-[#faf8fc] p-7 shadow-lg shadow-purple-900/5 transition hover:-translate-y-1 hover:shadow-xl sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-500 text-sm font-bold text-white shadow-lg shadow-purple-900/15">
                    {service.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-extrabold">{service.title}</h3>
                    <p className="mt-3 leading-7 text-gray-500">{service.description}</p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-3 border-t border-purple-100 pt-6 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-6 text-gray-600">
                      <span className="mt-0.5 text-purple-600">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {service.number === "01" && (
                  <Link
                    href="/google-business-profile-optimization-hamilton"
                    className="mt-6 inline-flex items-center gap-2 font-bold text-purple-700 transition hover:gap-3"
                  >
                    Explore Google Business Profile Optimization <ArrowIcon />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* CUSTOMER JOURNEY */}
      <section className="bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">Beyond search rankings</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              More visibility is only part of the equation.
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              More website visitors are valuable when they are relevant and can take the next step. We consider the
              complete journey from a customer&apos;s first search to their enquiry.
            </p>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {journey.map((item) => (
              <article
                key={item.number}
                className="rounded-3xl border border-gray-100 bg-white p-8 shadow-lg shadow-purple-900/5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 font-bold text-purple-700">
                  {item.number}
                </span>
                <h3 className="mt-6 text-2xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-gray-500">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="relative overflow-hidden bg-[#24162f] px-6 py-20 text-white lg:px-10 lg:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-purple-600/20 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-300">Our approach</p>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Focus on what can make a difference.
            </h2>
            <p className="mt-6 leading-8 text-purple-100/70">
              Not every SEO task deserves equal attention. We look at your business, your customers and the evidence
              available before deciding what to prioritize.
            </p>
            <p className="mt-4 leading-8 text-purple-100/70">
              The goal isn&apos;t to produce a long list of technical tasks. It&apos;s to make practical improvements
              that support stronger visibility and customer acquisition.
            </p>
          </div>
          <div className="space-y-4">
            {[
              [
                "01",
                "Identify opportunities",
                "Review your online presence, understand your goals and find areas where improvements could make a difference.",
              ],
              [
                "02",
                "Prioritize what matters",
                "Choose improvements based on relevance to your customers, business objectives and the effort involved.",
              ],
              [
                "03",
                "Implement improvements",
                "Make focused changes across your Google Business Profile, website and other relevant areas.",
              ],
              [
                "04",
                "Monitor and improve",
                "Review performance, evaluate what is working and identify further opportunities.",
              ],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="flex gap-5 rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm transition hover:border-purple-300/40 hover:bg-white/[0.09]"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-fuchsia-500 font-bold shadow-lg shadow-purple-950/40">
                  {number}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-7 text-purple-100/65">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FLEXIBLE ENGAGEMENT */}
      <section className="bg-white px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">Flexible SEO support</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Start with what your business needs.
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              Some businesses need help with a specific issue. Others want consistent improvements over time. We can
              discuss the approach that makes sense for your goals and current online presence.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-gray-100 bg-[#faf8fc] p-8 shadow-lg shadow-purple-900/5">
              <span className="inline-flex rounded-full bg-purple-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-purple-700">
                Project-based
              </span>
              <h3 className="mt-5 text-2xl font-extrabold">One-time SEO projects</h3>
              <p className="mt-3 leading-7 text-gray-500">
                For businesses looking to address a specific issue or improve a particular area of their online
                presence.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Local SEO audits",
                  "Google Business Profile optimization",
                  "Keyword and competitor research",
                  "Website and technical SEO improvements",
                  "New service and location landing pages",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-6 text-gray-600">
                    <span className="mt-0.5 text-purple-600">
                      <CheckIcon />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-purple-200 bg-[#2b1c3a] p-8 text-white shadow-xl shadow-purple-900/10">
              <span className="inline-flex rounded-full border border-purple-200/20 bg-purple-400/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-purple-200">
                Ongoing support
              </span>
              <h3 className="mt-5 text-2xl font-extrabold">Ongoing SEO management</h3>
              <p className="mt-3 leading-7 text-purple-100/70">
                For businesses looking for continuous improvements and long-term growth through organic search.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Ongoing keyword and competitor research",
                  "Google Business Profile improvements",
                  "Website and content optimization",
                  "Technical SEO monitoring",
                  "Performance tracking and reporting",
                  "Identifying and implementing new opportunities",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-6 text-purple-50/90">
                    <span className="mt-0.5 text-purple-300">
                      <CheckIcon />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-6 text-gray-500">
            We’ll first understand your business before recommending an approach. There are no unnecessary packages or
            one-size-fits-all solutions.
          </p>
        </div>
      </section>

      {/* WHO WE HELP */}
      <section className="bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">Who we help</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Local SEO for Hamilton businesses.
            </h2>
            <p className="mt-6 leading-8 text-gray-600">
              We work with established local businesses looking to attract more customers through Google. We&apos;re
              particularly interested in businesses that rely on enquiries, consultations and appointments.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Medical aesthetics and cosmetic clinics",
                "Dental and specialist healthcare practices",
                "Appointment-based businesses",
                "Established local service businesses",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm font-semibold text-gray-700">
                  <span className="mt-0.5 text-purple-600">
                    <CheckIcon />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-[#24162f] p-8 text-white shadow-xl shadow-purple-900/10 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">An example</p>
            <h3 className="mt-4 text-2xl font-extrabold">Helping a cosmetic clinic attract treatment enquiries.</h3>
            <p className="mt-4 leading-7 text-purple-100/70">
              A medical aesthetics clinic may want to attract more enquiries for Botox, dermal fillers, microneedling or
              laser treatments.
            </p>
            <p className="mt-4 leading-7 text-purple-100/70">
              We can identify relevant search opportunities, improve treatment-specific pages, strengthen Google
              visibility and make it easier for potential patients to book consultations.
            </p>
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
                  Apply for a free seven-day improvement trial. We&apos;ll review your online presence, agree on one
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

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-white px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">Frequently asked questions</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Good questions deserve clear answers.
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              Want to understand whether local SEO is right for your business? Get in touch and we can discuss it.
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
            More visibility. More enquiries. More customers.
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
