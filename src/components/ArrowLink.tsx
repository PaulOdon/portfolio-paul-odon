"use client";

export default function ArrowLink({
  href,
  children,
  external = true,
}: {
  href: string;
  children: React.ReactNode;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      data-cursor-hover
      className="group/arrow inline-flex items-center gap-3 text-sm text-gray-300 hover:text-white transition-colors duration-300"
    >
      <span className="flex items-center justify-center w-8 h-8 rounded-md border border-gray-700 group-hover/arrow:bg-primary group-hover/arrow:border-primary transition-colors duration-300 shrink-0">
        <svg
          className="w-3.5 h-3.5 text-gray-400 group-hover/arrow:text-white transition-colors duration-300"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 17L17 7M17 7H7M17 7v10"
          />
        </svg>
      </span>
      {children}
    </a>
  );
}
