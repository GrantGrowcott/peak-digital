import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const pages = [
    { label: "Home", href: "/" },
    { label: "Our Approach", href: "/#approach" },
    { label: "Services", href: "/#services" },
    { label: "About Us", href: "/#about" },
    { label: "FAQs", href: "/#faq" },
  ];

  const services = [
    "Local SEO & Visibility",
    "Website Design",
    "Landing Page Optimization",
    "Enquiry & Booking Optimization",
    "Performance Tracking",
  ];

  return (
    <footer className="bg-[#24162f] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-16 lg:px-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand and Contact */}
          <div className="flex flex-col items-start gap-6 lg:col-span-5">
            <Link
              href="/"
              aria-label="Peak Digital home"
              className="group mb-7 inline-flex items-center rounded-2xl border border-purple-300/20 bg-gradient-to-br from-[#49345d] to-[#352342] px-7 py-5 shadow-lg shadow-purple-950/30 transition duration-300 hover:border-purple-300/40 hover:shadow-purple-900/40"
            >
              <Image
                src="/logo.svg"
                width={280}
                height={85}
                alt="Peak Digital"
                className="h-16 w-auto object-contain sm:h-[4.5rem]"
              />
            </Link>

            <p className="max-w-sm text-sm leading-7 text-purple-200/70">
              Helping Hamilton businesses attract the right customers, build trust online and turn more website visitors
              into enquiries and bookings.
            </p>

            <div className="mt-1 flex flex-col gap-3">
              <a href="mailto:hello@peakdigital.ca" className="text-sm text-purple-200/80 transition hover:text-white">
                hello@peakdigital.ca
              </a>

              <a href="tel:+19055170696" className="text-sm text-purple-200/80 transition hover:text-white">
                (905) 517-0696
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">Explore</h3>

            <ul className="flex flex-col gap-4">
              {pages.map((page) => (
                <li key={page.label}>
                  <Link
                    href={page.href}
                    className="text-sm text-purple-200/70 transition duration-200 hover:text-white"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <h3 className="mb-6 text-sm font-bold uppercase tracking-wider text-white">What We Do</h3>

            <ul className="flex flex-col gap-4">
              {services.map((service) => (
                <li key={service} className="text-sm text-purple-200/70">
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-purple-200/15 pt-7 sm:flex-row">
          <p className="text-center text-xs text-purple-200/50 sm:text-left">
            © {currentYear} Peak Digital. All rights reserved.
          </p>

          <p className="text-xs text-purple-200/50">Helping Hamilton businesses grow online.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
