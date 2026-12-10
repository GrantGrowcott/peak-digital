
import Image from "next/image";
import Link from "next/link";
import TrackedLink from "./TrackedLink";

const serviceLinks = [
  {
    title: "Local SEO & Visibility",
    description: "Improve your presence in Google Search and Maps.",
    href: "/local-seo-hamilton",
  },
  {
    title: "Google Business Profile Optimization",
    description: "Strengthen your Google Business Profile.",
    href: "/google-business-profile-optimization-hamilton",
  },
  {
    title: "Website & Landing Page Optimization",
    description: "Improve your website and landing pages.",
    href: "/website-optimization-hamilton",
  },
  {
    title: "Enquiry & Booking Optimization",
    description: "Make it easier for customers to contact or book you.",
    href: "/booking-optimization-hamilton",
  },
];

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center">
          <Image
            src="/logo.svg"
            alt="Peak Digital"
            width={220}
            height={65}
            priority
            className="h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <Link
            href="/#approach"
            className="text-sm font-semibold text-[#21152f] transition-colors hover:text-purple-600"
          >
            How It Works
          </Link>

          {/* Services dropdown */}
          <div className="group relative">
            <button
              type="button"
              className="flex items-center gap-2 py-3 text-sm font-semibold text-[#21152f] transition-colors hover:text-purple-600"
              aria-haspopup="true"
            >
              Services
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180"
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="m5 7 5 5 5-5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <div className="invisible absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 translate-y-2 rounded-2xl border border-slate-200 bg-white p-3 opacity-0 shadow-xl shadow-slate-900/10 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              <div className="mb-2 px-3 py-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">
                  Our Services
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Helping local businesses attract more customers.
                </p>
              </div>

              {serviceLinks.map((service) => (
                <Link
                  key={service.href}
                  href={service.href}
                  className="block rounded-xl px-3 py-3 transition-colors hover:bg-purple-50"
                >
                  <span className="block text-sm font-semibold text-[#21152f]">
                    {service.title}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-slate-500">
                    {service.description}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <Link
            href="/#about"
            className="text-sm font-semibold text-[#21152f] transition-colors hover:text-purple-600"
          >
            About
          </Link>

          <Link
            href="/#faq"
            className="text-sm font-semibold text-[#21152f] transition-colors hover:text-purple-600"
          >
            FAQ
          </Link>

          <Link
            href="/Contact"
            className="text-sm font-semibold text-[#21152f] transition-colors hover:text-purple-600"
          >
            Contact
          </Link>

          <TrackedLink
            href="/apply"
            eventName="apply_click"
            location="navbar_desktop"
            className="rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-lg"
          >
            Apply for Free Trial
          </TrackedLink>
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden">
          <details className="group">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg border border-purple-200 px-4 py-2 text-sm font-semibold text-[#21152f] transition hover:bg-purple-50">
              Menu
              <span className="transition-transform duration-200 group-open:rotate-180">
                ▼
              </span>
            </summary>

            <div className="absolute inset-x-0 top-full z-50 border-t border-slate-200 bg-white px-6 py-6 shadow-xl">
              <div className="mx-auto flex max-w-7xl flex-col gap-2">
                <Link
                  href="/#approach"
                  className="rounded-lg px-4 py-3 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
                >
                  How It Works
                </Link>

                {/* Mobile services dropdown */}
                <details className="group/services">
                  <summary className="flex cursor-pointer list-none items-center justify-between rounded-lg px-4 py-3 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600">
                    Services
                    <span className="text-sm transition-transform duration-200 group-open/services:rotate-180">
                      ▼
                    </span>
                  </summary>

                  <div className="ml-4 border-l-2 border-purple-100 py-2 pl-3">
                    {serviceLinks.map((service) => (
                      <Link
                        key={service.href}
                        href={service.href}
                        className="block rounded-lg px-3 py-3 transition hover:bg-purple-50"
                      >
                        <span className="block text-sm font-semibold text-[#21152f]">
                          {service.title}
                        </span>
                        <span className="mt-1 block text-xs leading-5 text-slate-500">
                          {service.description}
                        </span>
                      </Link>
                    ))}
                  </div>
                </details>

                <Link
                  href="/#about"
                  className="rounded-lg px-4 py-3 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
                >
                  About
                </Link>

                <Link
                  href="/#faq"
                  className="rounded-lg px-4 py-3 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
                >
                  FAQ
                </Link>

                <Link
                  href="/Contact"
                  className="rounded-lg px-4 py-3 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
                >
                  Contact
                </Link>

                <TrackedLink
                  href="/apply"
                  eventName="apply_click"
                  location="navbar_mobile"
                  className="mt-3 rounded-full bg-purple-600 px-5 py-4 text-center text-base font-semibold text-white shadow-md transition hover:bg-purple-700"
                >
                  Apply for Free Trial
                </TrackedLink>
              </div>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
