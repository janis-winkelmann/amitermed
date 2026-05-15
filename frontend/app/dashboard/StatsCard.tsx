"use client";

import { LinksPageData } from "@/constants/Strings";
import { Chip, Skeleton } from "@nextui-org/react";
import React from "react";



const StatsCard = ({ data }: any) => {
  return (
    <div className="grid grid-cols-1 grid-flow-row gap-5">
      <div className="text-2xl font-medium">Link Statistics</div>
      {/* if data is empty show empty card */}
      {data?.length === 0 ? (
        <div className="bg-cardColor border border-cardBorderColor rounded-lg flex flex-col gap-2 overflow-hidden p-5 text-center text-gray-500">{`No links found. Create a link first.`}</div>
      ) : null}
      {/* if data is not loaded show skeleton */}
      {!data ? <CardSkeletons /> : null}
      {/*  if data is loaded then hide skelton and show data */}
      {data?.map((item: any, index: number) => {
        return (
          <div
            key={index}
            className="bg-cardColor border border-cardBorderColor rounded-lg flex flex-col gap-2 overflow-hidden"
          >
            <div className="text-xl font-semibold p-3 border-b border-cardBorderColor">
              {item?.username}
            </div>
            <div className="flex flex-col p-3 gap-3">
              {/* Platform */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Platform</div>
                <div className="font-semibold text-sm">
                  <div className="capitalize flex flex-row-reverse items-center gap-2">
                    <div className="h-[22px] w-[22px rounded-md">
                      {getIcon(item?.platform, "23px")}
                    </div>
                    <div>{item?.platform}</div>
                  </div>
                </div>
              </div>
              {/* Status */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Status</div>
                <div className="font-semibold text-sm">
                  <Chip
                    className="capitalize"
                    color={item?.active ? "success" : "danger"}
                    size="sm"
                    variant="flat"
                  >
                    {item?.active ? "ACTIVE" : "TERMINATED"}
                  </Chip>
                </div>
              </div>
              {/* Copy Clicks */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Copy Clicks</div>
                <div className="font-semibold text-sm">
                  {item?.copy_username_clicks}
                </div>
              </div>
              {/* Open Clicks */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Open Clicks</div>
                <div className="font-semibold text-sm">{item?.open_profile_clicks}</div>
              </div>
              {/* Views */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Views</div>
                <div className="font-semibold text-sm">{item?.views}</div>
              </div>
              {/* Url */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Url</div>
                <div className="font-semibold text-sm">
                  <div className="capitalize font-medium text-sm text-blue-600">{`/${item?.url_id}`}</div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default StatsCard;

// getting icon with platform name
const getIcon = (platform: string, size: string) => {
  let icon = LinksPageData.find((link) => link.title === platform);

  return icon?.icon && React.cloneElement(icon.icon, { style: { height: size, width: size } });
};

const CardSkeletons = () => {
  return (
    <div className="flex flex-col gap-5">
      {["", "", "", ""]?.map((item: any, index: number) => {
        return (
          <div
            key={index}
            className="bg-cardColor border border-cardBorderColor rounded-lg flex flex-col gap-2 overflow-hidden"
          >
            <div className="text-xl font-semibold p-3 border-b border-cardBorderColor">
              <Skeleton className="rounded-md bg-gray-400 h-7 w-20"></Skeleton>
            </div>
            <div className="flex flex-col p-3 gap-3">
              {/* Platform */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Platform</div>
                <Skeleton className="rounded-md bg-gray-400 h-5 my-[0.5px]w-20"></Skeleton>
              </div>
              {/* Status */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Status</div>
                <Skeleton className="rounded-md bg-gray-400 h-5 my-[0.5px]w-28"></Skeleton>
              </div>
              {/* Copy Clicks */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Copy Clicks</div>
                <Skeleton className="rounded-md bg-gray-400 h-5 my-[0.5px]w-14"></Skeleton>
              </div>
              {/* Open Clicks */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Open Clicks</div>
                <Skeleton className="rounded-md bg-gray-400 h-5 my-[0.5px]w-16"></Skeleton>
              </div>
              {/* Views */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Views</div>
                <Skeleton className="rounded-md bg-gray-400 h-5 my-[0.5px]w-20"></Skeleton>
              </div>
              {/* Url */}
              <div className="flex flex-row items-center justify-between w-full">
                <div className="text-sm text-gray-400">Url</div>
                <Skeleton className="rounded-md bg-gray-400 h-5 my-[0.5px]w-28"></Skeleton>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
