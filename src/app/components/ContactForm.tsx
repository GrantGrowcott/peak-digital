
"use client";

import { useState, type FormEvent } from "react";
import { ChevronDownIcon } from "@heroicons/react/16/solid";
import AgreeButton from "./AgreeButton";

const inputClass =
  "mt-2.5 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3.5 text-base text-[#21152f] outline-none transition placeholder:text-gray-400 focus:border-purple-400 focus:ring-4 focus:ring-purple-100";

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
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

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("https://formspree.io/f/xljndnlo", {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      const result = await response.json();

      if (!response.ok) {
        const message =
          result?.errors?.map((error: { message: string }) => error.message).join(" ") ||
          "Something went wrong. Please check your details and try again.";

        throw new Error(message);
      }

      // Fire the GA4 event only after Formspree confirms success.
      // The local type avoids conflicting with the existing TrackedLink declaration.
      const analyticsWindow = window as unknown as {
        gtag?: (
          command: "event",
          eventName: "generate_lead",
          parameters: { form_id: string }
        ) => void;
      };

      analyticsWindow.gtag?.("event", "generate_lead", {
        form_id: "contact_form",
      });

      form.reset();
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We couldn't send your message. Please try again."
      );
    }
  }

  return (
    <form onSubmit={handleSubmit}>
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
            placeholder="Tell us a little about your business, your goals or what you'd like help with..."
            className={`${inputClass} resize-y`}
          />
        </div>

        <div className="sm:col-span-2">
          <AgreeButton />
        </div>
      </div>

      {status === "success" && (
        <div
          role="status"
          className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800"
        >
          Thank you for reaching out! Your message has been sent successfully.
          We&apos;ll be in touch soon.
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
        >
          {errorMessage}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-7 py-4 font-bold text-white shadow-lg shadow-purple-900/15 transition hover:-translate-y-1 hover:shadow-purple-500/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-600 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {status === "submitting" ? "Sending..." : "Send message"}
        {status !== "submitting" && <ArrowIcon />}
      </button>

      <p className="mt-5 text-center text-xs leading-6 text-gray-400">
        Your information will only be used to respond to your enquiry.
      </p>
    </form>
  );
}
