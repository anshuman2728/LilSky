export function BrandMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="19" fill="#ECF5FA" stroke="#B8D5E6" strokeWidth="1.2" />
      <path
        d="M11.5 24.5C11.5 21.7386 13.7386 19.5 16.5 19.5C16.86 19.5 17.2111 19.5381 17.5494 19.6105C18.393 17.2165 20.6749 15.5 23.35 15.5C26.7466 15.5 29.5 18.2534 29.5 21.65C29.5 21.8257 29.4926 21.9997 29.4782 22.1717C30.391 22.6462 31 23.5999 31 24.7C31 26.2464 29.7464 27.5 28.2 27.5H14.5C12.8431 27.5 11.5 26.1569 11.5 24.5Z"
        fill="#6EA4C3"
        fillOpacity="0.32"
        stroke="#2F5C78"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M17 12.5C17.8 11.1 19.2 10.5 20.5 10.5C20.5 11.9 19.6 13.1 18.2 13.6C17.7 13.3 17.3 12.9 17 12.5Z"
        fill="#C49A6C"
      />
      <circle cx="27.5" cy="12" r="1.4" fill="#C49A6C" />
    </svg>
  );
}
