"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { quoteRequestSchema, type QuoteRequestData } from "@/lib/validation";
import { trackQuoteRequestSubmit } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import { navigationData } from "@/data/navigation";
import { AlertCircle, ArrowRight, Info, UploadCloud } from "lucide-react";

export const QuoteRequestForm: React.FC = () => {
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "demo-received">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteRequestData>({
    resolver: zodResolver(quoteRequestSchema),
    defaultValues: {
      fullName: "",
      businessName: "",
      email: "",
      country: "",
      requiredService: "",
      projectBudget: "",
      projectDetails: "",
    },
  });

  const onSubmit = async (data: QuoteRequestData) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    trackQuoteRequestSubmit(data.requiredService, data.projectBudget);
    console.info("Quote request validated locally:", data);
    setSubmissionStatus("demo-received");
    reset();
  };

  if (submissionStatus === "demo-received") {
    return (
      <div className="p-8 sm:p-10 rounded-2xl bg-card border border-border space-y-4">
        <div className="flex items-center gap-2 text-accent">
          <Info className="w-6 h-6 shrink-0" />
          <h3 className="text-lg font-bold text-white">
            Quote Request Validated (Backend Configuration Notice)
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-secondary-text leading-relaxed">
          Your project parameters have been validated through our strict schema. The frontend form is fully ready. The active submission endpoint (e.g. email notification or CRM pipeline webhook) will be linked during backend configuration when official API keys and mailbox routing are confirmed.
        </p>
        <div className="pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setSubmissionStatus("idle")}
          >
            Submit Another Request
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-white mb-2">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="e.g. Jessica Sterling"
            {...register("fullName")}
            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors"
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
            Business / Brand Name
          </label>
          <input
            type="text"
            placeholder="e.g. Sterling Streetwear Co."
            {...register("businessName")}
            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-white mb-2">
            Business Email *
          </label>
          <input
            type="email"
            placeholder="jessica@company.com"
            {...register("email")}
            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors"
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
            Country / Region *
          </label>
          <input
            type="text"
            placeholder="e.g. United States, United Kingdom, etc."
            {...register("country")}
            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors"
          />
          {errors.country && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.country.message}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-xs font-semibold text-white mb-2">
            Required Service *
          </label>
          <select
            {...register("requiredService")}
            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors"
          >
            <option value="">Select a service...</option>
            {navigationData.servicesNav.map((s) => (
              <option key={s.href} value={s.label}>
                {s.label} ({s.category})
              </option>
            ))}
          </select>
          {errors.requiredService && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.requiredService.message}</span>
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-semibold text-white mb-2">
            Project Budget *
          </label>
          <select
            {...register("projectBudget")}
            className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors"
          >
            <option value="">Select approximate budget...</option>
            <option value="under-500">Under $500 (Single artwork / rapid turnaround)</option>
            <option value="500-1500">$500 – $1,500 (Batch graphics / branding suite)</option>
            <option value="1500-5000">$1,500 – $5,000 (Complete collection / store build)</option>
            <option value="5000-plus">$5,000+ (Enterprise production pipeline)</option>
          </select>
          {errors.projectBudget && (
            <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{errors.projectBudget.message}</span>
            </p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-white mb-2">
          Project Details &amp; Specifications *
        </label>
        <textarea
          rows={5}
          placeholder="Please describe your artwork, quantities, target turnarounds, file formats needed, or reference links..."
          {...register("projectDetails")}
          className="w-full px-4 py-3 rounded-lg border border-border bg-background text-white text-sm placeholder:text-secondary-muted focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent transition-colors"
        />
        {errors.projectDetails && (
          <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 shrink-0" />
            <span>{errors.projectDetails.message}</span>
          </p>
        )}
      </div>

      {/* Optional File Upload Notice Box */}
      <div className="p-4 rounded-xl border border-dashed border-border bg-background-secondary flex items-start gap-3">
        <UploadCloud className="w-5 h-5 text-accent shrink-0 mt-0.5" />
        <div>
          <p className="text-xs font-semibold text-white">
            Reference Files &amp; Artwork Assets
          </p>
          <p className="text-[11px] text-secondary-muted mt-0.5">
            You may paste cloud sharing links (Google Drive, Dropbox, WeTransfer) into the project details above. Direct file uploads will be activated once cloud storage buckets are integrated in backend setup.
          </p>
        </div>
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          variant="accent"
          size="lg"
          isLoading={isSubmitting}
          className="w-full sm:w-auto"
        >
          <span>Submit Project Details</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </form>
  );
};
