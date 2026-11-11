import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { FormEvent } from "react";
import { projectTypes, validateEstimate } from "./estimate-validation";
import type { EstimateErrors, EstimateValues } from "./estimate-validation";
import "./estimate-form.css";

const emptyEstimate: EstimateValues = {
  name: "",
  email: "",
  municipality: "",
  projectType: "",
  details: "",
  phone: "",
};

const fields = [
  { key: "name", label: "Name", type: "text", autoComplete: "name" },
  { key: "email", label: "Email", type: "email", autoComplete: "email" },
  { key: "municipality", label: "Project municipality", type: "text" },
  { key: "projectType", label: "Project type", type: "select" },
  { key: "details", label: "Project details", type: "textarea" },
  { key: "phone", label: "Phone (optional)", type: "tel", autoComplete: "tel" },
] as const;

const subscribe = () => () => {};
const isClient = () => true;
const isServer = () => false;

export function EstimateForm() {
  const ready = useSyncExternalStore(subscribe, isClient, isServer);
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState(emptyEstimate);
  const [errors, setErrors] = useState<EstimateErrors>({});
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    const firstInvalid = fields.find(({ key }) => errors[key]);
    if (firstInvalid) {
      form.current?.querySelector<HTMLElement>(`#estimate-${firstInvalid.key}`)?.focus();
    }
  }, [errors]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validateEstimate(values);
    setErrors(nextErrors);
    setComplete(Object.keys(nextErrors).length === 0);
  }

  return (
    <form ref={form} className="estimate-form" noValidate autoComplete="off" onSubmit={submit}>
      <p>All fields are required except phone. Use sample details for this preview.</p>
      <noscript><p>Enable JavaScript to try the local estimate form.</p></noscript>
      <fieldset disabled={!ready}>
        {fields.map((field) => {
          const { key, label, type } = field;
          const id = `estimate-${key}`;
          const error = errors[key];
          // These preview controls have no name attributes, so native submission cannot serialize them.
          const control = {
            id,
            value: values[key],
            required: key !== "phone",
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? `${id}-error` : undefined,
            onChange: (event: { currentTarget: { value: string } }) => {
              const value = event.currentTarget.value;
              setValues((previous) => ({ ...previous, [key]: value }));
              setComplete(false);
            },
          };

          return (
            <div className="estimate-form__field" key={key}>
              <label htmlFor={id}>{label}</label>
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
              {error && <p id={`${id}-error`} className="estimate-form__error">{error}</p>}
            </div>
          );
        })}
        <button className="button estimate-form__submit" type="submit">Check estimate details</button>
      </fieldset>
      <div className="estimate-form__status" role="status">
        {complete && <p>Estimate details passed the preview check. Nothing was sent or saved.</p>}
      </div>
    </form>
  );
}
