"use client";

import { useState } from "react";

const services = [
  "Bridal & Wedding Wear",
  "Ethnic & Festive Wear",
  "Blouse Stitching",
  "Suits & Formals",
  "Gowns & Dresses",
  "Alterations & Fitting",
  "Other",
];

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setFeedback("");

    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      phone: String(data.get("phone") || ""),
      service: String(data.get("service") || ""),
      message: String(data.get("message") || ""),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (!res.ok || !result.ok) {
        setStatus("error");
        setFeedback(result.error || "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(result.message || "Thank you! We'll be in touch shortly.");
      form.reset();
    } catch {
      setStatus("error");
      setFeedback("Network error. Please check your connection and try again.");
    }
  }

  const inputClass =
    "w-full rounded-lg border border-[#d9cdae] bg-[#faf7ef] px-4 py-3 text-[#1b2440] text-lg outline-none transition focus:border-[#c6a15b] focus:ring-2 focus:ring-[#c6a15b]/30 placeholder:text-[#8b8266]";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium tracking-wide text-[#4a4636]">
            Full Name *
          </label>
          <input id="name" name="name" required placeholder="Your name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium tracking-wide text-[#4a4636]">
            Phone
          </label>
          <input id="phone" name="phone" placeholder="Your phone number" className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium tracking-wide text-[#4a4636]">
            Email *
          </label>
          <input id="email" name="email" type="email" required placeholder="you@example.com" className={inputClass} />
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium tracking-wide text-[#4a4636]">
            Service Interested In
          </label>
          <select id="service" name="service" defaultValue="" className={inputClass}>
            <option value="" disabled>
              Select a service
            </option>
            {services.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium tracking-wide text-[#4a4636]">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your requirement, measurements, occasion or timeline…"
          className={`${inputClass} resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1b2440] px-8 py-4 text-base font-semibold uppercase tracking-[0.15em] text-[#f6f2e9] transition hover:bg-[#c6a15b] hover:text-[#1b2440] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Sending…" : "Send Enquiry"}
      </button>

      {feedback && (
        <p
          className={`text-lg ${
            status === "success" ? "text-green-700" : "text-red-600"
          }`}
          role="status"
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
