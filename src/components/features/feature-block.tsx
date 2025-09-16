import React from "react";
import { FeaturedIcon } from "./featured-icon";
import { CheckListItem } from "./check-list-item";

interface FeatureBlockProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  checklistItems: string[];
  className?: string;
}

export const FeatureBlock: React.FC<FeatureBlockProps> = ({
  icon,
  title,
  description,
  checklistItems,
  className = "",
}) => {
  return (
    <div className={`max-w-xl flex-1 self-center ${className}`}>
      <FeaturedIcon>{icon}</FeaturedIcon>
      <h2 className="mt-5 text-display-xs font-semibold text-primary md:text-display-sm">
        {title}
      </h2>
      <p className="mt-2 text-md text-tertiary md:mt-4 md:text-lg">
        {description}
      </p>
      <ul className="mt-8 flex flex-col gap-4 pl-2 md:gap-5 md:pl-4">
        {checklistItems.map((item, index) => (
          <CheckListItem key={index}>{item}</CheckListItem>
        ))}
      </ul>
    </div>
  );
};