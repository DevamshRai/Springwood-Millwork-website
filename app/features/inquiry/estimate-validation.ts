export const projectTypes = [
  "Custom cabinetry",
  "Architectural millwork",
  "Installation",
  "Residential kitchens",
  "Reception desks and counters",
  "Other",
];

export type EstimateValues = {
  name: string;
  email: string;
  company: string;
  projectName: string;
  municipality: string;
  timeline: string;
  projectType: string;
  details: string;
  phone: string;
};

export type EstimateErrors = Partial<Record<keyof EstimateValues, string>>;

export const fieldLimits: Record<keyof EstimateValues, number> = {
  name: 120, company: 200, email: 254, phone: 60, projectName: 200,
  municipality: 120, projectType: 80, timeline: 120, details: 4000,
};

export function validateEstimate(values: EstimateValues): EstimateErrors {
  const errors: EstimateErrors = {};

  if (!values.name.trim()) errors.name = "Enter your name.";

  const email = values.email.trim();
  if (!email) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    errors.email = "Enter an email address such as name@example.com.";
  }

  if (!values.company.trim()) errors.company = "Enter your company name or write Homeowner.";
  if (!values.projectName.trim()) errors.projectName = "Enter the project name.";
  if (!projectTypes.includes(values.projectType)) errors.projectType = "Choose a project type.";
  if (!values.details.trim()) errors.details = "Describe what you would like made or installed.";

  for (const key of Object.keys(fieldLimits) as (keyof EstimateValues)[]) {
    if (values[key].length > fieldLimits[key]) errors[key] = `Use ${fieldLimits[key]} characters or fewer.`;
  }

  return errors;
}
