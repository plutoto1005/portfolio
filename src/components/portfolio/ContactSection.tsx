"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Mail, Send } from "lucide-react";
import { FadeIn } from "./FadeIn";
import { ContactButton } from "./ContactButton";
import { TYPE } from "@/lib/type";

const EMAIL = "sudarshan.sr23@gmail.com";

const PROJECT_TYPES = [
  "Business Website",
  "UI/UX Design",
  "3D / Interactive Experience",
  "Animation & Motion",
  "Performance & SEO",
  "Something else",
];

type FormState = {
  name: string;
  email: string;
  projectType: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const INITIAL: FormState = {
  name: "",
  email: "",
  projectType: PROJECT_TYPES[0],
  message: "",
};

function validate(values: FormState): Errors {
  const errors: Errors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "That email address doesn't look valid.";
  }

  if (!values.message.trim()) {
    errors.message = "Tell me a little about your project.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please add a few more details (10+ characters).";
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    field: keyof FormState,
    value: string,
  ) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setStatus("idle");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      return;
    }

    const subject = `Project enquiry -- ${values.projectType}`;
    const body = [
      `Hi Sudarshan,`,
      ``,
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Project type: ${values.projectType}`,
      ``,
      values.message.trim(),
    ].join("\n");

    const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setStatus("success");
  };

  const inputClass =
    "w-full rounded-2xl border border-[rgba(215,226,234,0.25)] bg-transparent px-4 py-3 text-sm text-[#D7E2EA] outline-none transition-colors placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA] sm:text-base";

  return (
    <section
      id="contact"
      className="relative bg-[#0C0C0C] px-5 py-24 sm:px-8 sm:py-32 md:px-10 md:py-40"
    >
      <div className="mx-auto max-w-5xl">
        <FadeIn y={40} delay={0}>
          <h2
            className="hero-heading text-center font-black normal-case leading-[1.05] tracking-tight"
            style={{ fontSize: TYPE.display }}
          >
            Have an idea?
            <br />{" "}
            Let&apos;s build something great.
          </h2>
        </FadeIn>

        <FadeIn y={20} delay={0.15}>
          <p
            className="mx-auto mt-8 max-w-[620px] text-center font-light leading-relaxed text-[#D7E2EA] opacity-80 sm:mt-10"
            style={{ fontSize: TYPE.body }}
          >
            Have a business or project that needs a powerful online presence?
            Let&apos;s turn your vision into reality.
          </p>
        </FadeIn>

        <FadeIn y={20} delay={0.25}>
          <div className="mt-10 flex flex-col items-center gap-5 text-center sm:mt-12">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex min-h-[44px] items-center gap-3 rounded-sm font-medium tracking-wide text-[#D7E2EA] underline decoration-[#D7E2EA]/40 underline-offset-8 transition-colors duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D7E2EA]"
              style={{ fontSize: TYPE.heading }}
            >
              <Mail className="h-5 w-5" />
              {EMAIL}
            </a>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <ContactButton
                href={`mailto:${EMAIL}`}
                label="Send Me an Email"
              />
              <ContactButton
                href={`mailto:${EMAIL}?subject=Let's%20collaborate`}
                label="Let's Collaborate"
              />
            </div>
          </div>
        </FadeIn>

        <FadeIn y={30} delay={0.3}>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mx-auto mt-16 grid w-full max-w-[680px] gap-5 rounded-[40px] border border-[rgba(215,226,234,0.15)] p-6 sm:mt-20 sm:grid-cols-2 sm:p-10 md:rounded-[60px] md:p-12"
          >
            <div className="flex flex-col gap-2">
              <label
                htmlFor="name"
                className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA] opacity-70"
              >
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={values.name}
                onChange={(event) => handleChange("name", event.target.value)}
                placeholder="Your name"
                className={inputClass}
              />
              {errors.name && (
                <span className="flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.name}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="email"
                className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA] opacity-70"
              >
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={(event) => handleChange("email", event.target.value)}
                placeholder="you@company.com"
                className={inputClass}
              />
              {errors.email && (
                <span className="flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.email}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="projectType"
                className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA] opacity-70"
              >
                Project type
              </label>
              <select
                id="projectType"
                name="projectType"
                value={values.projectType}
                onChange={(event) =>
                  handleChange("projectType", event.target.value)
                }
                className={`${inputClass} appearance-none`}
              >
                {PROJECT_TYPES.map((type) => (
                  <option key={type} value={type} className="bg-[#0C0C0C]">
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-2 sm:col-span-2">
              <label
                htmlFor="message"
                className="text-xs font-medium uppercase tracking-widest text-[#D7E2EA] opacity-70"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={(event) => handleChange("message", event.target.value)}
                placeholder="Tell me about your project, timeline and goals..."
                className={`${inputClass} resize-none`}
              />
              {errors.message && (
                <span className="flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.message}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-4 sm:col-span-2">
              <button
                type="submit"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#D7E2EA] px-8 py-3 text-xs font-medium uppercase tracking-widest text-[#0C0C0C] transition-transform duration-200 hover:scale-[1.03] sm:text-sm"
              >
                <Send className="h-4 w-4" />
                Send enquiry
              </button>
              <p className="text-xs font-light leading-relaxed text-[#D7E2EA] opacity-60">
                This form has no backend attached yet. Submitting validates your
                details and opens your email client with everything pre-filled,
                so nothing is sent without your confirmation.
              </p>
              {status === "success" && (
                <span className="flex items-center gap-2 text-sm font-medium text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  Your email client should now be open with the project details.
                </span>
              )}
              {status === "error" && (
                <span className="flex items-center gap-2 text-sm font-medium text-red-400">
                  <AlertCircle className="h-4 w-4" />
                  Please fix the highlighted fields before sending.
                </span>
              )}
            </div>
          </form>
        </FadeIn>
      </div>
    </section>
  );
}
