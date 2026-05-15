import { LogoIcon } from "@/assests/svgs";
import { Button } from "@nextui-org/react";
import { BarChart3, ExternalLink, SmilePlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const ServiceView = () => {
  return (
    <div id="about" className="pt-20 relative">
      <div className="hidden md:block top-gradient-shadow-blue absolute top-0 left-52 h-[500px] w-[500px] opacity-60" />
      <div className="px-4 overflow-hidden ">
        <div className="middle px-4">
          <div className="flex flex-col md:flex-row gap-5">
            {/* Left container */}
            <div className="min-w-[50%] md:w-1/2 flex flex-col z-10">
              <div className="mt-10 flex flex-col gap-5">
                {/* Top Thingy */}
                <div className="sm:ml-3.5 flex flex-row items-center gap-3">
                  <div className="flex flex-row items-center">
                    <LogoIcon className="w-[35px] h-[35px]" />
                    <div className="text-brand font-semibold tracking-tighter">
                      Dashboard
                    </div>
                  </div>
                  <div className="w-[1px] h-[14px] bg-gray-500" />
                  <div className="text-brand/80 text-sm">Easy To Use</div>
                </div>
                {/* Main Title */}
                <div className="sm:ml-3.5 flex flex-col text-[35px] sm:text-[50px]  sm:leading-[65px] font-semibold">
                  <div className="tracking-tighter">Lost your account?</div>
                  <div className="tracking-tighter">
                    Easily <span className="text-brand">Redirect</span> people to your new profile.
                  </div>
                </div>
                {/* description */}
                <div className="sm:ml-3.5 text-gray-500 max-w-[500px] tracking-tight">
                  {`Seamlessly manage your accounts in seconds, with zero risk of impersonation. Gain unparalleled control, optimization, and performance enhancements. Elevate your success.`}
                </div>
                {/* explore */}
                <Link href="/BTqTzA" target="_blank" className="w-fit">
                  <Button
                    color="primary"
                    variant="light"
                    endContent={<ExternalLink size={16}/>}
                  >
                    See a Live Example
                  </Button>
                </Link>
              </div>
              <div className="mt-5 flex flex-col sm:flex-row gap-5">
                <div className="shadow-lg bg-brandBg sm:w-1/2 border border-gray-800 rounded-xl flex flex-col p-5 gap-4">
                  <div className="text-[#0091ff]">
                    <SmilePlus />
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold">Easy To Use</div>
                    <div className="text-gray-500">{`Our user-friendly dashboard guarantees a seamless experience, empowering you to efficiently manage your accounts with ease.`}</div>
                  </div>
                </div>
                <div className="shadow-lg bg-brandBg sm:w-1/2 border border-gray-800 rounded-xl flex flex-col p-5 gap-4">
                  <div className="text-[#0091ff]">
                    <BarChart3 />
                  </div>
                  <div className="text-sm">
                    <div className="font-semibold">
                      Next-Level Insights
                    </div>
                    <div className="text-gray-500">{`Gain deep insights into the performance of your links by tracking the number of views and clicks. Experience superior analytics for enhanced decision-making.`}</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Right container */}
            <div className="w-full relative flex items-center">
              {/* Image for mobile screens */}
              <Image
                className="h-full md:max-w-max md:hidden"
                alt="dashboard image"
                src="/dashboard.png"
                width={1280}
                height={720}
              />
              {/* Image for Pc Screens */}
              <div className="hidden md:block md:absolute h-full top-0 left-5 w-full">
                <div className="h-full w-full bg-gradient-to-tr from-gray-800 via-transparent to-transparent rounded-xl p-[1px] ">
                  <div className="h-full w-full bg-brandBg rounded-xl">
                    <div className="h-full w-full bg-gradient-to-tr from-brandText/0 via-transparent to-transparent rounded-xl">
                      <div className="h-full w-full relative min-w-min">
                        <div className="absolute top-0 left-0 bottom-0 right-0 w-full h-full bg-gradient-to-r from-transparent via-brandBg/50 to-brandBg" />
                        <Image
                          className="h-full max-w-max shadow-md rounded-xl"
                          alt="dashboard image"
                          src="/dashboard.png"
                          width={1920}
                          height={1080}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceView;
