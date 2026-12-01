import { validateEstimate } from "./estimate-validation.ts";
import type { EstimateValues } from "./estimate-validation.ts";

export const inquiryFormName = "springwood-estimate";
export const honeypotName = "bot-field";
export type InquiryMode = "local" | "staging" | "production";
export type SubmitInquiry = (values: EstimateValues, honeypot: string) => Promise<void>;

// Explicit allowlist: no browser metadata, files or extra form values enter the payload.
export const inquiryFields = ["name", "company", "email", "phone", "projectName", "municipality", "projectType", "timeline", "details"] as const;

export function encodeInquiry(values: EstimateValues, honeypot: string) {
  const body = new URLSearchParams({ "form-name": inquiryFormName, [honeypotName]: honeypot });
  for (const key of inquiryFields) body.set(key, values[key].trim());
  return body;
}

export function createInquiryTransport(
  mode: InquiryMode,
  { request = globalThis.fetch, timeoutMs = 10000, simulationMs = 450 }: {
    request?: typeof fetch;
    timeoutMs?: number;
    simulationMs?: number;
  } = {},
): SubmitInquiry {
  let pending = false;
  return async (values, honeypot) => {
    if (pending) throw new Error("A submission is already in progress.");
    if (Object.keys(validateEstimate(values)).length || honeypot) throw new Error("Check your inquiry details.");
    pending = true;
    try {
      if (mode === "local") {
        await new Promise<void>((resolve) => setTimeout(resolve, simulationMs));
        return;
      }
      const controller = new AbortController();
      let timer: ReturnType<typeof setTimeout> | undefined;
      try {
        const timeout = new Promise<never>((_, reject) => {
          timer = setTimeout(() => {
            controller.abort();
            reject(new Error("The request timed out."));
          }, timeoutMs);
        });
        const response = await Promise.race([
          request("/", {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: encodeInquiry(values, honeypot).toString(),
            signal: controller.signal,
            credentials: "same-origin",
          }),
          timeout,
        ]);
        if (!response.ok) throw new Error("The endpoint did not accept the inquiry.");
      } catch {
        // Do not surface response bodies, input values or network diagnostics to visitors/logs.
        throw new Error("Unable to confirm submission. Your details are still here; please try again.");
      } finally {
        clearTimeout(timer);
      }
    } finally {
      pending = false;
    }
  };
}
