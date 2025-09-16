import React from "react";

interface MockupImageProps {
  lightSrc: string;
  darkSrc: string;
  alt: string;
  position?: "left" | "right";
}

export const MockupImage: React.FC<MockupImageProps> = ({
  lightSrc,
  darkSrc,
  alt,
  position = "left",
}) => {
  const positionStyle = position === "left" ? { left: "calc(30% - 370px)" } : { right: "calc(30% - 370px)" };
  return (
    <div className="relative w-full flex-1 lg:h-128">
      <div 
        className="size-full rounded-[9.03px] bg-primary p-[0.9px] shadow-modern-mockup-outer-md ring-[0.56px] ring-utility-gray-300 ring-inset md:rounded-[20.08px] md:p-0.5 md:shadow-modern-mockup-outer-lg md:ring-[1.25px] lg:absolute lg:w-auto lg:max-w-none"
        style={positionStyle}
      >
        <div className="size-full rounded-[7.9px] bg-primary p-0.5 shadow-modern-mockup-inner-md md:rounded-[17.57px] md:p-[3.5px] md:shadow-modern-mockup-inner-lg">
          <div className="relative size-full overflow-hidden rounded-[6.77px] ring-[0.56px] ring-utility-gray-200 md:rounded-[15.06px] md:ring-[1.25px]">
            <img
              alt={alt}
              src={lightSrc}
              className="size-full object-contain lg:w-auto lg:max-w-none dark:hidden"
            />
            <img
              alt={alt}
              src={darkSrc}
              className="size-full object-contain not-dark:hidden lg:w-auto lg:max-w-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};