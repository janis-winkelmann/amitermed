"use client";

import { LinksPageData } from "@/constants/Strings";
import { cn } from "@/lib/utils";
import { Button, Tooltip } from "@nextui-org/react";
import {
  Check,
  Copy,
  Cross,
  ExternalLink,
  Home,
  MoveRight,
  X,
} from "lucide-react";
import React from "react";
import toast from "react-hot-toast";


const ProfileBox = ({ data }: any) => {
  return (
    <div className="w-full px-6 flex items-center justify-center">
      {/* show active box if user is active */}
      {data?.data?.is_active === true && <GreenProfileBox data={data} />}
      {/* show terminated box if user is not active */}
      {data?.data?.is_active === false && <RedProfileBox data={data} />}
      {/* show this div if no user is found */}
      {data?.error === 1 && (
        <div className="bg-cardColor border rounded-3xl border-cardBorderColor p-5 flex flex-col items-center w-full max-w-[500px] gap-5">
          <div className="text-3xl sm:text-4xl font-medium text-center">
            {`Link not found`}
          </div>
          <div className="py-1 px-2 text-9xl font-medium mx-2 flex flex-row items-center gap-2 pl-3">{`404`}</div>
          <div className="text-gray-400 max-w-[400px] text-center text-sm">{`The link you were looking for doesn't exist.`}</div>
          <div className="flex flex-col sm:flex-row gap-5 w-full items-center">
            <Button
              onPress={() => {
                if (typeof window !== "undefined") {
                  window.location.href = "/";
                }
              }}
              variant="solid"
              color="primary"
              fullWidth
              startContent={<Home size={15} />}
            >
              {`Home`}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileBox;

// getting icon with platform name
const getIcon = (platform: string) => {
  let icon = LinksPageData.find((link) => link.title === platform);

  return icon?.icon;
};

const GreenProfileBox = ({ data }: any) => {
  const getActiveHeadline = () => {
    const array = [
      "Everything's good!",
      "All functional here",
      "No worries, all good here",
      "I'm not termed",
      "Everything's fine here"
    ];

    return array[Math.floor(Math.random() * array.length)];
  };

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  return (
    <div className="bg-cardColor border rounded-3xl border-cardBorderColor p-5 flex flex-col items-center w-full max-w-[600px] gap-5">
      <div className="text-3xl sm:text-4xl font-medium text-center">
        {getActiveHeadline()}
      </div>
      <div className="py-1 px-2 border border-green-500 rounded-md text-lg text-green-500 font-medium mx-2 flex flex-row items-center gap-2 pl-3 max-w-[320px] ">
        <div className="truncate">{data?.data?.url_id_username}</div>
        <Check size={18} />
      </div>
      <div className="text-gray-400 max-w-[400px] text-center text-sm">{`The ${capitalizeFirstLetter(data?.data?.platform)} account ${data?.data?.active_username} is currently active. Contact me below, if you want.`}</div>
      <div className="flex flex-col sm:flex-row gap-5 w-full items-center">
        <Button
          onPress={() => {
            if (typeof window !== "undefined") {
              try {
                navigator.clipboard.writeText(data?.data?.active_username);
                toast.success("Copied to clipboard");
              } catch (error) {
                toast.error("Something went wrong trying to copy the username");
              }
            }

            const url_id = window.location.href.split("/")[3];
            try {
              fetch(
                `https://api.amitermed.com/v1/tmtry/cuc`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({ url_id: url_id }),
                }
              );

            } catch (error) {
              console.log(error);
            }
          }}
          className="capitalize"
          variant="flat"
          color="success"
          fullWidth
          startContent={<Copy size={15} />}
        >
          {`Copy ${data?.data?.platform} Username`}
        </Button>
        <Tooltip
          className="text-black font-medium"
          isDisabled={!data?.data?.open_profile_button_disabled}
          showArrow
          content={`${data?.data?.platform} doesn't have URL`}
        >
          <Button
            onPress={() => {
              if (typeof window !== "undefined") {
                window.open(data?.data?.active_username_url, "_blank");
              }

              const url_id = window.location.href.split("/")[3];
              try {
                fetch(
                  `https://api.amitermed.com/v1/tmtry/opc`,
                  {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ url_id: url_id }),
                  }
                );

              } catch (error) {
                console.log(error);
              }
            }}
            variant="solid"
            color="success"
            fullWidth
            className="capitalize"
            isDisabled={data?.data?.open_profile_button_disabled}
            startContent={<ExternalLink size={15} />}
          >
            {`Open ${data?.data?.platform} Profile`}
          </Button>
        </Tooltip>
      </div>
    </div>
  );
};

const RedProfileBox = ({ data }: any) => {
  const getTermedHeadline = () => {
    const array = [
      "Oops... I'm termed",
      "Add my new account",
      "I'm terminated",
      "Terminated, but not defeated"
    ];

    return array[Math.floor(Math.random() * array.length)];
  };

  const capitalizeFirstLetter = (string: string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  }

  return (
    <div className="bg-cardColor rounded-3xl border border-cardBorderColor p-5 flex flex-col items-center w-full max-w-[600px] gap-5 ">
      <div className="text-3xl sm:text-4xl font-medium text-center">
        {getTermedHeadline()}
      </div>
      <div className="flex flex-col sm:flex-row items-center gap-2">
        <div className="py-1 px-2 border border-red-500 rounded-md text-lg text-red-500 font-medium mx-2 flex flex-row items-center gap-2 pl-3 max-w-[250px] ">
          <div className="truncate">{data?.data?.url_id_username}</div>
          <X size={18} className="min-w-[20px] min-h-[20px]" />
        </div>
        <div className="text-white">
          <MoveRight className={"rotate-90 sm:rotate-0"} />
        </div>
        <div className="py-1 px-2 border border-green-500 rounded-md text-lg text-green-500 font-medium mx-2 flex flex-row items-center gap-2 pl-3 max-w-[250px]">
          <div className="truncate">{data?.data?.active_username}</div>
          <Check size={18} />
        </div>
      </div>
      <div className="text-gray-400 max-w-[400px] text-center text-sm">{`The ${capitalizeFirstLetter(data?.data?.platform)} account ${data?.data?.url_id_username} was terminated / lost. Contact me on my new account ${data?.data?.active_username} below.`}</div>
      <div className="flex flex-col sm:flex-row gap-5 w-full items-center">
        <Button
          variant="flat"
          color="primary"
          className="capitalize"
          onPress={() => {
            if (typeof window !== "undefined") {
              try {
                navigator.clipboard.writeText(data?.data?.active_username);
                toast.success("Copied to clipboard");
              } catch (error) {
                toast.error("Something went wrong trying to copy the username");
              }
            }

            const url_id = window.location.href.split("/")[3];
            try {
              fetch(
                `https://api.amitermed.com/v1/tmtry/cuc`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({ url_id: url_id }),
                }
              );

            } catch (error) {
              console.log(error);
            }
          }}
          fullWidth
          startContent={<Copy size={15} />}
        >
          {`Copy ${data?.data?.platform} Username`}
        </Button>
        <Tooltip
          className="text-black font-medium"
          isDisabled={!data?.data?.open_profile_button_disabled}
          showArrow
          content={`${data?.data?.platform} doesn't have URL`}
        >
          <Button
            onPress={() => {
              if (typeof window !== "undefined") {
                window.open(data?.data?.active_username_url, "_blank");
              }

              const url_id = window.location.href.split("/")[3];
              try {
                fetch(
                  `https://api.amitermed.com/v1/tmtry/opc`,
                  {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ url_id: url_id }),
                  }
                );

              } catch (error) {
                console.log(error);
              }
            }}
            variant="solid"
            color="primary"
            className="capitalize"
            fullWidth
            isDisabled={data?.data?.open_profile_button_disabled}
            startContent={<ExternalLink size={15} />}
          >
            {`Open ${data?.data?.platform} Profile`}
          </Button>
        </Tooltip>
      </div>
    </div>
  );
};
