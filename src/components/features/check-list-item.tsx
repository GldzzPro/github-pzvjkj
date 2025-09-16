import React from "react";

interface CheckListItemProps {
  children: React.ReactNode;
}

export const CheckListItem: React.FC<CheckListItemProps> = ({ children }) => {
  return (
    <li className="flex gap-3">
      <svg
        viewBox="0 0 24 24"
        width="24"
        height="24"
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="size-7 shrink-0 text-fg-brand-primary"
      >
        <path d="m7.5 12 3 3 6-6m5.5 3c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10Z" />
      </svg>
      <span className="pt-0.5 text-md text-tertiary md:pt-0 md:text-lg">
        {children}
      </span>
    </li>
  );
};