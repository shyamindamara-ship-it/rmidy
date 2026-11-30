import React from "react";

export function RmidyLeafMark({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 28V14M16 14C16 8.5 20.5 4.5 26 4.5C26 10 22 14.5 16 14ZM16 16C16 10.5 11.5 6.5 6 6.5C6 12 10 16.5 16 16Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="14" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function SwissPineIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <path
        d="M16 4L9 13H13L7 21H12.5L10 26H22L19.5 21H25L19 13H23L16 4Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M16 26V29" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CitrusBlossomIcon({ className = "w-7 h-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="10" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="7" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
      <path
        d="M16 9V23M9 16H23M11.1 11.1L20.9 20.9M20.9 11.1L11.1 20.9"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}

export function DropletIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5C12 2.5 5.5 10.2 5.5 14.8C5.5 18.5 8.4 21.5 12 21.5C15.6 21.5 18.5 18.5 18.5 14.8C18.5 10.2 12 2.5 12 2.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 15.5C9.5 17 10.5 18 12 18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function InhaleIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M4 10H14.5C16.2 10 17.5 8.7 17.5 7C17.5 5.3 16.2 4 14.5 4C13.1 4 11.9 4.9 11.6 6.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M3 14H17.5C19.4 14 21 15.6 21 17.5C21 19.4 19.4 21 17.5 21C15.9 21 14.5 19.9 14.1 18.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M7 18H11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function TravelIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M3.6 9H20.4M3.6 15H20.4M12 3C14.5 5.7 15.8 8.8 15.8 12C15.8 15.2 14.5 18.3 12 21C9.5 18.3 8.2 15.2 8.2 12C8.2 8.8 9.5 5.7 12 3Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  );
}

export function HomeCalmIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M3 10.5L12 3L21 10.5V19.5C21 20.3 20.3 21 19.5 21H4.5C3.7 21 3 20.3 3 19.5V10.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 21V14.5C9.5 13.7 10.2 13 11 13H13C13.8 13 14.5 13.7 14.5 14.5V21"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function RmidySignature({ className = "h-10 w-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 64"
      fill="none"
      className={className}
      aria-label="Rmidy signature"
    >
      <path
        d="M22 52C21 34 23 16 28 12C33 8 44 10 42 19C40 27 27 30 22 30C29 31 37 42 43 47C47 50 51 44 54 38C56 34 59 33 61 38C62 41 64 43 66 39C68 35 72 34 74 39C76 44 80 42 83 37M91 35C90 40 90 44 92 45C94 46 98 42 101 38M92 27.5C92.5 27.5 93 27 93 26.5M116 14C114 27 113 39 115 44C116 47 120 45 123 40M114 34C108 32 102 36 102 41C102 45 107 47 113 42M128 35C129 41 133 45 138 41C142 38 145 34 146 33C145 42 143 52 136 56C131 59 127 56 129 51C131 46 142 43 156 41"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
