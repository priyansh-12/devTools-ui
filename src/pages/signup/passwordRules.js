// Password rules shown under the field on the sign-up form.
export const PASSWORD_RULES = [
  { id: "length", label: "At least 8 characters", test: (value) => value.length >= 8 },
  { id: "number", label: "A number", test: (value) => /\d/.test(value) },
  { id: "upper", label: "An uppercase letter", test: (value) => /[A-Z]/.test(value) },
  { id: "symbol", label: "A symbol like ! or #", test: (value) => /[^A-Za-z0-9]/.test(value) },
];

const STRENGTH = ["Too weak", "Weak", "Fair", "Good", "Strong"];

export const checkPassword = (value) => {
  const passed = PASSWORD_RULES.filter((rule) => rule.test(value)).map((rule) => rule.id);
  return {
    passed,
    score: passed.length, // 0-4
    label: value ? STRENGTH[passed.length] : "Enter a password",
    ok: passed.length === PASSWORD_RULES.length,
  };
};

export const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

// The backend needs a userName; the form doesn't ask for one, so it comes from the email.
export const userNameFrom = (email) => email.trim().split("@")[0];
