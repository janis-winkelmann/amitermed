"use client";

import React, { Fragment, useState } from "react";
import { Button } from "@nextui-org/react";
import { LogOut } from "lucide-react";
import {
  AdminSidebarOptions,
  dashboardSidebarOptionsTypes,
} from "@/constants/Strings";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import { useRecoilState } from "recoil";
import { sidebarOpen } from "@/global/state";
import Link from "next/link";
import { LogoIcon } from "@/assests/svgs";
import { useRouter } from "next/navigation";

const Sidebar = ({}) => {
  const pathname = usePathname();
  const router = useRouter();

  const [sidebar, setSidebar] = useRecoilState(sidebarOpen);
  const [currentPageOpen, setCurrentPage] = useState(pathname);

  return (
    <div className="relative">
      {/* Overlay sidebar but only for mobile users */}
      <div
        onClick={() => setSidebar(false)}
        className={cn(
          sidebar
            ? "animate-in fade-in-0 flex lg:hidden"
            : "animate-out fade-out-0 hidden",
          "fixed inset-0 z-[40] bg-black/60 backdrop-blur-sm"
        )}
      ></div>
      {/* main sidebar div contents */}
      <div
        className={cn(
          sidebar ? "left-0 " : "left-[-100%]",
          "lg:left-0 fixed lg:relative top-0 z-[41] w-full lg:w-[260px] max-w-[260px] bg-brandBg h-full duration-300 "
        )}
      >
        {/* Logo */}
        <div className="h-[60px] overflow-hidden py-2 flex items-center bg-brandGray border-r border-gray-800">
          <div className="flex flex-row items-center relative justify-between w-full px-3 h-full">
            {/* Logo */}
            <div className="w-[140px]">
              <div className="h-[70px] w-[70px]">
                <LogoIcon />
              </div>
            </div>
            {/* Close Sidebar Button For Mobile */}
            <div onClick={() => setSidebar(false)} className="px-2 lg:hidden">
              <LogOut className="rotate-[180deg]" size={18} />
            </div>
          </div>
        </div>
        <div className="flex flex-col h-full p-3 border-r border-gray-800">
          {/* Buttons Categories */}
          <div className="flex flex-col gap-2">
            {/* catergory */}
            {AdminSidebarOptions?.map(
              (
                {
                  linkName,
                  icon,
                  title,
                  badge,
                  linkOpenInNewTab,
                }: dashboardSidebarOptionsTypes,
                index: number
              ) => {
                return (
                  <Button
                    key={index}
                    onPress={() => {
                      setCurrentPage(linkName);
                      setSidebar(false);
                      // redirecting user to the link
                      router.push(linkName);
                    }}
                    variant={currentPageOpen == linkName ? "solid" : "light"}
                    color={currentPageOpen == linkName ? "primary" : "primary"}
                    className={cn(
                      "group flex justify-start flex-row items-center gap-2 font-normal duration-100 w-full"
                    )}
                  >
                    <div
                      className={cn(
                        currentPageOpen == linkName ? "" : "",
                        "duration-0"
                      )}
                    >
                      {icon}
                    </div>
                    <span className="text-[13px] leading-[13px]">{title}</span>
                    {badge && (
                      <span
                        className={cn(
                          currentPageOpen == linkName
                            ? "bg-white/30"
                            : "bg-brand/[0.2] text-brand ",
                          "flex flex-row items-center gap-1 text-[10px] px-1.5 rounded-full"
                        )}
                      >
                        <span>{badge?.title}</span>
                        {badge?.icon}
                      </span>
                    )}
                  </Button>
                );
              }
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
