import { Logo } from "@/assests/svgs";
import Link from "next/link";
import React from "react";


const Footer = () => {
  return (
    <div className="relative z-10">
      <div className="middle p-5 ">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-brandText to-transparent opacity-60"></div>
        <div className="bg-brandBg flex flex-row justify-between">
          <div className="flex flex-col items-start">
            <div>
              <Logo className="w-[100px] h-[100px]" />
            </div>
          </div>
          <div className="flex flex-col mt-5">
            <div className="flex flex-col items-end text-sm gap-2">
              <a href="https://discord.amitermed.com">Discord</a>
              <a href="https://telegram.amitermed.com">Telegram</a>
              <a href="https://status.amitermed.com">Status Page</a>
              <a href="/privacy">Privacy Policy</a>
              <a href="/tos">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
