"use client";

import { useState } from "react";
import { company } from "@/data/company";

const projectTypes = [
  "Grading & Earthwork",
  "Excavation",
  "Paving",
  "Site Utilities",
  "Demolition & Site Clearing",
  "Site Development (Full Scope)",
  "Other / Not Sure",
];

export default function BidForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: data.get("name") as string,
      company: data.get("company") as string,
      phone: data.get("phone") as string,
      email: data.get("email") as string,
      projectType: data.get("projectType") as string,
      location: data.get("location") as string,
      startDate: data.get("startDate") as string,
      message: data.get("message") as string,
    };

    try {
      const res = await fetch("/api/bid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Something went wrong. Please try again.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-orange-50 border border-orange-200 p-8 text-center">
        <div className="text-orange-700 mb-3">
          <svg className="w-10 h-10 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-heading text-xl text-stone-900 uppercase tracking-wide mb-2">
          Bid Request Submitted
        </h3>
        <p className="text-stone-600 text-sm">
          We received your inquiry and will be in touch shortly. If you need to
          reach us directly, call{" "}
          <a href={`tel:${company.phone}`} className="text-orange-700 font-medium">
            {company.phone}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-xs font-medium text-stone-700 uppercase tracking-wide mb-1">
            Your Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full border border-stone-300 px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-700 focus:ring-1 focus:ring-orange-700 transition-colors"
            placeholder="Full name"
          />
        </div>
        <div>
          <label htmlFor="company" className="block text-xs font-medium text-stone-700 uppercase tracking-wide mb-1">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="w-full border border-stone-300 px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-700 focus:ring-1 focus:ring-orange-700 transition-colors"
            placeholder="Your company name"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="phone" className="block text-xs font-medium text-stone-700 uppercase tracking-wide mb-1">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="w-full border border-stone-300 px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-700 focus:ring-1 focus:ring-orange-700 transition-colors"
            placeholder="(XXX) XXX-XXXX"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-xs font-medium text-stone-700 uppercase tracking-wide mb-1">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full border border-stone-300 px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-700 focus:ring-1 focus:ring-orange-700 transition-colors"
            placeholder="you@company.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="projectType" className="block text-xs font-medium text-stone-700 uppercase tracking-wide mb-1">
          Type of Work *
        </label>
        <select
          id="projectType"
          name="projectType"
          required
          className="w-full border border-stone-300 px-3 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-orange-700 focus:ring-1 focus:ring-orange-700 transition-colors bg-white"
        >
          <option value="">Select a service type</option>
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="location" className="block text-xs font-medium text-stone-700 uppercase tracking-wide mb-1">
            Project Location *
          </label>
          <input
            id="location"
            name="location"
            type="text"
            required
            className="w-full border border-stone-300 px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-700 focus:ring-1 focus:ring-orange-700 transition-colors"
            placeholder="City, County, or Address"
          />
        </div>
        <div>
          <label htmlFor="startDate" className="block text-xs font-medium text-stone-700 uppercase tracking-wide mb-1">
            Estimated Start
          </label>
          <input
            id="startDate"
            name="startDate"
            type="text"
            className="w-full border border-stone-300 px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-700 focus:ring-1 focus:ring-orange-700 transition-colors"
            placeholder="e.g., Q3 2026, Fall 2026"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-medium text-stone-700 uppercase tracking-wide mb-1">
          Project Description *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full border border-stone-300 px-3 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:border-orange-700 focus:ring-1 focus:ring-orange-700 transition-colors resize-none"
          placeholder="Describe your project scope, approximate acreage or square footage, and any specific requirements..."
        />
      </div>

      {error && (
        <p className="text-red-600 text-sm border border-red-200 bg-red-50 px-4 py-3">{error}</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-orange-600 hover:bg-orange-500 disabled:opacity-60 disabled:cursor-not-allowed text-white font-heading text-sm uppercase tracking-widest py-4 transition-colors"
      >
        {submitting ? "Submitting…" : "Submit Bid Request"}
      </button>
    </form>
  );
}
