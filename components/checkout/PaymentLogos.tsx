export function VisaLogo() {
  return (
    <svg viewBox="0 0 48 30" className="h-6 w-auto" role="img" aria-label="Visa">
      <rect width="48" height="30" rx="4" fill="#fff" stroke="#d9d9d9" />
      <text x="24" y="21" textAnchor="middle" fontFamily="Arial, Helvetica, sans-serif" fontSize="15" fontWeight="900" fontStyle="italic" fill="#1a1f71">
        VISA
      </text>
    </svg>
  );
}

export function MastercardLogo() {
  return (
    <svg viewBox="0 0 48 30" className="h-6 w-auto" role="img" aria-label="Mastercard">
      <rect width="48" height="30" rx="4" fill="#fff" stroke="#d9d9d9" />
      <circle cx="19" cy="15" r="8" fill="#eb001b" />
      <circle cx="29" cy="15" r="8" fill="#f79e1b" />
      <path d="M24 8.8a8 8 0 0 1 0 12.4 8 8 0 0 1 0-12.4Z" fill="#ff5f00" />
    </svg>
  );
}
