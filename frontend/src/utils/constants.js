export const BRAND = "Mother Theresa Home for the Sick and Abandoned Children";
export const EXPENSE_CATEGORIES = ["Medical Supplies", "Daily Nutrition", "Emergency Care"];

export const IMPACT_STATS = [
  { label: "Program areas", value: "3", detail: "Medical, nutrition, and emergency care" },
  { label: "Privacy standard", value: "100%", detail: "Public stories remain anonymized" },
  { label: "Donation channels", value: "PH-ready", detail: "GCash, Maya, banks, QR, PayPal, and Stripe" }
];

export const DONATION_PRESETS = [25, 50, 100, 250];

export const PAYMENT_METHODS = [
  { value: "gcash", label: "GCash", detail: "QR code and wallet details can be added once verified by the charity." },
  { value: "maya", label: "Maya / PayMaya", detail: "QR code and wallet details can be added once verified by the charity." },
  { value: "bpi", label: "BPI bank transfer", detail: "Verified account instructions will appear before final confirmation." },
  { value: "bdo", label: "BDO bank transfer", detail: "Verified account instructions will appear before final confirmation." },
  { value: "unionbank", label: "UnionBank transfer", detail: "Verified account instructions will appear before final confirmation." },
  { value: "qr", label: "QR code payment", detail: "GCash or Maya QR image will be uploaded later by the charity." },
  { value: "bank", label: "Other bank transfer", detail: "Use this for additional verified Philippine bank channels." },
  { value: "stripe", label: "Optional card payment through Stripe", detail: "Best for card payments and automated recurring gifts." },
  { value: "paypal", label: "PayPal", detail: "Optional international wallet payment." }
];
