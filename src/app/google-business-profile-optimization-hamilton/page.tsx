
import Link from "next/link";

export const metadata = {
  title: "Google Business Profile Optimization Hamilton | Peak Digital",
  description:
    "Improve your Google Business Profile and attract more local customers in Hamilton. Peak Digital helps businesses strengthen Google Maps visibility, reviews and customer enquiries.",
    alternates: {
  canonical: "https://peakdigital.ca/google-business-profile-optimization-hamilton",
},
};

const services = [
  {
    number: "01",
    title: "Profile Setup & Optimization",
    description:
      "Make sure your profile accurately represents your business and gives potential customers the information they need.",
    items: [
      "Business categories and attributes",
      "Business name, address and contact information",
      "Business description",
      "Profile completeness and accuracy",
    ],
  },
  {
    number: "02",
    title: "Services & Search Relevance",
    description:
      "Organize your services so customers can better understand what you offer and Google can interpret your business information.",
    items: [
      "Service and treatment listings",
      "Relevant service descriptions",
      "Primary and secondary categories",
      "Service information improvements",
    ],
  },
  {
    number: "03",
    title: "Photos & Business Updates",
    description:
      "Present your business professionally with useful, current photos and relevant updates.",
    items: [
      "Business and team photography",
      "Service and treatment imagery",
      "Google Posts and announcements",
      "Photo and content recommendations",
    ],
  },
  {
    number: "04",
    title: "Reviews & Reputation",
    description:
      "Build a consistent approach to customer feedback and help potential customers understand the experience your business provides.",
    items: [
      "Review generation strategy",
      "Review response guidance",
      "Customer feedback monitoring",
      "Reputation improvement opportunities",
    ],
  },
  {
    number: "05",
    title: "Local Search Optimization",
    description:
      "Improve the connection between your Google Business Profile, website and the local searches relevant to your business.",
    items: [
      "Local keyword research",
      "Website and profile consistency",
      "Relevant service and location pages",
      "Competitor profile analysis",
    ],
  },
  {
    number: "06",
    title: "Performance & Monitoring",
    description:
      "Understand how customers interact with your profile and identify opportunities for further improvements.",
    items: [
      "Profile performance monitoring",
      "Website clicks and customer actions",
      "Search visibility observations",
      "Ongoing optimization recommendations",
    ],
  },
];

const process = [
  {
    number: "01",
    title: "Review your profile",
    description:
      "Assess your current profile, business information, services, photos, reviews and local competitors.",
  },
  {
    number: "02",
    title: "Identify opportunities",
    description:
      "Determine which improvements are most relevant to your business and the customers you want to reach.",
  },
  {
    number: "03",
    title: "Implement improvements",
    description:
      "Make agreed changes to your profile and provide recommendations for areas requiring your input.",
  },
  {
    number: "04",
    title: "Monitor performance",
    description:
      "Review available performance data and identify further opportunities to improve your local presence.",
  },
];

