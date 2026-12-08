
import Link from "next/link";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import AgreeButton from "../components/AgreeButton";

export const metadata = {
  title: "Contact Peak Digital | Hamilton Digital Marketing",
  description:
    "Have a question about improving your online visibility, website or customer enquiries? Contact Peak Digital in Hamilton, Ontario.",
};

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4"
    >
      <path
        d="M4 12h16m-7-7 7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const inputClass =
  "mt-2.5 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-base text-[#21152f] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100";

export default function ContactUs() {
  return (
    <main className="overflow-hidden bg-white text-[#21152f]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#21152f] px-6 py-20 text-white lg:px-10 lg:py-28">
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-purple-300/25 bg-purple-400/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-purple-200">
              <span className="h-2 w-2 rounded-full bg-purple-300" />
              Let&apos;s start a conversation
            </div>

            <h1 className="text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl">
              Let&apos;s talk about
              <span className="block bg-gradient-to-r from-purple-300 via-fuchsia-300 to-purple-200 bg-clip-text text-transparent">
                your business.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-purple-100/75">
              Have a question, an idea or something you&apos;d like to improve?
              Tell us a little about your business and what you&apos;re looking
              to achieve. We&apos;d be happy to hear from you.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-purple-100/70">
              <span>Hamilton, Ontario</span>
              <span>No-pressure conversation</span>
              <span>Practical advice</span>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="bg-[#faf8fc] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">

          {/* LEFT SIDE */}
          <div className="lg:pt-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-purple-600">
              Get in touch
            </p>

            <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Tell us what&apos;s on your mind.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Whether you&apos;re looking to improve your local visibility,
              website experience or the way visitors become customers,
              we&apos;d like to understand what you&apos;re working towards.
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path
                      d="M4 6h16v12H4z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="m4 7 8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold">Send us a message</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Share your questions or tell us about an opportunity
                    you&apos;re considering.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-100 text-purple-700">
                  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path
                      d="M12 21s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <circle cx="12" cy="9" r="2.5" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold">Locally based</h3>
                  <p className="mt-1 text-sm leading-6 text-gray-500">
                    Proudly based in Hamilton, Ontario, working with local
                    service businesses.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 rounded-3xl bg-[#24162f] p-7 text-white shadow-xl shadow-purple-900/10">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-purple-300">
                Looking for a starting point?
              </p>
              <h3 className="mt-3 text-2xl font-bold">
                Explore our free 7-day trial.
              </h3>
              <p className="mt-3 text-sm leading-7 text-purple-100/70">
                We can review your online presence and agree on one focused
                improvement to work on together.
              </p>
              <Link
                href="/apply"
                className="mt-6 inline-flex items-center gap-3 font-bold text-white transition hover:gap-5"
              >
                Learn about the trial <ArrowIcon />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE: FORM */}
          <div className="rounded-[2rem] border border-purple-100 bg-white p-7 shadow-xl shadow-purple-900/5 sm:p-10 lg:p-12">
            <div className="mb-8">
              <h2 className="text-2xl font-extrabold">Send us a message</h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Fill out the form below and we&apos;ll be in touch.
              </p>
            </div>

            <form
              action="https://formspree.io/f/xljndnlo"
              method="POST"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Peak Digital Website Enquiry"
              />

              <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="first-name" className="text-sm font-semibold text-[#21152f]">
                    First name *
                  </label>
                  <input
                    id="first-name"
                    name="first-name"
                    type="text"
                    autoComplete="given-name"
                    required
                    className={inputClass}
                    placeholder="Your first name"
                  />
                </div>

                <div>
                  <label htmlFor="last-name" className="text-sm font-semibold text-[#21152f]">
                    Last name *
                  </label>
                  <input
                    id="last-name"
                    name="last-name"
                    type="text"
                    autoComplete="family-name"
                    required
                    className={inputClass}
                    placeholder="Your last name"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="company" className="text-sm font-semibold text-[#21152f]">
                    Business name
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    className={inputClass}
                    placeholder="Your business name"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className="text-sm font-semibold text-[#21152f]">
                    Email address *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className={inputClass}
                    placeholder="you@example.com"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="phone-number" className="text-sm font-semibold text-[#21152f]">
                    Phone number
                  </label>

                  <div className="mt-2.5 flex overflow-hidden rounded-xl border border-gray-200 bg-white transition focus-within:border-purple-400 focus-within:ring-4 focus-within:ring-purple-100">
                    <div className="relative shrink-0 border-r border-gray-200">
                      <select
                        id="country"
                        name="country"
                        autoComplete="country"
                        aria-label="Country"
                        defaultValue="CA"
                        className="h-full appearance-none bg-transparent py-3.5 pl-4 pr-9 text-sm text-gray-600 outline-none"
                      >
                        <option value="CA">CA</option>
                        <option value="US">US</option>
                        <option value="EU">EU</option>
                      </select>
                      <ChevronDownIcon
                        aria-hidden="true"
                        className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
                      />
                    </div>

                    <input
                      id="phone-number"
                      name="phone-number"
                      type="tel"
                      autoComplete="tel-national"
                      placeholder="Your phone number"
                      className="min-w-0 grow px-4 py-3.5 text-base text-[#21152f] outline-none placeholder:text-gray-400"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-sm font-semibold text-[#21152f]">
                    How can we help? *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    required
                    placeholder="Tell us a little about your business, your goals or what you&apos;d like help with..."
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <div className="sm:col-span-2">
                  <AgreeButton />
                </div>
              </div>

              <button
                type="submit"
                className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-7 py-4 font-bold text-white shadow-lg shadow-purple-900/15 transition hover:-translate-y-1 hover:shadow-purple-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600"
              >
                Send message <ArrowIcon />
              </button>

              <p className="mt-5 text-center text-xs leading-6 text-gray-400">
                Your information will only be used to respond to your enquiry.
              </p>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
