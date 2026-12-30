import React, {useEffect, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  Copy,
  Mail,
  Send,
  X,
} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {ENQUIRY_CATEGORIES, JAS_LOGO_PATH} from '../data/defaultContent';
import {EnquiryRecord} from '../types/portfolio';

interface QuickFormErrors {
  name?: string;
  email?: string;
  natureOfEnquiry?: string;
  message?: string;
}

export function QuickContactModal() {
  const {
    data,
    quickContactOpen,
    closeQuickContact,
    prefilledEnquiryType,
    saveEnquiryRecord,
    navigate,
  } = usePortfolio();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [natureOfEnquiry, setNatureOfEnquiry] = useState(
    prefilledEnquiryType || ENQUIRY_CATEGORIES[0],
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<QuickFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<{
    mode: 'webhook-dispatched' | 'integration-pending' | 'webhook-error';
    record?: EnquiryRecord;
    errorDetail?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync prefilled enquiry category when modal opens
  useEffect(() => {
    if (quickContactOpen) {
      setNatureOfEnquiry(prefilledEnquiryType || ENQUIRY_CATEGORIES[0]);
      setErrors({});
      setNotice(null);
      setCopied(false);
    }
  }, [quickContactOpen, prefilledEnquiryType]);

  // Lock background scrolling and bind Escape key while open
  useEffect(() => {
    if (!quickContactOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeQuickContact();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [quickContactOpen, closeQuickContact]);

  const validate = (): QuickFormErrors => {
    const next: QuickFormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!natureOfEnquiry.trim()) {
      next.natureOfEnquiry = 'Please select an inquiry type.';
    }
    if (!message.trim() || message.trim().length < 15) {
      next.message =
        'Please share a short summary of your inquiry (at least 15 characters).';
    }
    return next;
  };

  const formatSummary = (rec: EnquiryRecord) =>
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
    setNotice(null);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    const record: EnquiryRecord = {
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
          body: JSON.stringify(record),
        });
        if (!res.ok) {
          throw new Error(`Endpoint returned status ${res.status}`);
        }
        const dispatched: EnquiryRecord = {
          ...record,
          deliveryState: 'webhook-dispatched',
        };
        saveEnquiryRecord(dispatched);
        setNotice({mode: 'webhook-dispatched', record: dispatched});
        setName('');
        setEmail('');
        setOrganisation('');
        setMessage('');
      } catch (err) {
        saveEnquiryRecord(record);
        setNotice({
          mode: 'webhook-error',
          record,
          errorDetail:
            err instanceof Error
              ? err.message
              : 'Unable to reach the configured submission endpoint.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    saveEnquiryRecord(record);
    setNotice({mode: 'integration-pending', record});
    setSubmitting(false);
  };

  const handleCopy = async (rec: EnquiryRecord) => {
    try {
      await navigator.clipboard.writeText(formatSummary(rec));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleGoToFullContact = () => {
    closeQuickContact();
    navigate('/contact', {enquiryType: natureOfEnquiry});
  };

  return (
    <AnimatePresence>
      {quickContactOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-contact-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.18}}
            onClick={closeQuickContact}
            aria-hidden="true"
            className="fixed inset-0 bg-[#050A14]/70 backdrop-blur-xs"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{opacity: 0, y: 18, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 12, scale: 0.98}}
            transition={{type: 'spring', stiffness: 320, damping: 28}}
            className="relative z-10 flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#0B1221] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] px-6 py-5">
              <div className="flex items-center gap-3.5">
                <img
                  src={JAS_LOGO_PATH}
                  alt="JAS emblem"
                  referrerPolicy="no-referrer"
                  className="h-10 w-10 rounded-lg object-cover border border-[#1E293B]/60 shrink-0"
                />
                <div>
                  <h2
                    id="quick-contact-title"
                    className="font-display text-lg font-bold text-[#0B1221] dark:text-[#F8FAFC] leading-tight"
                  >
                    Quick Client Inquiry
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {data.profile.fullName} ({data.profile.brandName}) ·{' '}
                    {data.profile.tagline}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeQuickContact}
                aria-label="Close quick inquiry dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E] transition-colors shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              <form
                id="quick-contact-form"
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="qc-name"
                      className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
                    >
                      Name <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="qc-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC] placeholder:text-[#94A3B8]"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="qc-email"
                      className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
                    >
                      Email <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="qc-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@organisation.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC] placeholder:text-[#94A3B8]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="qc-org"
                      className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
                    >
                      Organisation
                    </label>
                    <input
                      id="qc-org"
                      type="text"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="Company, school, or startup"
                      className="mt-1.5 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC] placeholder:text-[#94A3B8]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="qc-nature"
                      className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
                    >
                      Nature of Inquiry{' '}
                      <span className="text-[#DC2626]">*</span>
                    </label>
                    <select
                      id="qc-nature"
                      value={natureOfEnquiry}
                      onChange={(e) => setNatureOfEnquiry(e.target.value)}
                      className="mt-1.5 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC]"
                    >
                      {ENQUIRY_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="qc-message"
                    className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]"
                  >
                    How can we work together?{' '}
                    <span className="text-[#DC2626]">*</span>
                  </label>
                  <textarea
                    id="qc-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your idea, challenge, timeline, or collaboration goal..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-1.5 block w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#070D1A] px-3.5 py-2.5 text-sm text-[#0B1221] dark:text-[#F8FAFC] placeholder:text-[#94A3B8]"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                      {errors.message}
                    </p>
                  )}
                </div>
              </form>

              {/* Transparent Submission Status */}
              {notice && (
                <div
                  role="status"
                  className={`rounded-xl border p-4 text-xs leading-relaxed ${
                    notice.mode === 'webhook-dispatched'
                      ? 'border-[#0F766E]/40 bg-[#F0FDFA] dark:bg-[#0A1F24] text-[#115E59] dark:text-[#99F6E4]'
                      : 'border-[#D97706]/40 bg-[#FFFBEB] dark:bg-[#1F1A0F] text-[#92400E] dark:text-[#FDE68A]'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {notice.mode === 'webhook-dispatched' ? (
                      <Check className="h-4 w-4 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-2.5">
                      {notice.mode === 'webhook-dispatched' ? (
                        <p className="font-semibold">
                          Inquiry delivered to your configured endpoint and saved locally.
                        </p>
                      ) : notice.mode === 'webhook-error' ? (
                        <p className="font-semibold">
                          Endpoint unreachable ({notice.errorDetail}) — saved locally instead.
                        </p>
                      ) : (
                        <>
                          <p className="font-semibold">
                            Email service not yet configured — inquiry saved locally (not yet emailed).
                          </p>
                          <p className="opacity-90">
                            No false email-sent confirmation is displayed. Connect a webhook or Supabase Edge Function in the Content Manager, or copy your formatted inquiry below.
                          </p>
                        </>
                      )}

                      {notice.record && (
                        <div className="flex flex-wrap gap-2 pt-0.5">
                          <button
                            type="button"
                            onClick={() => handleCopy(notice.record!)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 bg-white/75 dark:bg-black/25 px-3 py-1.5 text-xs font-medium hover:bg-white dark:hover:bg-black/40 transition-colors"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>Copy inquiry</span>
                              </>
                            )}
                          </button>

                          {data.contact.professionalEmail && (
                            <a
                              href={`mailto:${data.contact.professionalEmail}?subject=${encodeURIComponent(
                                `[JAS Quick Inquiry] ${notice.record.natureOfEnquiry}`,
                              )}&body=${encodeURIComponent(
                                formatSummary(notice.record),
                              )}`}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-current/25 bg-white/75 dark:bg-black/25 px-3 py-1.5 text-xs font-medium hover:bg-white dark:hover:bg-black/40 transition-colors"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Open email app</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Action Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] px-6 py-4">
              <button
                type="button"
                onClick={handleGoToFullContact}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap"
              >
                <span>Open full Contact page</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={closeQuickContact}
                  className="rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] px-4 py-2 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E] transition-colors whitespace-nowrap"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="quick-contact-form"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-5 py-2 text-xs font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] disabled:opacity-60 transition-colors whitespace-nowrap"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{submitting ? 'Sending...' : 'Send Inquiry'}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
