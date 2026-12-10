
import Image from "next/image";
import Link from "next/link";
import TrackedLink from "./TrackedLink";

export default function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Full logo */}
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

          <Link
            href="/#services"
            className="text-sm font-semibold text-[#21152f] transition-colors hover:text-purple-600"
          >
            Services
          </Link>

          <Link
            href="/local-seo-hamilton"
            className="text-sm font-semibold text-[#21152f] transition-colors hover:text-purple-600"
          >
            Local SEO
          </Link>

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
                  className="rounded-lg px-4 py-4 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
                >
                  How It Works
                </Link>

                <Link
                  href="/#services"
                  className="rounded-lg px-4 py-4 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
                >
                  Services
                </Link>

                <Link
                  href="/local-seo-hamilton"
                  className="rounded-lg px-4 py-4 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
                >
                  Local SEO
                </Link>

                <Link
                  href="/#about"
                  className="rounded-lg px-4 py-4 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
                >
                  About
                </Link>

                <Link
                  href="/#faq"
                  className="rounded-lg px-4 py-4 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
                >
                  FAQ
                </Link>

                <Link
                  href="/Contact"
                  className="rounded-lg px-4 py-4 text-base font-semibold text-[#21152f] transition hover:bg-purple-50 hover:text-purple-600"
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
