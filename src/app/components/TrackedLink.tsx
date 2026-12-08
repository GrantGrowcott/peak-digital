
"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type AnalyticsEventName = "apply_click" | "calendly_click";

declare global {
  interface Window {
    gtag?: (
      command: "event",
      eventName: AnalyticsEventName,
      parameters: {
        link_url: string;
        cta_location: string;
      }
    ) => void;
  }
}

interface TrackedLinkProps {
  href: string;
  eventName: AnalyticsEventName;
  location: string;
  className?: string;
  target?: string;
  rel?: string;
  children: ReactNode;
}

export default function TrackedLink({
  href,
  eventName,
  location,
  className,
  target,
  rel,
  children,
}: TrackedLinkProps) {
  const handleClick = () => {
    window.gtag?.("event", eventName, {
      link_url: href,
      cta_location: location,
    });
  };

  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className={className}
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
