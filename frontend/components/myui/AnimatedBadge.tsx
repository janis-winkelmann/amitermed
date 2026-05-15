import React from "react";

interface HeroAnnoucementBarProps {
  text: string;
  icon: React.ReactNode;
  iconSide: "left" | "right";
  showIcon: boolean;
}

const AnimatedBadge = ({
  text,
  icon,
  iconSide,
  showIcon,
}: HeroAnnoucementBarProps) => {
  return (
    <div className="select-none p-[1px] relative flex items-center justify-center overflow-hidden rounded-full">
      <div className="absolute z-[1] badge-animated-border w-full min-h-screen"></div>
      <div className="relative z-[2] text-xs sm:text-[13px] text-brand font-medium bg-[#0b1d2c] px-3 py-1 rounded-full flex gap-2 items-center">
        {iconSide === "left" && showIcon ? icon : null}
        <div>{text}</div>
        {iconSide === "right" && showIcon ? icon : null}
      </div>
    </div>
  );
};

export default AnimatedBadge;
