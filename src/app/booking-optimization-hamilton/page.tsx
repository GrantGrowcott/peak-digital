
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Booking & Enquiry Optimization Hamilton | Peak Digital",
  description:
    "Help turn more website visitors into customer enquiries and appointments. Peak Digital helps Hamilton businesses improve booking journeys, contact forms and conversion experiences.",
  alternates: {
    canonical: "https://peakdigital.ca/booking-optimization-hamilton",
  },
};

const services = [
  {
    number: "01",
    title: "Enquiry Form Optimization",
    description:
      "Make it easier for potential customers to contact your business with clear, straightforward forms that request the information you actually need.",
  },
  {
    number: "02",
    title: "Booking Journey Improvements",
    description:
      "Review the steps customers take to book an appointment and identify unnecessary friction that could cause them to leave before completing the process.",
  },
  {
    number: "03",
    title: "Calls to Action",
    description:
      "Make the next step obvious with strategically placed calls to action that encourage visitors to contact your business, request a quote or book a service.",
  },
  {
    number: "04",
    title: "Mobile Conversion Experience",
    description:
      "Improve how visitors navigate your website, access contact information and complete booking actions on mobile devices.",
  },
  {
    number: "05",
    title: "Trust & Customer Confidence",
    description:
      "Present important information such as reviews, credentials, service details and frequently asked questions where potential customers need them.",
  },
  {
    number: "06",
    title: "Conversion Tracking",
    description:
      "Measure meaningful actions such as successful form submissions, booking clicks and other available enquiry indicators to understand how your website performs.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand Your Customer Journey",
    description:
      "Review how potential customers currently discover your business, evaluate your services and get in touch.",
  },
  {
    number: "02",
    title: "Identify Friction",
    description:
      "Look for unclear calls to action, unnecessary form fields, confusing navigation and other obstacles that may prevent customers from taking action.",
  },
  {
    number: "03",
    title: "Improve the Experience",
    description:
      "Make focused changes to the agreed pages, forms or booking journey to create a clearer path from visitor to enquiry.",
  },
  {
    number: "04",
    title: "Measure the Results",
    description:
      "Track available conversion indicators and identify further opportunities to improve the customer experience.",
  },
];

