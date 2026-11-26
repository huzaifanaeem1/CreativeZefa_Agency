// Google Analytics 4 (GA4) Client Integration & Event Tracking

export const GA_TRACKING_ID = process.env.NEXT_PUBLIC_GA_ID || "";

// Declare gtag on the global window object for TypeScript
declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

// Log page views
export const pageview = (url: string) => {
  if (typeof window !== "undefined" && window.gtag && GA_TRACKING_ID) {
    window.gtag("config", GA_TRACKING_ID, {
      page_path: url,
    });
  }
};

// Generic event tracking helper
export const trackEvent = (
  action: string,
  params: Record<string, string | number | boolean | undefined> = {}
) => {
  if (typeof window !== "undefined" && window.gtag && GA_TRACKING_ID) {
    window.gtag("event", action, params);
  } else {
    // Development fallback logger
    if (process.env.NODE_ENV === "development") {
      console.debug(`[GA4 Event - ${action}]:`, params);
    }
  }
};

// High-value agency conversion event: Contact Form Submission
export const trackContactFormSubmit = (subject?: string) => {
  trackEvent("contact_form_submit", {
    event_category: "Lead Generation",
    event_label: subject || "General Contact Inquiry",
  });
};

// High-value agency conversion event: Project Quote Request
export const trackQuoteRequestSubmit = (service?: string, budget?: string) => {
  trackEvent("quote_request_submit", {
    event_category: "Conversion",
    event_label: service || "Unspecified Service",
    budget_range: budget || "Not Disclosed",
  });
};

// Agency engagement event: Primary CTA Clicks
export const trackCtaClick = (ctaName: string, destination: string) => {
  trackEvent("cta_click", {
    event_category: "Engagement",
    cta_name: ctaName,
    destination_url: destination,
  });
};
