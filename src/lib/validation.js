const rules = {
  name(value) {
    return value.trim() ? "" : "Please fill in this field.";
  },
  email(value) {
    if (!value.trim()) return "Please fill in this field.";
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim())
      ? ""
      : "Enter an email like you@example.com.";
  },
  phone(value) {
    if (!value.trim()) return "Please fill in this field.";
    const digits = value.replace(/\D/g, "");
    return digits.length >= 10 && digits.length <= 15
      ? ""
      : "Enter a phone number with 10 to 15 digits.";
  },
  password(value) {
    if (!value) return "Please fill in this field.";
    return value.length >= 8 ? "" : "Use at least 8 characters.";
  },
};

export function validate(field, value) {
  const rule = rules[field];
  if (!rule) {
    throw new Error(`Unknown validation field: ${field}`);
  }
  return rule(value);
}
