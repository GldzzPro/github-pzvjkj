import React from "react";

interface FeaturedIconProps {
  children: React.ReactNode;
  className?: string;
}

export const FeaturedIcon: React.FC<FeaturedIconProps> = ({
  children,
  className = "",
}) => {
  return (
    <div
      data-featured-icon="true"
      className={`relative flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-secondary text-featured-icon-light-fg-brand *:data-icon:size-6 ${className}`}
    >
      {children}
    </div>
  );
};