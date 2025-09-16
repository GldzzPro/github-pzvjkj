import React from "react";
import { FeatureBlock } from "./feature-block";
import { MockupImage } from "./mockup-image";

interface FeatureRowProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  checklistItems: string[];
  lightImageSrc: string;
  darkImageSrc: string;
  imageAlt: string;
  imagePosition?: "left" | "right";
}

export const FeatureRow: React.FC<FeatureRowProps> = ({
  icon,
  title,
  description,
  checklistItems,
  lightImageSrc,
  darkImageSrc,
  imageAlt,
  imagePosition = "right",
}) => {
  const contentOrderClass = imagePosition === "right" ? "" : "lg:order-last";

  return (
    <div className="grid grid-cols-1 gap-10 md:gap-20 lg:grid-cols-2 lg:gap-24">
      <FeatureBlock
        icon={icon}
        title={title}
        description={description}
        checklistItems={checklistItems}
        className={contentOrderClass}
      />
      <MockupImage
        lightSrc={lightImageSrc}
        darkSrc={darkImageSrc}
        alt={imageAlt}
        position={imagePosition}
      />
    </div>
  );
};