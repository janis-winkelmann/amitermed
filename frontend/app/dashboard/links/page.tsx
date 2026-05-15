"use client";

import { Discord } from "@/assests/socials";
import { getLinks } from "@/constants/ApiFunctions";
import { modalState } from "@/global/modal-states";
import { Button, Chip, Skeleton } from "@nextui-org/react";
import { Link } from "lucide-react";
import React, { useEffect, useState, useRef } from "react";
import toast from "react-hot-toast";
import { useRecoilState } from "recoil";
import { LinksPageData } from "@/constants/Strings";
import { Tooltip } from "@nextui-org/react";
import { copyToClipboard } from "@/constants/Functions";
import { refetchData } from "@/global/state";

const LinkPage = () => {
  const [currentModal, setcurrentModal] = useRecoilState(modalState);
  const [isRefetchData, setRefetchData] = useRecoilState(refetchData);

  const [links, setLinks] = useState<any>([]);
  const [isLoading, setisLoading] = useState(true);

  const handleCreateLink = () => {
    setcurrentModal({ modalName: "CreateLinkModal" });
  };

  const handleEditLink = (fieldName: string) => {
    setcurrentModal({
      modalName: "EditLinkModal",
      modalData: { fieldName: fieldName },
    });
  };

  const handleLinkClick = (e: any, url_id: string) => {
    e.preventDefault();

    if (typeof window !== "undefined") {
      window.open(`/${url_id}`, "_blank");
    }
  }

  useEffect(() => {
    (async () => {
      const response = await getLinks();

      if (response?.error === 0) {
        setLinks(parseResponse(response?.data));
        setisLoading(false);
      } else {
        // showing error toast if error occured
        toast.error(response?.msg);
      }
    })();
  }, [isRefetchData]);

  return (
    <div className="flex flex-col">
      <div className="flex flex-row items-start justify-between">
        <div className="text-3xl font-medium">Links</div>
        <Button
          onPress={() => handleCreateLink()}
          variant="solid"
          color="primary"
          endContent={<Link size={14} />}
        >
          Create Link
        </Button>
      </div>
      {!isLoading && links?.length === 0 && (
        <div className="mt-5 flex flex-col gap-4 w-full">
          <div className="mx-auto">No links found. Click Create Link to get started.</div>
        </div>
      )}
      <div className="mt-5 flex flex-col gap-4">
        {isLoading &&
          ["", "", ""].map((link: any, index: number) => {
            return (
              <div
                key={index}
                className="rounded-xl bg-cardColor border border-cardBorderColor p-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex h-full items-center">
                  <Skeleton className="rounded-lg bg-gray-400">
                    <div className="h-[60px] w-[60px] bg-gray-600 rounded-lg"></div>
                  </Skeleton>
                  <div className="ml-4 flex flex-col justify-between py-1 gap-3">
                    <Skeleton className="rounded-md bg-gray-400">
                      <div className="text-gray-500 uppercase w-28 h-6"> </div>
                    </Skeleton>
                    <Skeleton className="rounded-md bg-gray-400 w-fit">
                      <div className="text-gray-500 uppercase w-16 h-4"> </div>
                    </Skeleton>
                  </div>
                </div>
                <div className="flex flex-row gap-2 items-end w-full sm:w-fit mr-2">
                  <Skeleton className="rounded-xl bg-gray-400 w-full">
                    <Button
                      className="w-full sm:w-fit"
                      variant="flat"
                      color="primary"
                    >
                      Edit
                    </Button>
                  </Skeleton>
                  <Skeleton className="rounded-xl bg-gray-400 w-full">
                    <Button
                      className="w-full sm:w-fit"
                      variant="flat"
                      color="primary"
                    >
                      Copy Link
                    </Button>
                  </Skeleton>
                </div>
              </div>
            );
          })}
        {!isLoading &&
          links.map((link: any, index: number) => {
            return (
              <div
                key={index}
                className="rounded-xl bg-cardColor border border-cardBorderColor p-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="flex h-full items-center">
                  <div className="h-[60px] w-[60px] rounded-lg grid place-items-center">
                    {getIcon(link?.platform, "60px")}
                  </div>
                  <div className="ml-4 flex flex-col justify-between h-full">
                    <div className="flex flex-row items-start gap-2">
                      <div className="text-gray-500 uppercase text-sm">{`Active ${link?.platform}`}</div>
                      <Chip className="cursor-pointer" color="primary" variant="flat" size="sm" onClick={(e) => handleLinkClick(e, link?.platform_data?.url_id)}>
                        {`/${link?.platform_data?.url_id}`}
                      </Chip>
                    </div>
                    <div className="text-lg font-medium">
                      {link?.platform_data?.username}
                    </div>
                  </div>
                </div>
                <div className="flex flex-row gap-2 items-end w-full sm:w-fit mr-2">
                  <Button
                    className="w-full sm:w-fit"
                    variant="flat"
                    color="primary"
                    size="sm"
                    onPress={() => handleEditLink(link?.platform)}
                  >
                    Edit
                  </Button>
                  <Tooltip
                    className="text-gray-700"
                    // placement="left"
                    showArrow={true}
                    content={`amitermed.com/${link?.platform_data?.url_id}`}
                  >
                    <Button
                      className="w-full sm:w-fit"
                      variant="solid"
                      color="primary"
                      size="sm"
                      onPress={async () => {
                        const isCopied = await copyToClipboard(
                          `https://amitermed.com/${link?.platform_data?.url_id}`
                        );
                        if (isCopied) {
                          toast.success("Copied to clipboard");
                        } else {
                          toast.error("Something went wrong trying to copy the link");
                        }
                      }}
                    >
                      Copy Link
                    </Button>
                  </Tooltip>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default LinkPage;

// parsing the response from api and converting it to rendered format

const parseResponse = (response: any) => {
  let parsedArray = [];

  for (const platform in response) {
    parsedArray.push({
      platform: platform,
      platform_data: response[platform],
    });
  }

  return parsedArray;
};

// getting icon with platform name
const getIcon = (platform: string, size: string) => {
  let icon = LinksPageData.find((link) => link.title === platform);

  return icon?.icon && React.cloneElement(icon.icon, { style: { height: size, width: size } });
};