const faqs = [
  {
    question: "What is Google Business Profile optimization?",
    answer:
      "Google Business Profile optimization involves improving the accuracy, completeness and usefulness of your business listing on Google. This can include categories, services, business information, photos, reviews and other profile features.",
  },
  {
    question: "Can Google Business Profile optimization improve Google Maps rankings?",
    answer:
      "A well-maintained profile can support local search visibility, but rankings depend on several factors, including relevance, distance and prominence. We focus on improvements that make your profile more useful and competitive without guaranteeing specific positions.",
  },
  {
    question: "Do I need a website to benefit from Google Business Profile optimization?",
    answer:
      "A website is not strictly required for a Google Business Profile, but a relevant, well-structured website can support your overall local search presence and give potential customers more information about your services.",
  },
  {
    question: "Can you help with reviews?",
    answer:
      "Yes. We can help establish a consistent process for requesting genuine customer reviews, monitoring feedback and responding professionally. We do not purchase reviews or encourage customers to leave misleading feedback.",
  },
  {
    question: "Do you work with medical aesthetics clinics?",
    answer:
      "Yes. Medical aesthetics and cosmetic clinics are a primary area of focus. We can help improve how treatment services, business information, photos and customer feedback are presented to potential patients.",
  },
  {
    question: "Do you offer one-time projects or ongoing management?",
    answer:
      "Both. We can complete a focused profile optimization project or provide ongoing support with profile updates, reviews, content and performance monitoring.",
  },
  {
    question: "How much does Google Business Profile optimization cost?",
    answer:
      "The cost depends on the current condition of your profile and the work required. We review your business and recommend an appropriate scope before discussing pricing.",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
    >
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
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-5 w-5 shrink-0"
    >
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function GoogleBusinessProfilePage() {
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
                Google Business Profile services in Hamilton
              </div>

              <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
                Get more from your{" "}
                <span className="bg-gradient-to-r from-purple-300 via-fuchsia-300 to-purple-200 bg-clip-text text-transparent">
                  Google Business Profile.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-purple-100/75">
                Help potential customers discover your business, understand
                your services and feel confident taking the next step.
                We optimize Google Business Profiles to support stronger
                local visibility and customer enquiries.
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
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
                  Your business on Google
                </p>

                <div className="mt-8 rounded-2xl bg-white p-5 text-[#21152f] shadow-xl">
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-purple-100 text-xl font-bold text-purple-700">
                      P
                    </div>
                    <div>
                      <p className="font-bold">Your Business</p>
                      <p className="text-xs text-gray-500">
                        Local business profile
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {["Overview", "Services", "Reviews", "Photos"].map(
                      (item) => (
                        <span
                          key={item}
                          className="rounded-full border border-purple-100 px-3 py-2 text-xs font-semibold text-purple-700"
                        >
                          {item}
                        </span>
                      )
                    )}
                  </div>

                  <div className="mt-5 rounded-xl bg-[#faf8fc] p-4">
                    <p className="text-sm font-bold">
                      Give customers the information they need.
                    </p>
                    <div className="mt-4 space-y-3">
                      {[
                        "Accurate business information",
                        "Clear services and descriptions",
                        "Useful photos and customer reviews",
                      ].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs text-gray-600"
                        >
                          <span className="text-purple-600">
                            <CheckIcon />
                          </span>
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs text-purple-200/70">
                    The objective
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    More qualified local enquiries
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Your first impression on Google
            </p>
            <h2 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Customers often compare businesses before they ever visit a website.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
              Your Google Business Profile can help people understand what
              you offer, where you operate, what other customers think and
              how to contact you. An incomplete or outdated profile can
              leave important questions unanswered.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              [
                "Incomplete information",
                "Customers may struggle to find accurate details about your business.",
              ],
              [
                "Unclear services",
                "Potential customers may not realize you offer the specific service they need.",
              ],
              [
                "Limited visual content",
                "An outdated photo selection may not represent the experience you provide.",
              ],
              [
                "Unmanaged reviews",
                "Unanswered feedback can leave customers with unanswered questions.",
              ],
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
                  className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${
                    index === 1
                      ? "bg-purple-400/20 text-purple-200"
                      : index === 3
                        ? "bg-white/15 text-white"
                        : "bg-purple-100 text-purple-700"
                  }`}
                >
                  <span className="text-lg font-bold">0{index + 1}</span>
                </div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p
                  className={`mt-2 text-sm leading-6 ${
                    index === 1
                      ? "text-purple-100/65"
                      : index === 3
                        ? "text-white/75"
                        : "text-gray-500"
                  }`}
                >
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="scroll-mt-24 bg-white px-6 py-20 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
                Profile optimization services
              </p>
              <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
                Make your business profile work harder.
              </h2>
            </div>
            <p className="max-w-md leading-7 text-gray-500">
              We look at the information, content and customer interactions
              that help make your profile useful to both potential customers
              and your overall local search presence.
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
                    <h3 className="text-xl font-extrabold">
                      {service.title}
                    </h3>
                    <p className="mt-3 leading-7 text-gray-500">
                      {service.description}
                    </p>
                  </div>
                </div>
                <ul className="mt-6 grid gap-3 border-t border-purple-100 pt-6 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-6 text-gray-600"
                    >
                      <span className="mt-0.5 text-purple-600">
                        <CheckIcon />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Our approach
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Practical improvements, focused on your business.
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              Every business has different needs. We start by understanding
              your current profile and identifying improvements that make
              sense for your goals.
            </p>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <article
                key={item.number}
                className="rounded-3xl border border-gray-100 bg-white p-8 shadow-lg shadow-purple-900/5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 font-bold text-purple-700">
                  {item.number}
                </span>
                <h3 className="mt-6 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-gray-500">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL SEO CONNECTION */}
      <section className="bg-white px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Part of a bigger strategy
            </p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Your Google Business Profile is one part of your local SEO.
            </h2>
            <p className="mt-6 leading-8 text-gray-600">
              Your profile works alongside your website, service pages,
              local content and reputation. Improving these areas together
              can create a stronger overall online presence.
            </p>
            <Link
              href="/local-seo-hamilton"
              className="mt-7 inline-flex items-center gap-3 font-bold text-purple-700 transition hover:gap-5"
            >
              Explore our Local SEO services <ArrowIcon />
            </Link>
          </div>

          <div className="rounded-3xl bg-[#24162f] p-8 text-white shadow-xl shadow-purple-900/10 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-purple-300">
              An example
            </p>
            <h3 className="mt-4 text-2xl font-extrabold">
              Helping a cosmetic clinic attract treatment enquiries.
            </h3>
            <p className="mt-4 leading-7 text-purple-100/70">
              A cosmetic clinic may offer Botox, dermal fillers,
              microneedling or other treatments. Its profile should make
              the business information clear and help potential patients
              understand the services available.
            </p>
            <p className="mt-4 leading-7 text-purple-100/70">
              Relevant treatment pages on the website, accurate profile
              information, genuine customer reviews and useful photos can
              all contribute to a more informative customer experience.
            </p>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT */}
      <section className="bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Flexible support
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Get the level of support your business needs.
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              Whether you need a one-time profile improvement or ongoing
              support, we&apos;ll first understand your business and priorities.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-lg shadow-purple-900/5">
              <span className="inline-flex rounded-full bg-purple-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-purple-700">
                Project-based
              </span>
              <h3 className="mt-5 text-2xl font-extrabold">
                One-time optimization
              </h3>
              <p className="mt-3 leading-7 text-gray-500">
                For businesses looking to improve their existing profile
                or address specific issues.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Profile audit and recommendations",
                  "Business information improvements",
                  "Categories and services",
                  "Photo and content recommendations",
                  "Review strategy",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-6 text-gray-600"
                  >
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
              <h3 className="mt-5 text-2xl font-extrabold">
                Ongoing profile management
              </h3>
              <p className="mt-3 leading-7 text-purple-100/70">
                For businesses looking for consistent profile maintenance
                and continued local search improvements.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Profile information updates",
                  "Google Posts and content",
                  "Review monitoring and response guidance",
                  "Photo and service updates",
                  "Performance monitoring",
                  "Ongoing optimization recommendations",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-sm leading-6 text-purple-50/90"
                  >
                    <span className="mt-0.5 text-purple-300">
                      <CheckIcon />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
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
                  Let&apos;s improve your Google Business Profile.
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-8 text-white/75">
                  Apply for a free seven-day improvement trial. We&apos;ll
                  review your profile, agree on one focused improvement
                  and show you what we accomplished.
                </p>
                <Link
                  href="/apply"
                  className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 font-bold text-purple-800 shadow-xl transition hover:-translate-y-1 hover:bg-purple-50"
                >
                  Apply for the free trial <ArrowIcon />
                </Link>
                <p className="mt-5 text-sm text-white/65">
                  No obligation to continue. Trial availability is limited
                  and applications are reviewed for suitability.
                </p>
              </div>

              <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-purple-100">
                  What to expect
                </p>
                <div className="mt-7 space-y-6">
                  {[
                    "A review of your existing profile",
                    "One agreed, focused improvement",
                    "A clear explanation of the work completed",
                    "A review of further opportunities",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="mt-0.5 text-purple-200">
                        <CheckIcon />
                      </div>
                      <p className="font-medium leading-6 text-white/90">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 border-t border-white/20 pt-6">
                  <p className="text-sm leading-6 text-white/65">
                    The trial scope will be agreed before any work begins.
                    Access requirements depend on the improvement selected.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-24 bg-white px-6 py-20 lg:px-10 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Frequently asked questions
            </p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Good questions deserve clear answers.
            </h2>
            <p className="mt-5 leading-7 text-gray-500">
              Want to understand whether Google Business Profile
              optimization is right for your business? Get in touch.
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
                <p className="mt-4 max-w-2xl leading-7 text-gray-600">
                  {faq.answer}
                </p>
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
            Better profiles. Stronger local presence. More enquiries.
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-purple-100/70">
            Let&apos;s take a closer look at your Google Business Profile and
            identify where a focused improvement could make a difference.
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
