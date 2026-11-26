"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import emailjs from "@emailjs/browser";
import { contactFormSchema, type ContactFormData } from "@/lib/validation";
import { trackContactFormSubmit } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import { AlertCircle, Send, CheckCircle2, RefreshCw } from "lucide-react";

export const ContactForm: React.FC = () => {
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setErrorMessage("");
    try {
      const serviceId =
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_vcjdk8p";
      const templateId =
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_b5sronn";
      const publicKey =
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "MJcHThP6GLgCLnrdj";

      const templateParams = {
        from_name: data.fullName,
        reply_to: data.email,
        from_email: data.email,
        subject: data.subject,
        message: data.message,
        to_name: "CreativeZefa Studio",
      };

      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        { publicKey }
      );

      if (response.status === 200) {
        trackContactFormSubmit(data.subject);
        setSubmissionStatus("success");
        reset();
      } else {
        throw new Error(`EmailJS responded with status: ${response.status}`);
      }
    } catch (err: unknown) {
      console.error("EmailJS submission error:", err);
      setSubmissionStatus("error");
      let message =
        "Failed to send message. Please try again or reach out directly to hello@creativezefa.art";
      if (err instanceof Error) {
        message = err.message;
      } else if (
        typeof err === "object" &&
        err !== null &&
        "text" in err &&
        typeof (err as { text?: unknown }).text === "string"
      ) {
        const status =
          "status" in err && typeof (err as { status?: unknown }).status === "number"
            ? ` (Status ${(err as { status: number }).status})`
            : "";
        message = `${(err as { text: string }).text}${status}`;
      }
      setErrorMessage(message);
    }
  };

  if (submissionStatus === "success") {
    return (
      <div className="p-7 sm:p-8 rounded-2xl bg-card border border-[#3C9E61]/40 space-y-4 shadow-lg text-center sm:text-left">
        <div className="flex flex-col sm:flex-row items-center gap-3 text-[#3C9E61]">
          <div className="w-12 h-12 rounded-full bg-[#3C9E61]/15 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">
              Message Sent Successfully!
            </h3>
            <p className="text-xs text-[#3C9E61]">
              We have received your email via EmailJS
            </p>
          </div>
        </div>
        <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
          Thank you for reaching out to CreativeZefa. Your inquiry has been dispatched directly to our studio inbox. Our creative director and production team will review your message and reply within 12–24 hours.
        </p>
        <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSubmissionStatus("idle")}
          >
            <span>Send Another Message</span>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {submissionStatus === "error" && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-400 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold text-white">Error Sending Message</p>
            <p className="text-xs text-red-300/90 mt-0.5">{errorMessage}</p>
          </div>
          <button
            type="button"
            onClick={() => setSubmissionStatus("idle")}
            className="text-xs underline hover:text-white"
          >
            Retry
          </button>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-white mb-2">
          Full Name *
        </label>
        <input
          type="text"
          placeholder="e.g. Alexander Vance"
          {...register("fullName")}
          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-[#3C9E61] focus:border-[#3C9E61] transition-colors"
        />
        {errors.fullName && (
          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.fullName.message}</span>
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-white mb-2">
          Email Address *
        </label>
        <input
          type="email"
          placeholder="name@company.com"
          {...register("email")}
          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-[#3C9E61] focus:border-[#3C9E61] transition-colors"
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.email.message}</span>
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-white mb-2">
          Subject *
        </label>
        <input
          type="text"
          placeholder="Brief description of your project or inquiry"
          {...register("subject")}
          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-[#3C9E61] focus:border-[#3C9E61] transition-colors"
        />
        {errors.subject && (
          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.subject.message}</span>
          </p>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold text-white mb-2">
          Message *
        </label>
        <textarea
          rows={5}
          placeholder="Tell us about your requirements, project timelines, or technical specifications..."
          {...register("message")}
          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-[#3C9E61] focus:border-[#3C9E61] transition-colors"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.message.message}</span>
          </p>
        )}
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          variant="accent"
          size="lg"
          isLoading={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              <span>Send Inquiry</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
};
