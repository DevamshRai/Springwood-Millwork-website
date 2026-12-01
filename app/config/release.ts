type Environment = "local" | "staging" | "production";
type PublicEnvironment = Record<string, string | boolean | undefined>;

export function resolveReleaseConfig(env: PublicEnvironment) {
  const environment = env.VITE_RELEASE_ENV || "local";
  if (!["local", "staging", "production"].includes(String(environment))) {
    throw new Error("VITE_RELEASE_ENV must be local, staging or production.");
  }
  let origin: string | null = null;
  if (env.VITE_SITE_ORIGIN) {
    const url = new URL(String(env.VITE_SITE_ORIGIN));
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash || url.pathname !== "/") {
      throw new Error("VITE_SITE_ORIGIN must be an HTTPS origin without credentials, a path, query or fragment.");
    }
    origin = url.origin;
  }
  const indexingEnabled = environment === "production" && env.VITE_INDEXING_APPROVED === "true";
  if (indexingEnabled && !origin) throw new Error("Approved production indexing requires the confirmed VITE_SITE_ORIGIN.");
  if (environment !== "local" && env.VITE_HOME_DEMO === "1") {
    throw new Error("Illustrative photography is limited to local demonstration builds.");
  }
  const socialImage = env.VITE_SOCIAL_IMAGE ? String(env.VITE_SOCIAL_IMAGE) : null;
  if (socialImage && (!/^\/(?!\/)(?!__demo\/)[^?#]+\.(?:png|jpe?g|webp)$/i.test(socialImage) || socialImage.includes("\\") || socialImage.split("/").includes(".."))) {
    throw new Error("VITE_SOCIAL_IMAGE must reference an approved local PNG, JPEG or WebP asset.");
  }
  const inquiryMode: Environment = environment !== "local" && env.VITE_ENABLE_INQUIRIES === "true" ? environment as Environment : "local";
  return { environment: environment as Environment, origin, indexingEnabled, inquiryMode, socialImage };
}

export const release = resolveReleaseConfig(import.meta.env ?? {});
