export const CameraIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...props}
  >
    <rect x="4" y="2.5" width="16" height="15" rx="3.5" />
    <circle cx="12" cy="9.5" r="2.5" />
    <path d="M12 17.5v3M8 21h8" />
  </svg>
);
