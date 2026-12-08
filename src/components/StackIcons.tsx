import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function TypeScriptIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        d="M13.5 11.2H10.5V19H8.5V11.2H5.5V9.5H13.5V11.2ZM19.8 16.5C19.8 18.1 18.6 19.2 16.5 19.2C15.1 19.2 14.1 18.7 13.6 18.2L14.5 16.7C15 17.2 15.7 17.5 16.5 17.5C17.4 17.5 17.8 17.1 17.8 16.6C17.8 16.1 17.4 15.8 16.2 15.4C14.6 14.8 13.8 14 13.8 12.6C13.8 11.1 15 10 16.9 10C18.1 10 19 10.4 19.5 10.9L18.6 12.3C18.1 11.9 17.5 11.7 16.9 11.7C16.1 11.7 15.8 12 15.8 12.5C15.8 13 16.2 13.3 17.3 13.7C18.9 14.3 19.8 15 19.8 16.5Z"
        fill="white"
      />
    </svg>
  );
}

export function NextJsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="10.5" fill="#18181B" stroke="#E4E4E7" strokeWidth="1.5" />
      <path
        d="M8.5 16.5V7.5L17.2 18.5"
        stroke="white"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M15.5 7.5V13.5" stroke="white" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function ReactIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        transform="rotate(60 12 12)"
        stroke="#61DAFB"
        strokeWidth="1.4"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="10"
        ry="4"
        transform="rotate(120 12 12)"
        stroke="#61DAFB"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export function NestJsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 2.5C7 2.5 3.5 6 3.5 11.2C3.5 15.8 6.8 19.8 11.5 21.5C10.5 19.5 10.6 17.2 12.2 15.6C13.8 14 16.5 14 18 15.5C19.5 13.8 20.5 11.6 20.5 9.4C20.5 5.4 16.8 2.5 12 2.5Z"
        fill="#E0234E"
      />
      <circle cx="14.5" cy="9" r="1.4" fill="white" />
    </svg>
  );
}

export function NodeJsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 2L20.66 7V17L12 22L3.34 17V7L12 2Z"
        fill="#339933"
        fillOpacity="0.18"
        stroke="#5FA04E"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.5V9.5L14.5 14.5V9.5"
        stroke="#6CC24A"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SupabaseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M13.5 2.5L4.5 13.5H12L10.5 21.5L19.5 10.5H12L13.5 2.5Z"
        fill="#3ECF8E"
      />
    </svg>
  );
}

export function PostgresIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <ellipse cx="12" cy="6.5" rx="7.5" ry="3.2" stroke="#60A5FA" strokeWidth="1.75" />
      <path
        d="M4.5 6.5V17.5C4.5 19.27 7.86 20.7 12 20.7C16.14 20.7 19.5 19.27 19.5 17.5V6.5"
        stroke="#60A5FA"
        strokeWidth="1.75"
      />
      <path
        d="M4.5 12C4.5 13.77 7.86 15.2 12 15.2C16.14 15.2 19.5 13.77 19.5 12"
        stroke="#60A5FA"
        strokeWidth="1.75"
      />
    </svg>
  );
}

export function TailwindIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M6.5 9.5C7.3 6.3 9.3 4.8 12.5 4.8C16.8 4.8 17.5 8 19.5 8.5C20.8 8.8 21.8 8.3 22.5 7.3C21.7 10.5 19.7 12 16.5 12C12.2 12 11.5 8.8 9.5 8.3C8.2 8 7.2 8.5 6.5 9.5ZM1.5 15.5C2.3 12.3 4.3 10.8 7.5 10.8C11.8 10.8 12.5 14 14.5 14.5C15.8 14.8 16.8 14.3 17.5 13.3C16.7 16.5 14.7 18 11.5 18C7.2 18 6.5 14.8 4.5 14.3C3.2 14 2.2 14.5 1.5 15.5Z"
        fill="#38BDF8"
      />
    </svg>
  );
}

export function ExpoIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 4L3.5 19.5H7.2L12 10.5L16.8 19.5H20.5L12 4Z"
        fill="#E4E4E7"
      />
    </svg>
  );
}

export function N8nIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="5" cy="12" r="2.5" stroke="#FF6D5A" strokeWidth="1.8" />
      <circle cx="12" cy="7" r="2.5" stroke="#FF6D5A" strokeWidth="1.8" />
      <circle cx="19" cy="12" r="2.5" stroke="#FF6D5A" strokeWidth="1.8" />
      <circle cx="12" cy="17" r="2.5" stroke="#FF6D5A" strokeWidth="1.8" />
      <path
        d="M7.2 10.8L9.8 8.4M14.2 8.4L16.8 10.8M7.2 13.2L9.8 15.6M14.2 15.6L16.8 13.2"
        stroke="#FF6D5A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LangChainIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect
        x="3.5"
        y="7.5"
        width="9"
        height="9"
        rx="4.5"
        stroke="#10B981"
        strokeWidth="1.8"
      />
      <rect
        x="11.5"
        y="7.5"
        width="9"
        height="9"
        rx="4.5"
        stroke="#34D399"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export function DockerIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M3 13.5H20.5C20.5 13.5 19.8 18.5 13.5 18.5C7.2 18.5 3.5 15.8 3 13.5Z"
        fill="#2496ED"
      />
      <rect x="6" y="10" width="2.5" height="2.5" rx="0.4" fill="#2496ED" />
      <rect x="9.5" y="10" width="2.5" height="2.5" rx="0.4" fill="#2496ED" />
      <rect x="13" y="10" width="2.5" height="2.5" rx="0.4" fill="#2496ED" />
      <rect x="9.5" y="6.5" width="2.5" height="2.5" rx="0.4" fill="#2496ED" />
      <rect x="13" y="6.5" width="2.5" height="2.5" rx="0.4" fill="#2496ED" />
    </svg>
  );
}

