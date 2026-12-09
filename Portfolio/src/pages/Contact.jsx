import React, { useEffect, useRef, useState } from "react";
import { trackEvent } from "../lib/analytics";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from "lucide-react";

const EMAIL_ADDRESS = "shawaizshahid312@gmail.com";

const TOPIC_CHIPS = [
  "Backend & APIs",
  "Full-Stack Role",
  "AI / Mobile Project",
  "General Inquiry",
];

const SOCIAL_CHANNELS = [
  {
    id: "linkedin",
    icon: Linkedin,
    label: "LinkedIn",
    value: "Connect, Communicate, Collaborate",
    href: "https://www.linkedin.com/in/shawaiz-shahid-2695181b5/",
  },
  {
    id: "github",
    icon: Github,
    label: "GitHub",
    value: "Open-Source Projects",
    href: "https://github.com/MadG0blin359/",
  },
];

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const copyTextToClipboardFallback = (text) => {
  try {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand("copy");
    document.body.removeChild(textArea);
    return successful;
  } catch {
    return false;
  }
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState("idle"); // "idle" | "success" | "error"
  const [submitMessage, setSubmitMessage] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copyTimeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleTopicSelect = (topic) => {
    trackEvent("contact_topic_select", { topic });
    setFormData((prev) => ({
      ...prev,
      subject: topic,
    }));

    if (errors.subject) {
      setErrors((prev) => ({
        ...prev,
        subject: "",
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus("idle");
    setSubmitMessage("");

    const formPayload = new FormData();
    formPayload.append("access_key", "d8870983-3f7c-4198-b7db-c20bf75fad3a");
    formPayload.append("name", formData.name);
    formPayload.append("email", formData.email);
    formPayload.append("subject", formData.subject);
    formPayload.append("message", formData.message);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formPayload,
      });

      const data = await response.json();

      if (data.success) {
        trackEvent("contact_form_submit", {
          status: "success",
          topic: formData.subject,
        });
        setSubmitStatus("success");
        setSubmitMessage("Thank you! Your message has been sent successfully.");
        setFormData(INITIAL_FORM);
      } else {
        trackEvent("contact_form_submit", {
          status: "error",
          topic: formData.subject,
        });
        setSubmitStatus("error");
        setSubmitMessage(
          data.message || "Something went wrong. Please try again.",
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      trackEvent("contact_form_submit", {
        status: "error",
        topic: formData.subject,
      });
      setSubmitStatus("error");
      setSubmitMessage("Something went wrong. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    if (isCopied) return;

    let copied = false;
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(EMAIL_ADDRESS);
        copied = true;
      } catch {
        copied = copyTextToClipboardFallback(EMAIL_ADDRESS);
      }
    } else {
      copied = copyTextToClipboardFallback(EMAIL_ADDRESS);
    }

    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }

    if (copied) {
      trackEvent("contact_email_copy", { section: "contact" });
      setCopyError(false);
      setIsCopied(true);
      copyTimeoutRef.current = setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } else {
      setCopyError(true);
      copyTimeoutRef.current = setTimeout(() => {
        setCopyError(false);
      }, 3000);
    }
  };

  const inputBaseClass =
    "w-full px-4 py-3 rounded-xl bg-background/70 border text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/45 focus:border-primary transition-colors";

  return (
    <section id="contact" className="py-24 px-4 relative min-h-dvh z-10">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header (Centered) */}
        <div className="text-center mb-12 md:mb-14">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Get In <span className="text-primary">Touch</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Have a backend architecture, full-stack role, or AI product in mind?
            Reach out directly or compose a message below.
          </p>
        </div>

        {/* 12-Column Communication Hub */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Rail: Direct Channels & Availability */}
          <aside className="lg:col-span-5 space-y-5 text-left">
            {/* Availability & Timezone Card */}
            <div className="relative overflow-hidden rounded-2xl bg-card/75 backdrop-blur-md border border-border/80 p-6 text-left shadow-[0_12px_40px_rgba(0,0,0,0.18)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 -right-14 h-36 w-36 rounded-full bg-primary/15 blur-2xl"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  Available for Opportunities
                </span>

                <h3 className="text-lg sm:text-xl font-bold text-foreground mt-4 leading-snug">
                  Open to engineering collaborations
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-2">
                  Available for backend systems, full-stack product roles, and
                  AI or mobile engineering projects with distributed teams.
                </p>

                <div className="mt-5 pt-4 border-t border-border/70 space-y-2.5 text-sm">
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <MapPin size={15} className="text-primary shrink-0" />
                    <span>Hyderabad, Pakistan • Remote Worldwide</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-muted-foreground">
                    <Clock size={15} className="text-primary shrink-0" />
                    <span className="font-mono text-xs sm:text-sm text-foreground/90">
                      PKT (UTC+5) · Remote Worldwide
                    </span>
                  </div>
                </div>

                <div className="mt-5">
                  <a
                    href="/Resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("resume_open", { section: "contact" })
                    }
                    className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-full border border-primary/60 text-primary text-sm font-medium transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_14px_rgba(139,92,246,0.4)] active:scale-95"
                  >
                    <FileText size={16} />
                    <span>Open Resume</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Channel Cards */}
            <div className="space-y-3.5 text-left">
              {/* Email Card: Independent Copy & Mail Actions */}
              <div className="rounded-2xl bg-card/75 backdrop-blur-md border border-border/80 hover:border-primary/40 p-4 sm:p-5 text-left transition-colors duration-200">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary shrink-0">
                    <Mail size={19} />
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <p className="text-sm font-semibold text-foreground">
                      Email
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground break-all mt-0.5 font-mono">
                      {EMAIL_ADDRESS}
                    </p>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border/60 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={
                      isCopied ? "Email address copied" : "Copy email address"
                    }
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isCopied
                        ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-400"
                        : "bg-background/70 border-border hover:border-primary/50 hover:text-primary text-foreground"
                    }`}
                  >
                    {isCopied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{isCopied ? "Copied" : "Copy Email"}</span>
                  </button>

                  <a
                    href={`mailto:${EMAIL_ADDRESS}`}
                    onClick={() =>
                      trackEvent("contact_channel_click", {
                        channel: "email_mailto",
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium bg-primary/10 border border-primary/25 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <Mail size={14} />
                    <span>Mail</span>
                    <ArrowUpRight size={13} />
                  </a>

                  {copyError && (
                    <span className="text-xs text-rose-400">
                      Clipboard unavailable — use Mail or select address.
                    </span>
                  )}
                </div>
              </div>

              {/* LinkedIn & GitHub External Cards */}
              {SOCIAL_CHANNELS.map((channel) => {
                const ChannelIcon = channel.icon;
                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEvent("contact_channel_click", {
                        channel: channel.id,
                      })
                    }
                    className="group flex items-center justify-between gap-4 rounded-2xl bg-card/75 backdrop-blur-md border border-border/80 hover:border-primary/45 hover:bg-card/90 p-4 sm:p-5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary group-hover:bg-primary/20 transition-colors shrink-0">
                        <ChannelIcon size={19} />
                      </div>
                      <div className="min-w-0 text-left">
                        <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {channel.label}
                        </p>
                        <p className="text-xs sm:text-sm text-muted-foreground truncate mt-0.5">
                          {channel.value}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                    />
                  </a>
                );
              })}
            </div>
          </aside>

          {/* Right Stage: Interactive Message Composer */}
          <div className="lg:col-span-7 rounded-2xl bg-card/80 backdrop-blur-md border border-border/80 p-5 sm:p-7 md:p-8 text-left shadow-[0_12px_40px_rgba(0,0,0,0.2)]">
            <div className="pb-5 mb-6 border-b border-border/70 flex flex-wrap items-center justify-between gap-3 text-left">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-primary/15 border border-primary/25 text-primary shrink-0">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground">
                    Send a Message
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    Direct delivery to my inbox
                  </p>
                </div>
              </div>

              <span className="text-xs font-medium px-3 py-1 rounded-full bg-background/70 border border-border text-muted-foreground">
                Typically replies within 24h
              </span>
            </div>

            {/* Quick Inquiry Topic Chips */}
            <div className="mb-6 text-left">
              <p className="text-xs font-medium text-muted-foreground mb-2.5">
                Quick topic
              </p>
              <div className="flex flex-wrap gap-2">
                {TOPIC_CHIPS.map((topic) => {
                  const isSelected = formData.subject === topic;
                  return (
                    <button
                      key={topic}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleTopicSelect(topic)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                        isSelected
                          ? "bg-primary/15 border-primary text-primary shadow-[0_0_16px_rgba(139,92,246,0.2)]"
                          : "bg-background/60 border-border/90 text-muted-foreground hover:text-foreground hover:border-primary/40"
                      }`}
                    >
                      {topic}
                    </button>
                  );
                })}
              </div>
            </div>

            <form
              noValidate
              autoComplete="off"
              onSubmit={handleSubmit}
              className="space-y-5 text-left"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-left text-sm font-medium text-foreground mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    autoComplete="off"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`${inputBaseClass} text-left ${
                      errors.name ? "border-rose-500/80" : "border-border"
                    }`}
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-rose-400 text-xs mt-1.5 text-left"
                    >
                      <AlertCircle size={13} className="shrink-0" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-left text-sm font-medium text-foreground mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    autoComplete="off"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`${inputBaseClass} text-left ${
                      errors.email ? "border-rose-500/80" : "border-border"
                    }`}
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="flex items-center gap-1.5 text-rose-400 text-xs mt-1.5 text-left"
                    >
                      <AlertCircle size={13} className="shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-left text-sm font-medium text-foreground mb-2"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "subject-error" : undefined}
                  value={formData.subject}
                  onChange={handleInputChange}
                  className={`${inputBaseClass} text-left ${
                    errors.subject ? "border-rose-500/80" : "border-border"
                  }`}
                  placeholder="Select a topic above or enter a subject"
                />
                {errors.subject && (
                  <p
                    id="subject-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-rose-400 text-xs mt-1.5 text-left"
                  >
                    <AlertCircle size={13} className="shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <label
                    htmlFor="message"
                    className="block text-left text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <span className="text-xs font-mono text-muted-foreground">
                    {formData.message.length} chars
                  </span>
                </div>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  value={formData.message}
                  onChange={handleInputChange}
                  className={`${inputBaseClass} text-left resize-y min-h-[132px] ${
                    errors.message ? "border-rose-500/80" : "border-border"
                  }`}
                  placeholder="Tell me about your project, role, or timeline..."
                />
                {errors.message && (
                  <p
                    id="message-error"
                    role="alert"
                    className="flex items-center gap-1.5 text-rose-400 text-xs mt-1.5 text-left"
                  >
                    <AlertCircle size={13} className="shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cosmic-button py-3 flex items-center justify-center gap-2.5 text-sm sm:text-base disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={17} className="animate-spin" />
                    <span>Sending message...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {submitMessage && (
                <div
                  role={submitStatus === "error" ? "alert" : "status"}
                  className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm text-left ${
                    submitStatus === "success"
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      : "bg-rose-500/10 border-rose-500/30 text-rose-400"
                  }`}
                >
                  {submitStatus === "success" ? (
                    <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle size={18} className="shrink-0 mt-0.5" />
                  )}
                  <span>{submitMessage}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
