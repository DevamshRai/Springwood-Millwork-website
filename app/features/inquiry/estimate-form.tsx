import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import { release } from "../../config/release";
import { fieldLimits, projectTypes, validateEstimate } from "./estimate-validation";
import type { EstimateErrors, EstimateValues } from "./estimate-validation";
import { createInquiryTransport, honeypotName, inquiryFormName } from "./estimate-transport";
import type { InquiryMode, SubmitInquiry } from "./estimate-transport";
import "./estimate-form.css";

const emptyEstimate: EstimateValues = {
  name: "",
  email: "",
  company: "",
  projectName: "",
  municipality: "",
  timeline: "",
  projectType: "",
  details: "",
  phone: "",
};

const fields = [
  { key: "name", label: "Name", type: "text", autoComplete: "name", required: true },
  { key: "company", label: "Company", type: "text", autoComplete: "organization", required: true, helper: "Homeowners can enter Homeowner" },
  { key: "email", label: "Email", type: "email", autoComplete: "email", required: true },
  { key: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
  { key: "projectName", label: "Project name", type: "text", required: true },
  { key: "municipality", label: "Project location", type: "text" },
  { key: "projectType", label: "Project type", type: "select", required: true },
  { key: "timeline", label: "Desired timeline / tender closing", type: "text" },
  { key: "details", label: "Brief project description / scope", type: "textarea", required: true },
] as const;

const subscribe = () => () => {};
const isClient = () => true;
const isServer = () => false;

export function EstimateForm({ mode = release.inquiryMode, submitInquiry }: { mode?: InquiryMode; submitInquiry?: SubmitInquiry } = {}) {
  const ready = useSyncExternalStore(subscribe, isClient, isServer);
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(emptyEstimate);
  const [errors, setErrors] = useState<EstimateErrors>({});
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "failure">("idle");
  const [honeypot, setHoneypot] = useState("");
  const pending = useRef(false);
  const accepted = useRef(false);
  const failure = useRef<HTMLParagraphElement>(null);
  const transport = useRef({ mode, submit: createInquiryTransport(mode) });
  const submitLabels = {
    idle: mode === "local" ? "Check estimate details" : "Send estimate inquiry",
    pending: mode === "local" ? "Simulating…" : "Sending…",
    success: mode === "local" ? "Simulation complete" : "Inquiry accepted",
    failure: "Try again",
  };
  if (transport.current.mode !== mode) transport.current = { mode, submit: createInquiryTransport(mode) };

  useEffect(() => {
    const firstInvalid = fields.find(({ key }) => errors[key]);
    if (firstInvalid) {
      form.current?.querySelector<HTMLElement>(`#estimate-${firstInvalid.key}`)?.focus();
    }
  }, [errors]);

  useEffect(() => {
    if (status === "failure") failure.current?.focus();
  }, [status]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || accepted.current) return;
    const nextErrors = validateEstimate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      return;
    }
    if (honeypot) {
      setStatus("failure");
      return;
    }
    pending.current = true;
    setStatus("pending");
    try {
      await (submitInquiry ?? transport.current.submit)(values, honeypot);
      accepted.current = true;
      setStatus("success");
    } catch {
      setStatus("failure");
    } finally {
      pending.current = false;
    }
  }

  return (
    <form ref={form} className="estimate-form" name={inquiryFormName} method="POST" action="/" noValidate autoComplete="off" onSubmit={submit} aria-describedby="estimate-notice">
      <p>Complete the fields marked required.</p>
      <p id="estimate-notice" className="estimate-form__notice">{mode === "local" ? "Local simulation. Use sample information. Nothing is sent or saved." : mode === "staging" ? "Staging test. Use synthetic information only. Live receipt and notification delivery are unverified." : "Include only the contact and project details needed for this inquiry. Do not include sensitive personal information."}</p>
      {!ready && <p>Enable JavaScript to use the estimate form.</p>}
      <input type="hidden" name="form-name" value={inquiryFormName} disabled={!ready || mode === "local"} />
      <fieldset disabled={!ready || status === "pending"} aria-busy={status === "pending"}>
        <div className="estimate-form__honeypot" aria-hidden="true">
          <label htmlFor="estimate-bot-field">Leave this field empty</label>
          <input id="estimate-bot-field" name={honeypotName} tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.currentTarget.value)} />
        </div>
        {fields.map((field) => {
          const { key, label, type } = field;
          const id = `estimate-${key}`;
          const error = errors[key];
          const control = {
            id,
            name: key,
            maxLength: fieldLimits[key],
            value: values[key],
            required: "required" in field,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": ["helper" in field ? `${id}-helper` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined,
            onChange: (event: { currentTarget: { value: string } }) => {
              const value = event.currentTarget.value;
              accepted.current = false;
              setValues((previous) => ({ ...previous, [key]: value }));
              setStatus("idle");
            },
          };

          return (
            <div className={type === "textarea" ? "estimate-form__field estimate-form__field--wide" : "estimate-form__field"} key={key}>
              <label htmlFor={id}>{label} {"required" in field && <span>(required)</span>}</label>
              {type === "select" ? (
                <select {...control}>
                  <option value="">Choose a project type</option>
                  {projectTypes.map((projectType) => (
                    <option key={projectType}>{projectType}</option>
                  ))}
                </select>
              ) : type === "textarea" ? (
                <textarea {...control} rows={5} />
              ) : (
                <input {...control} type={type} autoComplete={"autoComplete" in field ? field.autoComplete : undefined} />
              )}
              {"helper" in field && <p id={`${id}-helper`}>{field.helper}</p>}
              {error && <p id={`${id}-error`} className="estimate-form__error">{error}</p>}
            </div>
          );
        })}
        <button className="button estimate-form__submit" type="submit" disabled={status === "success"}>{submitLabels[status]}</button>
      </fieldset>
      {Object.keys(errors).length > 0 && <p role="alert" className="estimate-form__error">Check the marked fields and try again.</p>}
      {status === "failure" && <p ref={failure} tabIndex={-1} role="alert" className="estimate-form__error">{mode === "local" ? "The simulation could not finish. Nothing was sent or saved. Your details are still here; try again." : "Unable to confirm submission. Your details are still here; please try again. A timed-out request may already have been accepted."}</p>}
      <div className="estimate-form__status" role="status" aria-live="polite" aria-atomic="true">
        {status === "pending" && <p>{mode === "local" ? "Simulating submission. Nothing will be sent or saved." : "Submitting your inquiry. Please wait."}</p>}
        {status === "success" && <p>{mode === "local" ? "Estimate details passed the preview check. Nothing was sent or saved." : "Your inquiry was accepted. Thank you for sharing your project details."}</p>}
      </div>
    </form>
  );
}
