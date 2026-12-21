export const empty = {
  name: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  postal: "",
  plan: "",
  skills: [] as string[],
};
export type Registration = typeof empty;
export const groups = [
  ["name", "email", "phone"],
  ["country", "city", "postal"],
  ["plan", "skills"],
] as const;
export const labels = {
  name: "Full name",
  email: "Email",
  phone: "Phone",
  country: "Country",
  city: "City",
  postal: "Postal code",
  plan: "Plan",
  skills: "Skills",
};
export function validate(data: Registration, step: number) {
  const errors: Partial<Record<keyof Registration, string>> = {};
  for (const key of groups[step]) {
    const value = data[key];
    if (typeof value === "string" && !value.trim())
      errors[key] = "Enter " + labels[key].toLowerCase();
    if (
      key === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())
    )
      errors.email = "Enter a valid email address";
    if (
      (key === "phone" && !/^\+?[\d ()-]+$/.test(data.phone)) ||
      (key === "phone" && !/^\d{7,15}$/.test(data.phone.replace(/\D/g, "")))
    )
      errors.phone = "Enter a phone number with 7 to 15 digits";
    if (
      key === "postal" &&
      /^(india|in)$/i.test(data.country.trim()) &&
      !/^\d{6}$/.test(data.postal)
    )
      errors.postal = "Use six digits for India";
    if (key === "skills" && !data.skills.length)
      errors.skills = "Add at least one skill";
  }
  return errors;
}
