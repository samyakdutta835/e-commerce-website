export function normaliseEmail(email) {
  return String(email).trim().toLowerCase();
}

export function isValidDemoPassword(password) {
  return typeof password === "string" && password.length >= 8;
}