const faqs = [
  {
    question: "What is enquiry and booking optimization?",
    answer:
      "It involves improving the experience visitors have when trying to contact your business or book a service. This can include clearer calls to action, simpler forms, improved mobile usability and a more straightforward booking process.",
  },
  {
    question: "Do you provide booking software?",
    answer:
      "Our focus is on improving how customers reach and use your existing booking system. We can review the booking journey and identify opportunities to make it easier to complete. Any new software or third-party subscriptions would be discussed separately.",
  },
  {
    question: "Can you work with my existing contact forms?",
    answer:
      "Yes. We can review your current forms and identify improvements to their layout, wording, required fields and overall user experience.",
  },
  {
    question: "How do you measure whether changes are working?",
    answer:
      "Depending on the tools available, we can measure form submissions, booking button clicks, contact actions and other relevant website events. Actual completed appointments may require information from your booking platform.",
  },
  {
    question: "Can this help a medical aesthetics or cosmetic clinic?",
    answer:
      "Yes. Clinics often have several treatments, different booking requirements and prospective patients who need information before committing. Clear service information and a straightforward booking journey can help reduce confusion and make it easier to take the next step.",
  },
  {
    question: "Can I combine this with local SEO and website optimization?",
    answer:
      "Absolutely. Improving search visibility brings relevant visitors to your website, while website and booking optimization help those visitors understand your services and take action.",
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

export default function BookingOptimizationPage() {
  return (
    <main className="overflow-hidden bg-white text-slate-900">
      {/* Hero */}
      <section className="relative border-b border-slate-100 bg-gradient-to-br from-white via-white to-purple-50">
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-purple-200/30 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
              Enquiry & Booking Optimization
            </p>

            <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Turn more potential customers into enquiries and bookings.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Getting visitors to your website is only part of the process.
              Peak Digital helps Hamilton businesses improve their enquiry
              forms, booking journeys and website experience so potential
              customers can take the next step with less friction.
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
                Discuss Your Business
              </Link>
            </div>
          </div>

          {/* Customer journey visual */}
          <div className="relative">
            <div className="rounded-3xl border border-purple-100 bg-white p-6 shadow-2xl shadow-purple-900/10 sm:p-8">
              <div className="mb-7">
                <p className="text-sm font-semibold text-slate-900">
                  The Customer Journey
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  From discovering your business to taking action
                </p>
              </div>

              <div className="space-y-4">
                {[
                  {
                    number: "01",
                    title: "Discover",
                    description: "A potential customer finds your business.",
                  },
                  {
                    number: "02",
                    title: "Explore",
                    description: "They understand your services and build confidence.",
                  },
                  {
                    number: "03",
                    title: "Take Action",
                    description: "They contact you or begin booking.",
                  },
                  {
                    number: "04",
                    title: "Enquire or Book",
                    description: "They successfully complete the next step.",
                  },
                ].map((step, index) => (
                  <div key={step.number} className="relative flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-sm font-bold text-purple-700">
                      {step.number}
                    </div>
                    <div className="flex-1 rounded-xl bg-slate-50 p-4">
                      <h3 className="font-semibold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">
                        {step.description}
                      </p>
                    </div>
                    {index !== 3 && (
                      <div className="absolute left-[21px] top-11 h-4 w-px bg-purple-200" />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-5 -left-5 -z-10 h-32 w-32 rounded-full bg-purple-200/60 blur-2xl" />
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
            Make Every Step Count
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            More visitors don&apos;t automatically mean more customers.
          </h2>
          <p className="mt-6 text-lg leading-8 text-slate-600">
            A potential customer might find your business, visit your website
            and even be interested in your services, but still leave without
            contacting you.
          </p>
          <p className="mt-4 leading-7 text-slate-600">
            Sometimes the problem isn&apos;t visibility. It is what happens after
            someone arrives. We look for practical ways to make the journey
            from interest to enquiry clearer and easier.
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
              Enquiry and booking optimization services
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              We review the customer journey and prioritize improvements that
              make it easier for potential customers to take action.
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
            Improve the journey, not just the button.
          </h2>
          <p className="mt-5 leading-7 text-slate-600">
            Effective conversion improvements start with understanding what
            potential customers experience from their first visit to their
            final enquiry.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {process.map((step) => (
            <div key={step.number}>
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

      {/* Medical aesthetics */}
      <section className="bg-purple-950 py-20 text-white md:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-300">
              Medical Aesthetics & Local Businesses
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Make it easier for customers to take the next step.
            </h2>
            <p className="mt-5 leading-8 text-purple-100/80">
              For clinics and appointment-based businesses, the booking
              experience is an important part of the customer journey.
              Potential customers may want to compare treatments, understand
              what to expect or review their options before booking.
            </p>
            <p className="mt-4 leading-8 text-purple-100/80">
              Clear service information, visible contact options and a
              straightforward booking process can help make that experience
              easier.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-bold text-white">
              Areas worth reviewing
            </h3>
            <div className="mt-6 space-y-4">
              {[
                "Treatment and service information",
                "Visible appointment booking options",
                "Clear consultation and contact details",
                "Customer reviews and trust signals",
                "Mobile booking usability",
                "Confirmation and follow-up experience",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-purple-400/20 text-sm text-purple-200">
                    ✓
                  </span>
                  <p className="leading-6 text-purple-100/90">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Measurement */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
            Measure What Matters
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Understand what visitors actually do.
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            Website traffic is useful, but it doesn&apos;t tell the whole story.
            Tracking meaningful actions can help businesses understand
            whether their website is generating opportunities.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Form Submissions", "Measure completed website enquiry forms."],
            ["Booking Clicks", "Understand how often visitors start a booking journey."],
            ["Contact Actions", "Measure clicks on phone numbers and email links."],
            ["Conversion Trends", "Monitor how key actions change over time."],
          ].map(([title, description]) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-200 p-6"
            >
              <h3 className="font-bold text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                {description}
              </p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-6 text-slate-500">
          Available tracking depends on the website, booking platform and
          access to relevant analytics data. A booking button click does not
          necessarily mean an appointment was completed.
        </p>
      </section>

      {/* Connected services */}
      <section className="bg-slate-50 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-purple-700">
              A Connected Approach
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Bring more of your customer acquisition strategy together.
            </h2>
            <p className="mt-5 leading-7 text-slate-600">
              Attracting the right visitors, providing a strong website
              experience and making it easy to enquire all work together.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Link
              href="/local-seo-hamilton"
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-purple-200 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-slate-950">
                Local SEO & Visibility
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Help potential customers discover your business through
                Google Search and Google Maps.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-purple-700">
                Explore Local SEO <ArrowIcon />
              </span>
            </Link>

            <Link
              href="/website-optimization-hamilton"
              className="group rounded-2xl border border-slate-200 bg-white p-8 transition hover:border-purple-200 hover:shadow-lg"
            >
              <h3 className="text-xl font-bold text-slate-950">
                Website Optimization
              </h3>
              <p className="mt-3 leading-7 text-slate-600">
                Improve your website&apos;s structure, content and user experience.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold text-purple-700">
                Explore Website Optimization <ArrowIcon />
              </span>
            </Link>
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
            Start with the improvements that matter most.
          </h2>
          <p className="mt-6 leading-8 text-slate-600">
            Some businesses need a one-time improvement to a form or booking
            journey. Others benefit from ongoing website and conversion
            optimization. We&apos;ll discuss your goals and agree on a clear scope
            before starting.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 p-8">
            <h3 className="text-xl font-bold text-slate-950">
              One-Time Projects
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              For businesses looking to improve a specific form, booking
              process or customer journey.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 p-8">
            <h3 className="text-xl font-bold text-slate-950">
              Ongoing Optimization
            </h3>
            <p className="mt-4 leading-7 text-slate-600">
              For businesses that want to continuously review and improve
              their website&apos;s ability to generate enquiries.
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
            Find out where your customer journey could improve.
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
            Enquiry and booking questions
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
            Make it easier for customers to choose your business.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-300">
            Let&apos;s review your website&apos;s enquiry and booking experience and
            identify practical ways to improve it.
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
