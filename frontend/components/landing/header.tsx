"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@nextui-org/react";
import { Logo, LogoIcon } from "@/assests/svgs";
import { cn } from "@/lib/utils";

interface HeaderProps {
  id: number;
  title: string;
  url: string;
}

const HeaderOptions: HeaderProps[] = [
  {
    id: 1,
    title: "Home",
    url: "/#home",
  },
  {
    id: 2,
    title: "About",
    url: "/#about",
  },
  {
    id: 3,
    title: "Platforms",
    url: "/#platforms",
  },
  {
    id: 4,
    title: "Reviews",
    url: "/#reviews",
  },
];

const Header = () => {
  const [isScrolledDown, setIsScrolledDown] = useState(false);
  const [loginButtonText, setLoginButtonText] = useState("Loading...");

  useEffect(() => {
    const cookies = document.cookie.split("; ");
    const authTokenCookie = cookies.find((cookie) =>
      cookie.startsWith("sb-gbsagasfzyrbrxpzambz-auth-token")
    );

    if (authTokenCookie) {
      const authToken = authTokenCookie.split("=")[1];
      if (authToken) {
        setLoginButtonText("Dashboard");
      } else {
        setLoginButtonText("Login");
      }
    }
  }, []);
  

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Detect if the user has scrolled down
    const handleScroll = () => {
      if (window?.scrollY > 50) {
        setIsScrolledDown(true);
      } else {
        setIsScrolledDown(false);
      }
    };

    window?.addEventListener("scroll", handleScroll);

    return () => {
      if (typeof window === "undefined") return;

      window?.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="z-50 flex justify-center sticky top-0">
      <div
        className={cn(
          isScrolledDown ? "opacity-100" : "opacity-0",
          "absolute top-0 left-0 h-full w-full header-layer duration-200"
        )}
      />
      <div className="px-4 xl:px-0 middle h-[72px] flex flex-col justify-center relative items-center z-[10]">
        <div className="flex items-center justify-between flex-1 w-full">
          <div className="w-[100px]">
            <LogoIcon />
          </div>
          <div className="flex-row items-center gap-10 text-sm hidden sm:flex">
            {HeaderOptions.map(({ id, title, url }: HeaderProps) => (
              <Link key={id} href={url}>
                <div className="cursor-pointer hover:text-brand duration-200">
                  {title}
                </div>
              </Link>
            ))}
          </div>
          <div className="w-[100px] flex justify-end">
            <div>
              <Link href="/login">
                <Button className="bg-gradient-to-tr from-brand to-brand/80 text-brandText shadow-lg shadow-brand/20">
                  {loginButtonText}
                </Button>
              </Link>
            </div>
          </div>
        </div>
        {/* bottom gradient line */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-brand/50 to-transparent"></div>
      </div>
    </div>
  );
};

export default Header;
