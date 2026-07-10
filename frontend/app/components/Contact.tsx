"use client";

import { useEffect, useState } from "react";
import { Mail } from "lucide-react";

type ContactForm = {
  name: string;
  email: string;
  budget: string;
  timeline: string;
  message: string;
};

type FormErrors = Partial<Record<keyof ContactForm, string>>;

const initialForm: ContactForm = {
  name: "",
  email: "",
  budget: "",
  timeline: "",
  message: "",
};

const inputClassName =
  "h-11 w-full rounded-xl border-none bg-[#F0EFE7] px-4 text-[15px] text-[#1a1a1a] shadow-[0_4px_14px_rgba(0,0,0,0.08)] outline-none transition-colors duration-200 placeholder:text-black/40 focus:shadow-[0_8px_24px_rgba(212,117,90,0.2)] focus:ring-2 focus:ring-[#D4755A]/40";

export default function Contact() {
  const [form, setForm] = useState<ContactForm>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!sent) return;

    const timer = window.setTimeout(() => {
      setForm(initialForm);
      setSent(false);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [sent]);

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!form.name.trim()) nextErrors.name = "Name is required";
    if (!form.email.trim()) {
      nextErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address";
    }
    if (!form.budget.trim()) nextErrors.budget = "Budget is required";
    if (!form.timeline.trim()) {
      nextErrors.timeline = "Timeline is required";
    } else if (!/^\d+$/.test(form.timeline.trim())) {
      nextErrors.timeline = "Enter number of days";
    }
    if (!form.message.trim()) nextErrors.message = "Message is required";

    return nextErrors;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSent(false);
      return;
    }

    setSent(true);
  };

  return (
    <section
      id="contact"
      className="flex items-center justify-center px-6 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center">
        <header className="mb-8 flex flex-col items-center text-center sm:mb-10">
          <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-[#FFF2ED]">
            <Mail aria-hidden="true" className="size-7 text-[#D4755A]" />
          </div>

          <h2 className="text-3xl font-extrabold tracking-[-0.03em] text-[#1a1a1a] md:text-4xl">
            Get in Touch
          </h2>

          <div className="my-4 h-1 w-14 rounded-full bg-[#D4755A]" />

          <p className="text-base text-black/50 sm:text-lg">
            Let&apos;s discuss your next project
          </p>
        </header>

        <div className="flex w-full flex-col items-center justify-center rounded-2xl border border-white/50 bg-white/60 px-6 py-8 text-left shadow-[0_25px_50px_rgba(0,0,0,0.1),0_10px_20px_rgba(0,0,0,0.05),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-[20px] sm:px-10 sm:py-10">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto w-full max-w-xl space-y-5 sm:space-y-6"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-bold text-[#1a1a1a]"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="Your name"
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                className={inputClassName}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? "name-error" : undefined}
              />
              {errors.name && (
                <p id="name-error" className="mt-1 text-xs text-[#dc2626]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-bold text-[#1a1a1a]"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="your@email.com"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                className={inputClassName}
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
              />
              {errors.email && (
                <p id="email-error" className="mt-1 text-xs text-[#dc2626]">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="budget"
                className="mb-2 block text-sm font-bold text-[#1a1a1a]"
              >
                Budget
              </label>
              <input
                id="budget"
                type="text"
                placeholder="e.g. $1,000 - $5,000"
                value={form.budget}
                onChange={(event) => updateField("budget", event.target.value)}
                className={inputClassName}
                aria-invalid={!!errors.budget}
                aria-describedby={errors.budget ? "budget-error" : undefined}
              />
              {errors.budget && (
                <p id="budget-error" className="mt-1 text-xs text-[#dc2626]">
                  {errors.budget}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="timeline"
                className="mb-2 block text-sm font-bold text-[#1a1a1a]"
              >
                How many days do you want this project completed in?
              </label>
              <input
                id="timeline"
                type="number"
                min="1"
                placeholder="e.g. 15"
                value={form.timeline}
                onChange={(event) =>
                  updateField("timeline", event.target.value)
                }
                className={inputClassName}
                aria-invalid={!!errors.timeline}
                aria-describedby={
                  errors.timeline ? "timeline-error" : undefined
                }
              />
              {errors.timeline && (
                <p id="timeline-error" className="mt-1 text-xs text-[#dc2626]">
                  {errors.timeline}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-bold text-[#1a1a1a]"
              >
                Message
              </label>
              <textarea
                id="message"
                placeholder="Tell me about your project..."
                value={form.message}
                onChange={(event) =>
                  updateField("message", event.target.value)
                }
                className={`${inputClassName} h-auto min-h-27.5 resize-y py-3`}
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message ? "message-error" : undefined
                }
              />
              {errors.message && (
                <p id="message-error" className="mt-1 text-xs text-[#dc2626]">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="h-12 w-full rounded-xl bg-[#D4755A] px-5 text-base font-semibold text-white shadow-[0_8px_20px_rgba(212,117,90,0.25)] transition-colors duration-200 hover:bg-[#C65A47]"
            >
              Send Message
            </button>

            {sent && (
              <p
                className="mt-4 text-center text-sm text-[#16a34a]"
                role="status"
              >
                Message sent successfully!
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
