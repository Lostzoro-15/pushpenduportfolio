import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import {
  buildMailtoLink,
  validateContactForm,
  type ContactFormInput,
} from '../utils/portfolioUtils';

export function ContactSection() {
  const [form, setForm] = useState<ContactFormInput>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormInput, string>>>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmittedMailto(null);
      return;
    }

    setErrors({});
    const mailtoHref = buildMailtoLink(PORTFOLIO_PROFILE.contact.email, form);
    setSubmittedMailto(mailtoHref);
    window.location.href = mailtoHref;
  };

  return (
    <section
      id="contact"
      className="bg-[#F5F1E8] py-20 text-[#171717] border-t border-[#171717]/10 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A67C37]">
              CONTACT
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#171717] text-balance sm:text-4xl">
              {PORTFOLIO_PROFILE.contact.heading}
            </h2>
            <div className="mt-4 h-[1px] w-16 bg-[#D4AF6A]" aria-hidden="true" />
            <p className="mt-6 text-base leading-relaxed text-[#171717]/80">
              {PORTFOLIO_PROFILE.contact.description}
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.contact.email}`}
                className="flex items-center justify-between border border-[#171717]/12 bg-[#FFFFFF] p-4 transition-colors hover:border-[#D4AF6A]"
              >
                <span className="flex items-center gap-3.5 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF6A]/45 bg-[#F5F1E8] text-[#A67C37]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#A67C37]">
                      Email
                    </span>
                    <span className="block truncate text-sm font-medium text-[#171717]">
                      {PORTFOLIO_PROFILE.contact.email}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A67C37]" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#171717]/12 bg-[#FFFFFF] p-4 transition-colors hover:border-[#D4AF6A]"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF6A]/45 bg-[#F5F1E8] text-[#A67C37]">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#A67C37]">
                      LinkedIn
                    </span>
                    <span className="block text-sm font-medium text-[#171717]">
                      linkedin.com/in/puspendu-ghosh-11a273251
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A67C37]" aria-hidden="true" />
              </a>

              <a
                href={PORTFOLIO_PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between border border-[#171717]/12 bg-[#FFFFFF] p-4 transition-colors hover:border-[#D4AF6A]"
              >
                <span className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D4AF6A]/45 bg-[#F5F1E8] text-[#A67C37]">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#A67C37]">
                      GitHub
                    </span>
                    <span className="block text-sm font-medium text-[#171717]">
                      github.com/PuspenduGitHub
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A67C37]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#171717]/12 bg-[#FFFFFF] p-7 sm:p-9"
            >
              <h3 className="font-serif text-2xl font-semibold text-[#171717]">
                Send a Direct Message
              </h3>
              <p className="mt-1.5 text-sm text-[#171717]/65">
                Complete the fields below to open a pre-addressed email draft directly to Puspendu Ghosh.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="mt-2 min-h-[44px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs font-medium text-[#991B1B]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@company.com"
                    className="mt-2 min-h-[44px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#D4AF6A] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs font-medium text-[#991B1B]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Opportunity, collaboration, or inquiry"
                  className="mt-2 min-h-[44px] w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#D4AF6A] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs font-medium text-[#991B1B]" role="alert">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#171717]/80"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="mt-2 w-full border border-[#171717]/20 bg-[#F5F1E8]/40 px-3.5 py-2.5 text-sm text-[#171717] placeholder:text-[#171717]/40 focus:border-[#D4AF6A] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs font-medium text-[#991B1B]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              {submittedMailto && (
                <div
                  role="status"
                  className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-[#D4AF6A] bg-[#F5F1E8] px-4 py-3 text-xs text-[#171717]"
                >
                  <span className="flex items-center gap-2 font-medium">
                    <CheckCircle2 className="h-4 w-4 text-[#A67C37]" aria-hidden="true" />
                    <span>Email draft prepared for {PORTFOLIO_PROFILE.contact.email}.</span>
                  </span>
                  <a
                    href={submittedMailto}
                    className="font-semibold underline text-[#A67C37] hover:text-[#171717]"
                  >
                    Open Mail App
                  </a>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#171717] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] transition-colors duration-200 hover:bg-[#D4AF6A] hover:text-[#0B0B0B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#171717]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send a Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
