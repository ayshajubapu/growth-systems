export type TrackingEventName =
  | "whatsapp_click"
  | "phone_click"
  | "audit_request"
  | "form_submit"
  | "package_enquiry"
  | "case_study_view";

export type TrackingParams = {
  page: string;
  service: string;
  label?: string;
};

const LANDING_KEY = "sp_origin_landing_page";
const SERVICE_KEY = "sp_origin_service";

export function captureOriginContext(pathname: string, service = "general"): void {
  if (typeof window === "undefined") return;
  try {
    if (!sessionStorage.getItem(LANDING_KEY)) {
      sessionStorage.setItem(LANDING_KEY, pathname || "/");
      sessionStorage.setItem(SERVICE_KEY, service);
    }
  } catch {
    // Ignore storage errors in private browsing
  }
}

export function getOriginContext(): { landing_page: string; origin_service: string } {
  if (typeof window === "undefined") {
    return { landing_page: "/", origin_service: "general" };
  }
  try {
    return {
      landing_page: sessionStorage.getItem(LANDING_KEY) || window.location.pathname || "/",
      origin_service: sessionStorage.getItem(SERVICE_KEY) || "general",
    };
  } catch {
    return { landing_page: "/", origin_service: "general" };
  }
}

export function trackEvent(event: TrackingEventName, params: TrackingParams): void {
  if (typeof window === "undefined") return;
  const origin = getOriginContext();
  const payload = {
    event,
    page: params.page,
    service: params.service,
    landing_page: origin.landing_page,
    origin_service: origin.origin_service,
    ...(params.label ? { label: params.label } : {}),
  };

  const w = window as unknown as {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  };

  if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push(payload);
  } else if (typeof w.gtag === "function") {
    w.gtag("event", event, {
      page: params.page,
      service: params.service,
      landing_page: origin.landing_page,
      origin_service: origin.origin_service,
    });
  }
}
