export default function ClinicLogoMark({ size = 40 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width="48" height="48" rx="12" fill="#007974" />
      <rect x="4" y="4" width="40" height="40" rx="9" stroke="#00A8A3" strokeWidth="1.5" />
      <path
        d="M21 12H27V21H36V27H27V36H21V27H12V21H21V12Z"
        fill="#FFFFFF"
      />
      <circle cx="24" cy="24" r="3.5" fill="#B5D900" />
    </svg>
  );
}
