"use client";

import { Button } from "@nextui-org/react";
import React, { useState } from "react";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import Image from "next/image";
import { LinksPageData } from "@/constants/Strings";
import { LogoIcon, GoogleLogo } from "@/assests/svgs";
import { Provider } from "@supabase/supabase-js";

interface SupabaseAuthOptionsProps {
  provider: Provider;
  title: string;
  icon: React.ReactNode;
}

const getIcon = (platform: string, size: string) => {
  let icon = LinksPageData.find((link) => link.title === platform);

  return icon?.icon && React.cloneElement(icon.icon, { style: { height: size, width: size }, fgColor: "#000000"});
};

const SupabaseAuthOptions: SupabaseAuthOptionsProps[] = [
  {
    provider: "twitch",
    title: "Sign in with Twitch",
    icon: getIcon("twitch", "30px"),
  },
  {
    provider: "github",
    title: "Sign in with Github",
    icon: getIcon("github", "30px"),
  },
  {
    provider: "google",
    title: "Sign in with Google",
    icon: <GoogleLogo className="h-[18px] w-[30px]"/>,
  },
];

const Page = () => {
  const supabase = createClientComponentClient();
  const [isLoading, setisLoading] = useState("");

  const handleLogin = async (provider: Provider) => {
    setisLoading(provider);

    await supabase.auth.signInWithOAuth({
      provider: provider,
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_BASE_URL}/auth/callback`,
      },
    });
  };

  return (
    <div className="h-[100svh] flex items-center justify-center px-4">
      <div className="bg-[#121216] w-full max-w-[400px] rounded-xl">
        <div className="h-full w-full rounded-xl overflow-hidden relative flex flex-col items-center">
          {/* blue shadow */}
          <div className="absolute top-[-200px] login-gradient h-[300px] w-[300px] rounded-full opacity-80"></div>
          <Image
            className="opacity-60 absolute top-[-220px] z-0 w-[400px] h-[400px] object-cover"
            src="/PNG/gridbg.png"
            width={1216}
            height={600}
            alt="cta-bg"
          />
          {/* content */}
          <div className="z-50 py-14 flex flex-col items-center w-full gap-5 px-4">
            <div className="bg-[#121216] h-[70px] w-[70px] rounded-full shadow-md">
              <LogoIcon />
            </div>
            <div className="text-center">
              <div className="text-[25px] font-medium">Welcome Back</div>
              <div className="text-sm text-gray-500 font-medium">
                Please select any method to proceed
              </div>
            </div>
            <div className="mt-8 w-full max-w-[250px] flex flex-col gap-3">
              {SupabaseAuthOptions?.map(
                ({ icon, provider, title }, index: number) => {
                  return (
                    <Button
                      key={index}
                      isLoading={isLoading === provider}
                      onPress={async () => await handleLogin(provider)}
                      fullWidth={true}
                      className="bg-white rounded-md font-medium"
                      startContent={isLoading === provider ? null : icon}
                    >
                      {title}
                    </Button>
                  );
                }
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;