"use client";

import React from "react";
import { Popover, PopoverTrigger, PopoverContent, Button } from "@nextui-org/react";
import { Menu } from "lucide-react";
import { useSetRecoilState } from "recoil";
import { sidebarOpen } from "@/global/state";
import { modalState } from "@/global/modal-states";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Tooltip } from "@nextui-org/react";
import Link from "next/link";
import Image from "next/image";

const DashboardHeader = ({ session }: any) => {
  const setSidebar = useSetRecoilState(sidebarOpen);
  const supabase = createClientComponentClient();
  const router = useRouter();
  const [isLoading, setisLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setisLoading(true);
      await supabase.auth.signOut();
      router.push("/");

    } catch (error) {
      alert(`Failed To Logout!`);
    }
  };

  return (
    <div className="h-[60px] bg-brandBg flex items-center border-b border-gray-800">
      <div className="h-full px-2 w-full flex flex-row justify-between lg:justify-end items-center">
        {/* Close sidebar btn */}
        <div className="lg:hidden">
          <div onClick={() => setSidebar(true)} className="px-2">
            <Menu size={18} />
          </div>
        </div>
        {/* profile btn */}
        <div className="flex flex-row">

          <div className="h-full">
            <div className="h-full flex items-center">
              <Tooltip
                className="text-gray-700"
                // placement="left"
                showArrow={true}
                content={`Join our Discord community`}
              >
                <Link
                  href={`https://discord.amitermed.com`}
                  target="_blank"
                >
                  <div
                    className="flex flex-row items-center h-[48px] px-2 rounded-lg gap-4 cursor-pointer hover:bg-[#27272a]"
                  >
                    {/* image */}
                    <Image
                      className="h-[35px] w-[35px] rounded-md overflow-hidden"
                      alt="Discord image"
                      src={"/PNG/dc.webp"}
                      width={35}
                      height={35}
                    />
                  </div>
                </Link>
              </Tooltip>
            </div>
          </div>
          <div className="h-full">
            <div className="h-full flex items-center">
              <Tooltip
                className="text-gray-700"
                // placement="left"
                showArrow={true}
                content={`Join our Telegram community`}
              >
                <Link
                  href={`https://telegram.amitermed.com`}
                  target="_blank"
                >
                  <div
                    className="flex flex-row items-center h-[48px] px-2 rounded-lg gap-4 cursor-pointer hover:bg-[#27272a]"
                  >
                    {/* image */}
                    <Image
                      className="h-[35px] w-[35px] rounded-md overflow-hidden"
                      alt="Telegram image"
                      src={"/PNG/tg.webp"}
                      width={35}
                      height={35}
                    />
                  </div>
                </Link>
              </Tooltip>
            </div>
          </div>
          <div className="h-full">
            <div className="h-full flex items-center">
              <Popover
                placement="bottom-end"
                color="primary"
                radius="sm"
                backdrop="blur"
              >
                <PopoverTrigger>
                  <div
                    className="flex flex-row items-center h-[48px] px-2 rounded-lg gap-4 cursor-pointer hover:bg-[#27272a]"
                  >
                    {/* name and role */}
                    <div className="flex flex-col">
                      <div className="text-[15px] text-gray-100">
                        {session?.user_metadata?.full_name}
                      </div>
                      <div className="text-[12px] text-[#979797]">
                        {session?.user_metadata?.user_name}
                      </div>
                    </div>
                    {/* image */}
                    <Image
                      className="h-[35px] w-[35px] rounded-md overflow-hidden"
                      alt="user image"
                      src={session?.user_metadata?.avatar_url}
                      width={35}
                      height={35}
                    />
                  </div>
                </PopoverTrigger>
                <PopoverContent className="bg-[#0e1015] border-[#1e1f22] border-1 border-solid">
                  {(titleProps) => (
                    <div className="px-1 py-2">
                      <h1 className="font-bold" {...titleProps}>
                        Confirm Logout
                      </h1>
                      <div className="text-tiny">Click below to log out of your account.</div>
                      <Button
                        color="danger"
                        variant="shadow"
                        size="sm"
                        className="width-full mt-2"
                        isLoading={isLoading}
                        onPress={async () => await handleLogout()}
                      >
                        Logout
                      </Button>
                    </div>
                  )}
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;
