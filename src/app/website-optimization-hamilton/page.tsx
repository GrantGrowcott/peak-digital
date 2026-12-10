
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Website Optimization Hamilton | Peak Digital",
  description:
    "Improve your website's search visibility, user experience and ability to generate enquiries. Peak Digital helps Hamilton businesses optimize websites and landing pages.",
  alternates: {
    canonical: "https://peakdigital.ca/website-optimization-hamilton",
  },
};

const services = [
  {
    number: "01",
    title: "Website Structure & User Experience",
    description:
      "Make it easier for potential customers to understand your services, find important information and take the next step.",
  },
  {
    number: "02",
    title: "Mobile Website Optimization",
    description:
      "Improve the experience for visitors using phones and tablets, where navigation, readability and clear calls to action matter.",
  },
  {
    number: "03",
    title: "On-Page SEO",
    description:
      "Improve page titles, headings, content structure, internal links and other on-page elements that help search engines understand your website.",
  },
  {
    number: "04",
    title: "Service & Location Landing Pages",
    description:
      "Create focused pages around the services you offer and the locations you serve, giving potential customers more relevant information.",
  },
  {
    number: "05",
    title: "Enquiry Forms & Calls to Action",
    description:
      "Make it clear how visitors can contact your business, request information or book an appointment.",
  },
  {
    number: "06",
    title: "Website Performance & Tracking",
    description:
      "Identify technical and usability issues, then measure meaningful actions such as form submissions and customer enquiries.",
  },
];

const process = [
  {
    number: "01",
    title: "Review Your Existing Website",
    description:
      "We look at your website's structure, content, mobile experience, search visibility and how easily visitors can contact you.",
  },
  {
    number: "02",
    title: "Identify Opportunities",
    description:
      "We prioritize improvements based on your services, business goals and the issues most likely to affect potential customers.",
  },
  {
    number: "03",
    title: "Make Focused Improvements",
    description:
      "We work on the agreed changes, whether that means improving existing pages, creating a landing page or refining the enquiry experience.",
  },
  {
    number: "04",
    title: "Measure & Improve",
    description:
      "We monitor relevant performance indicators and use the results to identify further opportunities.",
  },
];

