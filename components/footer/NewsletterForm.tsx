"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";

type FormStatus = "idle" | "loading" | "success" | "error";

interface NewsletterResponse {
  ok: boolean;
  message?: string;
  error?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function NewsletterForm() {
  const [email, setEmail] = useState<string>("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState<string>("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    if (status === "error" || status === "success") {
      setStatus("idle");
      setFeedback("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!EMAIL_REGEX.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setFeedback("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: trimmed }),
      });

      const data = (await response.json()) as NewsletterResponse;

      if (!response.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Unable to subscribe. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(data.message ?? "Thanks, you're on the list.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full lg:w-auto">
      <label htmlFor="tal-newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="tal-newsletter-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={handleChange}
        disabled={status === "loading"}
        placeholder="Enter email address"
        aria-invalid={status === "error"}
        aria-describedby={feedback ? "tal-newsletter-feedback" : undefined}
        className="w-full lg:w-[275px] h-[45px] rounded-full bg-transparent border border-white/80 px-5 text-[15px] text-white placeholder:text-[#7a7a7a] outline-none transition-[border-color,box-shadow] duration-200 focus:border-white focus:shadow-[0_0_0_4px_rgba(255,255,255,0.08)] disabled:opacity-60"
      />
      {feedback ? (
        <p
          id="tal-newsletter-feedback"
          role={status === "error" ? "alert" : "status"}
          className={`mt-2.5 text-sm ${
            status === "error" ? "text-red-400/80" : "text-[#d6c29f]"
          }`}
        >
          {feedback}
        </p>
      ) : null}
    </form>
  );
}
