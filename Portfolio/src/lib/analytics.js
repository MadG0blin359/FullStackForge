const GA_MEASUREMENT_ID = "G-QQP5N3LX9F";

/**
 * Initialize Google Analytics 4 in production builds only.
 */
export const initAnalytics = () => {
  if (
    !import.meta.env.PROD ||
    typeof window === "undefined" ||
    typeof document === "undefined"
  ) {
    return;
  }

  if (document.querySelector(`script[data-ga-id="${GA_MEASUREMENT_ID}"]`)) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };

  window.gtag("js", new Date());
  window.gtag("config", GA_MEASUREMENT_ID, { send_page_view: true });

  const script = document.createElement("script");
  script.async = true;
  script.setAttribute("data-ga-id", GA_MEASUREMENT_ID);
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.appendChild(script);
};

/**
 * Track a custom GA4 event in production builds when gtag is available.
 */
export const trackEvent = (eventName, params = {}) => {
  if (
    !import.meta.env.PROD ||
    typeof window === "undefined" ||
    typeof window.gtag !== "function"
  ) {
    return;
  }

  window.gtag("event", eventName, params);
};