export function RailwayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="9.5" stroke="#E4E4E7" strokeWidth="1.6" />
      <path
        d="M6.5 14.5H16.5L18 11.5C18 10.2 16.8 9 15.2 9H8.5L6.5 14.5Z"
        fill="#E4E4E7"
      />
      <path d="M5.5 17H18.5" stroke="#E4E4E7" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function VercelIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 4L21 19.5H3L12 4Z" fill="#F4F4F5" />
    </svg>
  );
}

export function CloudflareIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M17.5 17.5H7C4.8 17.5 3 15.7 3 13.5C3 11.5 4.5 9.8 6.4 9.5C7.1 7.2 9.2 5.5 11.8 5.5C14.7 5.5 17.1 7.7 17.4 10.5C19.4 10.7 21 12.4 21 14.5C21 16.2 19.4 17.5 17.5 17.5Z"
        fill="#F38020"
      />
    </svg>
  );
}

export function PaystackIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="4" y="4.5" width="16" height="2.6" rx="1.3" fill="#00C3F7" />
      <rect x="4" y="9" width="12" height="2.6" rx="1.3" fill="#00C3F7" />
      <rect x="4" y="13.5" width="16" height="2.6" rx="1.3" fill="#00C3F7" />
      <rect x="4" y="18" width="9" height="2.6" rx="1.3" fill="#00C3F7" />
    </svg>
  );
}

export function PythonIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M11.9 3C8.5 3 8.8 4.5 8.8 4.5V6.6H12V7.4H6.8C6.8 7.4 4.2 7.1 4.2 10.6C4.2 14.1 6.4 13.9 6.4 13.9H7.8V12.1C7.8 12.1 7.7 9.9 10 9.9H14C14 9.9 16 9.9 16 7.9V4.8C16 4.8 16.3 3 11.9 3ZM10.1 4.4C10.5 4.4 10.9 4.7 10.9 5.1C10.9 5.5 10.5 5.8 10.1 5.8C9.7 5.8 9.4 5.5 9.4 5.1C9.4 4.7 9.7 4.4 10.1 4.4Z"
        fill="#3776AB"
      />
      <path
        d="M12.1 21C15.5 21 15.2 19.5 15.2 19.5V17.4H12V16.6H17.2C17.2 16.6 19.8 16.9 19.8 13.4C19.8 9.9 17.6 10.1 17.6 10.1H16.2V11.9C16.2 11.9 16.3 14.1 14 14.1H10C10 14.1 8 14.1 8 16.1V19.2C8 19.2 7.7 21 12.1 21ZM13.9 19.6C13.5 19.6 13.1 19.3 13.1 18.9C13.1 18.5 13.5 18.2 13.9 18.2C14.3 18.2 14.6 18.5 14.6 18.9C14.6 19.3 14.3 19.6 13.9 19.6Z"
        fill="#FFD43B"
      />
    </svg>
  );
}

export function FastApiIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="9.5" fill="#009688" />
      <path
        d="M12.6 6.2L7.5 13.2H11.5L10.9 17.8L16.5 10.8H12.4L12.6 6.2Z"
        fill="white"
      />
    </svg>
  );
}

export function RagIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect
        x="3.5"
        y="4"
        width="7.5"
        height="9.5"
        rx="1.5"
        stroke="#34D399"
        strokeWidth="1.6"
      />
      <path d="M5.5 7.5H9M5.5 10H8" stroke="#34D399" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="16.5" cy="14.5" r="4" stroke="#10B981" strokeWidth="1.75" />
      <path d="M19.3 17.3L21.2 19.2" stroke="#10B981" strokeWidth="1.8" strokeLinecap="round" />
      <path
        d="M11 8.5H15.5C16.1 8.5 16.5 8.9 16.5 9.5V10.5"
        stroke="#6EE7B7"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AiAgentsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect
        x="5"
        y="6.5"
        width="14"
        height="11"
        rx="3"
        stroke="#A78BFA"
        strokeWidth="1.75"
      />
      <circle cx="9.5" cy="12" r="1.3" fill="#A78BFA" />
      <circle cx="14.5" cy="12" r="1.3" fill="#A78BFA" />
      <path
        d="M12 3.5V6.5M3 12H5M19 12H21"
        stroke="#A78BFA"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
