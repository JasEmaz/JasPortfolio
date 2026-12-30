import React, {useEffect, useState} from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Mail,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {ENQUIRY_CATEGORIES} from '../data/defaultContent';
import {EnquiryRecord} from '../types/portfolio';

interface FormErrors {
  name?: string;
  email?: string;
  natureOfEnquiry?: string;
  message?: string;
}

export function ContactPage() {
  const {
    data,
    prefilledEnquiryType,
    saveEnquiryRecord,
    enquiries,
    setCmsOpen,
  } = usePortfolio();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [natureOfEnquiry, setNatureOfEnquiry] = useState(
    prefilledEnquiryType || ENQUIRY_CATEGORIES[0],
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionNotice, setSubmissionNotice] = useState<{
    mode: 'webhook-dispatched' | 'integration-pending' | 'webhook-error';
    record?: EnquiryRecord;
    errorDetail?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefilledEnquiryType) {
      setNatureOfEnquiry(prefilledEnquiryType);
    }
  }, [prefilledEnquiryType]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!natureOfEnquiry.trim()) {
      next.natureOfEnquiry = 'Please choose the nature of your enquiry.';
    }
    if (!message.trim() || message.trim().length < 20) {
      next.message =
        'Please share a brief overview of your enquiry (at least 20 characters).';
    }
    return next;
  };

  const formatEnquirySummary = (rec: EnquiryRecord) =>
    [
      `Name: ${rec.name}`,
      `Email: ${rec.email}`,
      `Organisation: ${rec.organisation || 'Not specified'}`,
      `Nature of Enquiry: ${rec.natureOfEnquiry}`,
      `Submitted: ${new Date(rec.createdAt).toLocaleString()}`,
      '',
      rec.message,
    ].join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionNotice(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const baseRecord: EnquiryRecord = {
      id: `enq_${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      organisation: organisation.trim(),
      natureOfEnquiry,
      message: message.trim(),
      createdAt: new Date().toISOString(),
      deliveryState: 'saved-locally-integration-pending',
    };

    const webhook = data.contact.webhookEndpoint.trim();

    if (webhook) {
      try {
        const res = await fetch(webhook, {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(baseRecord),
        });
        if (!res.ok) {
          throw new Error(`Endpoint responded with status ${res.status}`);
        }
        const dispatched: EnquiryRecord = {
          ...baseRecord,
          deliveryState: 'webhook-dispatched',
        };
        saveEnquiryRecord(dispatched);
        setSubmissionNotice({mode: 'webhook-dispatched', record: dispatched});
        setName('');
        setEmail('');
        setOrganisation('');
        setMessage('');
      } catch (err) {
        saveEnquiryRecord(baseRecord);
        setSubmissionNotice({
          mode: 'webhook-error',
          record: baseRecord,
          errorDetail:
            err instanceof Error
              ? err.message
              : 'Could not reach the configured submission endpoint.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // No external email/Supabase endpoint configured yet:
    // Transparently save locally and inform the visitor WITHOUT showing a false email-sent success message.
    saveEnquiryRecord(baseRecord);
    setSubmissionNotice({mode: 'integration-pending', record: baseRecord});
    setSubmitting(false);
  };

  const handleCopyRecord = async (rec: EnquiryRecord) => {
    try {
      await navigator.clipboard.writeText(formatEnquirySummary(rec));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const contactSlots = [
    {
      label: 'Professional Email',
      value: data.contact.professionalEmail,
      href: data.contact.professionalEmail
        ? `mailto:${data.contact.professionalEmail}`
        : undefined,
      placeholder: 'Editable placeholder — add real email in Content Manager',
    },
    {
      label: 'WhatsApp',
      value: data.contact.whatsappNumber,
      href: data.contact.whatsappNumber
        ? `https://wa.me/${data.contact.whatsappNumber.replace(/[^\d]/g, '')}`
        : undefined,
      placeholder:
        'Editable placeholder — floating WhatsApp button activates once supplied',
    },
    {
      label: 'LinkedIn',
      value: data.contact.linkedinUrl,
      href: data.contact.linkedinUrl || undefined,
      placeholder: 'Editable placeholder — add confirmed LinkedIn URL',
    },
    {
      label: 'GitHub',
      value: data.contact.githubUrl,
      href: data.contact.githubUrl || undefined,
      placeholder: 'Editable placeholder — add confirmed GitHub URL',
    },
    {
      label: 'Other Professional Platforms',
      value: data.contact.otherPlatforms,
      href: undefined,
      placeholder: 'Editable placeholder — add YouTube, X, portfolio, or studio links',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
          Contact {data.profile.brandName}
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-5xl [text-wrap:balance]">
          Have an idea, challenge, or opportunity in mind?
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          I&apos;m always interested in meaningful conversations, collaborations, and opportunities to build something valuable.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left: Validated Contact Form */}
        <section className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 sm:p-8 space-y-6"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
                >
                  Full Name <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className="mt-2 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC] placeholder:text-[#94A3B8]"
                />
                {errors.name && (
                  <p className="mt-1.5 text-xs text-[#DC2626] dark:text-[#F87171]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
                >
                  Email Address <span className="text-[#DC2626]">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@organisation.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC] placeholder:text-[#94A3B8]"
                />
                {errors.email && (
                  <p className="mt-1.5 text-xs text-[#DC2626] dark:text-[#F87171]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-org"
                  className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
                >
                  Organisation / School / Startup
                </label>
                <input
                  id="contact-org"
                  type="text"
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  placeholder="Optional"
                  className="mt-2 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC] placeholder:text-[#94A3B8]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-nature"
                  className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
                >
                  Nature of Enquiry <span className="text-[#DC2626]">*</span>
                </label>
                <select
                  id="contact-nature"
                  value={natureOfEnquiry}
                  onChange={(e) => setNatureOfEnquiry(e.target.value)}
                  className="mt-2 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC]"
                >
                  {ENQUIRY_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.natureOfEnquiry && (
                  <p className="mt-1.5 text-xs text-[#DC2626] dark:text-[#F87171]">
                    {errors.natureOfEnquiry}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
              >
                Project Context or Message{' '}
                <span className="text-[#DC2626]">*</span>
              </label>
              <textarea
                id="contact-message"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share the problem you are addressing, your goals, expected timeline, or how you would like to collaborate..."
                aria-invalid={Boolean(errors.message)}
                className="mt-2 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC] placeholder:text-[#94A3B8]"
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-[#DC2626] dark:text-[#F87171]">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                {data.contact.webhookEndpoint
                  ? 'Configured to submit directly to your custom endpoint.'
                  : 'Email/Supabase delivery not yet connected — submissions are validated and saved locally with copy/mailto handoff.'}
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-6 py-3 text-sm font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                <Send className="h-4 w-4" />
                <span>{submitting ? 'Processing...' : 'Submit Enquiry'}</span>
              </button>
            </div>
          </form>

          {/* Honest Submission Status Feedback (Never a False Email-Sent Message) */}
          {submissionNotice && (
            <div
              role="status"
              className={`mt-6 rounded-2xl border p-6 ${
                submissionNotice.mode === 'webhook-dispatched'
                  ? 'border-[#0F766E]/40 bg-[#F0FDFA] dark:bg-[#0A1F24] text-[#115E59] dark:text-[#99F6E4]'
                  : 'border-[#D97706]/40 bg-[#FFFBEB] dark:bg-[#1F1A0F] text-[#92400E] dark:text-[#FDE68A]'
              }`}
            >
              <div className="flex items-start gap-3">
                {submissionNotice.mode === 'webhook-dispatched' ? (
                  <Check className="h-5 w-5 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
                )}

                <div className="space-y-3 text-sm">
                  {submissionNotice.mode === 'webhook-dispatched' ? (
                    <>
                      <p className="font-semibold">
                        Enquiry sent to your configured endpoint.
                      </p>
                      <p className="text-xs opacity-90">
                        Your enquiry was validated and delivered to the configured webhook URL, and a local copy has been logged below.
                      </p>
                    </>
                  ) : submissionNotice.mode === 'webhook-error' ? (
                    <>
                      <p className="font-semibold">
                        Delivery endpoint unreachable — saved locally instead.
                      </p>
                      <p className="text-xs opacity-90">
                        {submissionNotice.errorDetail} Your validated message was preserved locally so nothing is lost.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-semibold">
                        Email delivery service not yet configured — enquiry saved locally (not yet emailed).
                      </p>
                      <p className="text-xs leading-relaxed opacity-95">
                        To keep this site completely honest, no false &ldquo;email sent&rdquo; confirmation is shown. Connect a Supabase Edge Function, Formspree, or Resend endpoint inside the Content Manager to enable automatic email delivery. Meanwhile, you can copy your formatted enquiry below.
                      </p>
                    </>
                  )}

                  {submissionNotice.record && (
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyRecord(submissionNotice.record!)
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 bg-white/70 dark:bg-black/25 px-3.5 py-2 text-xs font-medium hover:bg-white dark:hover:bg-black/40 transition-colors"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied enquiry summary</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy formatted enquiry</span>
                          </>
                        )}
                      </button>

                      {data.contact.professionalEmail && (
                        <a
                          href={`mailto:${data.contact.professionalEmail}?subject=${encodeURIComponent(
                            `[JAS Portfolio Enquiry] ${submissionNotice.record.natureOfEnquiry}`,
                          )}&body=${encodeURIComponent(
                            formatEnquirySummary(submissionNotice.record),
                          )}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 bg-white/70 dark:bg-black/25 px-3.5 py-2 text-xs font-medium hover:bg-white dark:hover:bg-black/40 transition-colors"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Open in email app</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Local Submission Log for Site Owner Testing */}
          {enquiries.length > 0 && (
            <div className="mt-8 rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#F7F6F2] dark:bg-[#0B1221] p-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                  Locally Recorded Enquiries ({enquiries.length})
                </h2>
                <span className="font-mono text-[11px] text-[#64748B]">
                  Browser storage preview
                </span>
              </div>
              <div className="mt-4 divide-y divide-[#E5E3DB] dark:divide-[#1E293B]">
                {enquiries.slice(0, 3).map((item) => (
                  <div key={item.id} className="py-3 text-xs space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                        {item.name} · {item.natureOfEnquiry}
                      </span>
                      <span className="font-mono text-[11px] text-[#64748B]">
                        {item.deliveryState === 'webhook-dispatched'
                          ? 'Dispatched'
                          : 'Pending email integration'}
                      </span>
                    </div>
                    <p className="text-[#475569] dark:text-[#94A3B8] line-clamp-2">
                      {item.message}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Right: Direct Contact Details & Editable Placeholders */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                Direct Channels
              </h2>
              <button
                type="button"
                onClick={() => setCmsOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Update details</span>
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {data.contact.locationLabel}
            </p>

            <div className="mt-6 divide-y divide-[#E5E3DB] dark:divide-[#1E293B] border-t border-[#E5E3DB] dark:border-[#1E293B]">
              {contactSlots.map((slot) => (
                <div key={slot.label} className="py-4">
                  <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {slot.label}
                  </p>
                  {slot.value ? (
                    slot.href ? (
                      <a
                        href={slot.href}
                        target={slot.href.startsWith('http') ? '_blank' : undefined}
                        rel={slot.href.startsWith('http') ? 'noreferrer' : undefined}
                        className="mt-1 block text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline break-all"
                      >
                        {slot.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-[#0B1221] dark:text-[#F8FAFC]">
                        {slot.value}
                      </p>
                    )
                  ) : (
                    <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      {slot.placeholder}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Integration Blueprint Note */}
          <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#F7F6F2] dark:bg-[#0B1221] p-6">
            <h3 className="font-display text-base font-bold text-[#0B1221] dark:text-[#F8FAFC]">
              Backend &amp; Supabase Integration Ready
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              When you are ready to connect live email notifications or a Supabase `contact_enquiries` table with Row Level Security, add your secure webhook or Edge Function URL under Contact Settings in the Content Manager. No private keys are ever stored in frontend code.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
