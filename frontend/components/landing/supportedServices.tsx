import { Discord, DottedBackground } from "@/assests/svgs";
import { LinksPageData } from "@/constants/Strings";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const SupportedServices = () => {
  return (
    <div id="platforms" className="">
      <div className="middle pt-20 sm:pt-52">
        <div className="flex flex-col items-center justify-center overflow-hidden text-center">
          <div className="text-[18px] sm:text-[25px] font-medium tracking-tighter">
          We continuously expand support for major platforms
          </div>
          <div className="font-semibold text-[35px] sm:text-[50px] text-brand tracking-tighter">
          Wide Compatibility
          </div>
          <div className="mt-10 flex flex-row items-center gap-20">
            <div className="flex flex-row items-center gap-2">
              {getIcon("twitch", "100px")}
            </div>
            <div className="flex flex-row items-center gap-2">
              {getIcon("github", "100px")}
            </div>
            <div className="flex flex-row items-center gap-2">
              {getIcon("discord", "100px")}
            </div>
            <div className="flex flex-row items-center gap-2">
              {getIcon("telegram", "100px")}
            </div>
            <div className="flex flex-row items-center gap-2">
              {getIcon("twitter", "100px")}
            </div>
            <div className="flex flex-row items-center gap-2">
              {getIcon("instagram", "100px")}
            </div>
          </div>
          {/* a new lighting div */}
          <div className="sc-6bdb0090-10 sc-f3b958cd-0 iNVosx kkGRBL">
            <DottedBackground className="sc-bf8b3d70-0 cHRLGw" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportedServices;

const getIcon = (platform: string, size: string) => {
  let icon = LinksPageData.find((link) => link.title === platform);

  return icon?.icon && React.cloneElement(icon.icon, { style: { height: size, width: size } });
};