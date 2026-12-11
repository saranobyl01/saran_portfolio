export interface CountryCodeOption {
  value: string;
  label: string;
  placeholder: string;
  minDigits: number;
  maxDigits: number;
}

export const COUNTRY_CODES: readonly CountryCodeOption[] = [
  { value: "+91", label: "IN +91", placeholder: "98765 43210", minDigits: 10, maxDigits: 10 },
  { value: "+1", label: "US/CA +1", placeholder: "(555) 234-5678", minDigits: 10, maxDigits: 10 },
  { value: "+44", label: "UK +44", placeholder: "7700 900123", minDigits: 10, maxDigits: 11 },
  { value: "+971", label: "UAE +971", placeholder: "50 123 4567", minDigits: 9, maxDigits: 9 },
  { value: "+65", label: "SG +65", placeholder: "8123 4567", minDigits: 8, maxDigits: 8 },
  { value: "+61", label: "AU +61", placeholder: "412 345 678", minDigits: 9, maxDigits: 9 },
  { value: "+49", label: "DE +49", placeholder: "151 23456789", minDigits: 10, maxDigits: 11 },
  { value: "+33", label: "FR +33", placeholder: "6 12 34 56 78", minDigits: 9, maxDigits: 9 },
  { value: "+31", label: "NL +31", placeholder: "6 12345678", minDigits: 9, maxDigits: 9 },
  { value: "+81", label: "JP +81", placeholder: "90 1234 5678", minDigits: 10, maxDigits: 11 },
  { value: "+41", label: "CH +41", placeholder: "79 123 45 67", minDigits: 9, maxDigits: 9 },
  { value: "+966", label: "SA +966", placeholder: "50 123 4567", minDigits: 9, maxDigits: 9 },
  { value: "+353", label: "IE +353", placeholder: "85 123 4567", minDigits: 9, maxDigits: 9 },
  { value: "other", label: "Other", placeholder: "+XX XXX XXX XXXX", minDigits: 7, maxDigits: 15 },
] as const;

export const DEFAULT_COUNTRY_CODE = "+91";

export function validatePhoneNumber(
  countryCode: string,
  rawPhone: string,
): { valid: true; formatted: string } | { valid: false; message: string } {
  const trimmed = rawPhone.trim();
  if (!trimmed) {
    return { valid: true, formatted: "" };
  }

  const option = COUNTRY_CODES.find((c) => c.value === countryCode);
  if (!option) {
    return { valid: false, message: "Please select a valid country code." };
  }

  const allowedChars = option.value === "other" ? /^[+\d\s().-]+$/ : /^[\d\s().-]+$/;
  if (!allowedChars.test(trimmed)) {
    return {
      valid: false,
      message:
        option.value === "other"
          ? "Use digits, spaces, parentheses, hyphens, or a leading +."
          : "Enter the local number without letters or a country prefix.",
    };
  }

  if (option.value === "other" && !trimmed.startsWith("+")) {
    return {
      valid: false,
      message: "Include the country code starting with + (e.g. +55 ...).",
    };
  }

  const digits = trimmed.replace(/\D/g, "");
  if (digits.length < option.minDigits || digits.length > option.maxDigits) {
    const expected =
      option.minDigits === option.maxDigits
        ? `${option.minDigits} digits`
        : `${option.minDigits}–${option.maxDigits} digits`;
    return {
      valid: false,
      message: `Enter a valid ${option.label} number (${expected}).`,
    };
  }

  if (/^(\d)\1+$/.test(digits)) {
    return { valid: false, message: "Please enter a valid contact number." };
  }

  const formatted = option.value === "other" ? trimmed : `${option.value} ${trimmed}`;
  return { valid: true, formatted };
}
