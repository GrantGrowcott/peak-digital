
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Apply for Your Free 7-Day Trial | Peak Digital",
  description:
    "Discover how Peak Digital can help your Hamilton business improve online visibility, enquiries, and bookings. Start with a free 7-day trial.",
};

const calendlyUrl = "https://calendly.com/peakdigital-business/30min";

export default function ApplyPage() {
  return (
    <main className="bg-white text-[#21152f]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#21152f] px-6 py-24 text-white sm:py-32">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-purple-300/30 bg-purple-400/10 px-4 py-2 text-sm font-semibold text-purple-200">
            Hamilton, Ontario businesses
          </span>

          <h1 className="mt-8 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s find opportunities to grow your business.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-purple-100/80 sm:text-xl">
            Start with a free 7-day trial. We&apos;ll identify one meaningful
            improvement to help your business attract, convert, or retain more
            potential customers.
          </p>

          <div className="mt-10 flex flex-col items-center gap-4">
            <Link
              href={calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-xl bg-purple-500 px-8 py-4 text-base font-bold text-white shadow-lg shadow-purple-950/30 transition hover:-translate-y-0.5 hover:bg-purple-400 sm:w-auto"
            >
              Book Your Free Discovery Call
              <span className="ml-2" aria-hidden="true">→</span>
            </Link>

            <p className="text-sm text-purple-200/70">
              30 minutes · No obligation · No upfront commitment
            </p>
          </div>
        </div>
      </section>

      {/* What the trial includes */}
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Your free trial
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              One focused improvement. Seven days to put it into action.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Rather than overwhelming you with a long list of services, we&apos;ll
              look for one practical opportunity that makes sense for your
              business.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-700">
                01
              </div>
              <h3 className="mt-6 text-xl font-bold">Identify an opportunity</h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                We&apos;ll examine how potential customers find your business and
                move from discovering you to making an enquiry.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-700">
                02
              </div>
              <h3 className="mt-6 text-xl font-bold">Agree on one improvement</h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                We&apos;ll discuss the opportunity, agree on a realistic scope, and
                make sure you&apos;re comfortable with the proposed work.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl text-purple-700">
                03
              </div>
              <h3 className="mt-6 text-xl font-bold">Put it into action</h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                We&apos;ll work on the agreed improvement during your seven-day
                trial and explain what was changed and why.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Potential areas */}
      <section className="bg-[#f8f6fb] px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Where we can help
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Focus on what is holding your customer journey back.
            </h2>
            <p className="mt-5 leading-relaxed text-slate-600">
              More website traffic isn&apos;t always the answer. Sometimes the
              biggest opportunity is helping the right people find you, trust
              you, and take the next step.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                title: "Local visibility",
                description:
                  "Help more relevant local customers discover your business.",
              },
              {
                title: "Website experience",
                description:
                  "Make your website clearer, faster, and easier to navigate.",
              },
              {
                title: "Enquiries and bookings",
                description:
                  "Reduce friction between a potential customer's interest and their next action.",
              },
              {
                title: "Performance tracking",
                description:
                  "Understand where visitors drop off and which improvements matter.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-bold">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expectations */}
      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            A straightforward starting point.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            We believe in honest recommendations, clear communication, and
            measurable improvements. We won&apos;t promise overnight rankings,
            guaranteed leads, or results we can&apos;t control.
          </p>
          <p className="mt-4 leading-relaxed text-slate-600">
            Before any work begins, we&apos;ll agree on what&apos;s included in the
            trial. There is no obligation to continue after the seven days.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-[#21152f] px-7 py-16 text-center text-white shadow-xl shadow-purple-950/10 sm:px-12 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-300">
            Take the first step
          </p>

          <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-4xl">
            Let&apos;s see where your business can improve.
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-purple-100/80">
            Book a free 30-minute conversation. We&apos;ll discuss your business,
            understand your goals, and explore whether the trial is a good fit.
          </p>

          <Link
            href={calendlyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex items-center justify-center rounded-xl bg-purple-500 px-8 py-4 font-bold text-white transition hover:-translate-y-0.5 hover:bg-purple-400"
          >
            Book Your Discovery Call
            <span className="ml-2" aria-hidden="true">→</span>
          </Link>

          <p className="mt-5 text-sm text-purple-200/60">
            Free to book. No obligation.
          </p>
        </div>
      </section>
    </main>
  );
}
