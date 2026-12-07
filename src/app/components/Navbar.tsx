
import Image from "next/image";
import Link from "next/link";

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
        <div className="hidden items-center gap-8 md:flex">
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
            href="/apply"
            className="rounded-full bg-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-lg"
          >
            Apply for Free Trial
          </Link>
        </div>

        {/* Mobile navigation */}
        <div className="md:hidden">
          <details className="relative">
            <summary className="cursor-pointer list-none rounded-lg border border-purple-200 px-4 py-2 text-sm font-semibold text-[#21152f] transition hover:bg-purple-50">
              Menu
            </summary>

            <div className="absolute right-0 top-12 z-50 flex w-60 flex-col gap-5 rounded-xl border border-slate-200 bg-white p-5 shadow-xl">
              <Link href="/#approach" className="text-sm font-semibold text-[#21152f] hover:text-purple-600">
                How It Works
              </Link>

              <Link href="/#services" className="text-sm font-semibold text-[#21152f] hover:text-purple-600">
                Services
              </Link>

              <Link href="/#about" className="text-sm font-semibold text-[#21152f] hover:text-purple-600">
                About
              </Link>

              <Link href="/#faq" className="text-sm font-semibold text-[#21152f] hover:text-purple-600">
                FAQ
              </Link>

              <Link
                href="/apply"
                className="rounded-full bg-purple-600 px-5 py-3 text-center text-sm font-semibold text-white hover:bg-purple-700"
              >
                Apply for Free Trial
              </Link>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
