import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

export const SIGNUP_ENTRY = "guma-os";

/**
 * Build the signup URL used by CTAs and code-triggered flows.
 * Example: signupUrl({ source: "pricing", plan: "growth" })
 */
export function signupUrl({ entry = SIGNUP_ENTRY, source, plan } = {}) {
  const params = new URLSearchParams({ entry });
  if (source) params.set("source", source);
  if (plan) params.set("plan", plan);
  return `/signup?${params.toString()}`;
}

/**
 * Imperative trigger for non-component code. This performs a normal navigation,
 * so authentication, query parameters and Base44 OAuth all behave like a CTA click.
 */
export function openSignup(options = {}) {
  if (typeof window === "undefined") return;
  window.location.assign(signupUrl(options));
}

/**
 * SPA-safe trigger for React components.
 */
export function useSignup() {
  const navigate = useNavigate();
  return useCallback((options = {}) => navigate(signupUrl(options)), [navigate]);
}