const faqs = [
  {
    question: "Do I need a completely new website?",
    answer:
      "Not necessarily. Many websites can benefit from targeted improvements without requiring a complete rebuild. We first review what you already have and identify where changes would be most useful.",
  },
  {
    question: "Can you create individual service landing pages?",
    answer:
      "Yes. Focused landing pages can help explain individual services, target relevant local searches and give visitors a clear path to enquire or book.",
  },
  {
    question: "Do you only work with businesses in Hamilton?",
    answer:
      "Hamilton is our primary local market, but we can discuss projects with businesses in surrounding communities and other locations.",
  },
  {
    question: "Can website optimization be combined with local SEO?",
    answer:
      "Yes. Website improvements and local SEO often work together. Your Google Business Profile, website content, service pages and local search presence should support the same customer acquisition goals.",
  },
  {
    question: "How much does website optimization cost?",
    answer:
      "The cost depends on the work involved. Some businesses need a few targeted improvements, while others may benefit from new landing pages or ongoing optimization. We discuss the scope before any work begins.",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
    >
      <path
        d="M5 12h14m-6-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WebsiteOptimizationPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      {/* Hero */}
      <section className="relative border-b border-slate-100 bg-gradient-to-br from-white via-white to-purple-50">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
              Website & Landing Page Optimization
            </p>

            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Turn your website into a better source of customer enquiries.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Your website should do more than simply exist online. Peak
              Digital helps Hamilton businesses improve their website
              experience, strengthen search visibility and make it easier for
              potential customers to take action.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/apply"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-7 py-4 font-semibold text-white shadow-lg shadow-purple-700/20 transition hover:bg-purple-800"
              >
                Explore the Free 7-Day Trial
                <ArrowIcon />
              </Link>

              <Link
                href="/Contact"
                className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-7 py-4 font-semibold text-slate-800 transition hover:border-purple-300 hover:text-purple-700"
              >
                Discuss Your Website
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-3xl border border-purple-100 bg-white p-5 shadow-2xl shadow-purple-900/10 sm:p-8">
              <div className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Website Performance
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Areas to review and improve
                  </p>
                </div>
                <div className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">
                  Optimization
                </div>
              </div>

              {[
                ["Mobile Experience", "Usability"],
                ["Search Visibility", "On-page SEO"],
                ["Service Pages", "Relevance"],
                ["Calls to Action", "Enquiries"],
                ["Performance Tracking", "Measurement"],
              ].map(([title, category]) => (
                <div
                  key={title}
                  className="mb-3 flex items-center justify-between rounded-xl bg-slate-50 p-4 last:mb-0"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-100 text-sm font-bold text-purple-700">
                      ✓
                    </div>
                    <span className="text-sm font-semibold text-slate-800">
                      {title}
                    </span>
                  </div>
                  <span className="text-xs text-slate-500">{category}</span>
                </div>
              ))}
            </div>
            <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full bg-purple-200/60 blur-2xl" />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
            More Than Just a Website
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            A better website experience can support your entire marketing strategy.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            Your website is often where potential customers decide whether
            they want to work with your business. If important information is
            difficult to find, service pages are unclear or contacting you
            takes too many steps, opportunities can be lost.
          </p>
          <p className="mt-4 leading-7 text-slate-600">
            We focus on practical improvements that make your website easier
            to discover, understand and use.
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
              What We Improve
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Website optimization services
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Every business has different priorities. We identify the
              improvements that make the most sense for your website and
              customer acquisition goals.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.number}
                className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-900/5"
              >
                <p className="text-sm font-bold tracking-widest text-purple-700">
                  {service.number}
                </p>
                <h3 className="mt-5 text-xl font-bold text-slate-950">
                  {service.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
            Our Approach
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            A practical process focused on meaningful improvements.
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {process.map((step) => (
            <div key={step.number} className="relative">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 font-bold text-purple-700">
                {step.number}
              </div>
              <h3 className="text-lg font-bold text-slate-950">
                {step.title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Local SEO connection */}
      <section className="bg-purple-950 py-20 text-white md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
              Connected Marketing Strategy
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Your website and local SEO should work together.
            </h2>
            <p className="mt-5 leading-8 text-purple-100/80">
              Improving your website is one part of building a stronger local
              search presence. Your service pages, website content and Google
              Business Profile should all help potential customers discover
              your business and understand what you offer.
            </p>
            <Link
              href="/local-seo-hamilton"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-white transition hover:text-purple-200"
            >
              Explore Local SEO Services
              <ArrowIcon />
            </Link>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <div className="space-y-5">
              {[
                ["Google Search", "Help customers discover relevant services."],
                ["Your Website", "Explain your services and build confidence."],
                ["Enquiry or Booking", "Make the next step clear and accessible."],
              ].map(([title, description], index) => (
                <div key={title} className="flex gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple-400/20 font-bold text-purple-200">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-purple-100/70">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
            Flexible Engagement
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Start with the improvements your business needs.
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            Some businesses need a one-time website improvement project.
            Others benefit from ongoing work as their services, competition
            and marketing goals evolve. We can discuss the right scope before
            getting started.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-8">
            <h3 className="text-xl font-bold text-slate-950">
              One-Time Projects
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              For businesses that want to address specific website issues,
              improve existing pages or create a focused landing page.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-8">
            <h3 className="text-xl font-bold text-slate-950">
              Ongoing Optimization
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              For businesses looking for continued improvements to their
              website, search visibility and enquiry experience.
            </p>
          </div>
        </div>
      </section>

      {/* Free trial */}
      <section className="bg-purple-50 py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
            Start With a Free 7-Day Trial
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            See what could be improved on your website.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-600">
            We can agree on one focused improvement to work on during your
            free 7-day trial. The scope is agreed in advance, with no cost or
            obligation to continue.
          </p>
          <Link
            href="/apply"
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-purple-700 px-8 py-4 font-semibold text-white shadow-lg shadow-purple-700/20 transition hover:bg-purple-800"
          >
            Apply for the Free Trial
            <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="mx-auto max-w-4xl px-6 py-20 md:py-24">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
            Frequently Asked Questions
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Website optimization questions
          </h2>
        </div>

        <div className="mt-12 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-6">
              <h3 className="text-lg font-bold text-slate-950">
                {faq.question}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Make your website work harder for your business.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Whether you need to improve an existing website or create a
            focused landing page, let&apos;s identify the opportunities that
            matter most.
          </p>
          <Link
            href="/Contact"
            className="mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-purple-600 px-8 py-4 font-semibold text-white transition hover:bg-purple-700"
          >
            Get in Touch
            <ArrowIcon />
          </Link>
        </div>
      </section>
    </main>
  );
}
