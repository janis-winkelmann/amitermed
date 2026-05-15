"use client";

import { getSupabaseCookie } from "@/constants/Functions";
import { Skeleton } from "@nextui-org/react";
import { Activity, Eye, BarChart2, Link, Users } from "lucide-react";
import React, { useEffect, useState } from "react";
import StatsTable from "./StatsTable";
import StatsCard from "./StatsCard";

interface calculatedStatsProps {
  activeLinks: number | null;
  totalViews: number | null;
  globalLinks: number | null;
  globalUsers: number | null;
  globalViews: number | null;
}

const Page = () => {
  const [userStats, setUserStats] = useState<any>(null);
  const [calculatedStats, setCalculatedStats] = useState<calculatedStatsProps>({
    activeLinks: null,
    totalViews: null,
    globalLinks: null,
    globalUsers: null,
    globalViews: null,
  });

  useEffect(() => {
    (async () => {
      const response = await fetch(
        `https://api.amitermed.com/v1/user/statistics`,
        {
          method: "GET",
          headers: {
            Authorization: getSupabaseCookie(),
          },
        }
      ).then((res) => res.json());

      // console.log(response?.data);

      // setting users stats
      setUserStats(response?.data);

      // setting calculated stats
      const globalLinks = response?.data?.global_links;
      const globalUsers = response?.data?.global_users;
      const globalViews = response?.data?.global_views;
      const activeLinks = response?.data?.own_links?.reduce(
        (count: any, link: any) => (link.active ? count + 1 : count),
        0
      );
      const totalViews = response?.data?.own_links?.reduce(
        (count: any, link: any) => count + link.views,
        0
      );

      setCalculatedStats({
        activeLinks,
        totalViews,
        globalLinks,
        globalUsers,
        globalViews,
      });
    })();
  }, []);

  // Format number function
  function formatNumber(num: number): string {
    if (num >= 1000000) {
      return num < 10000000 ? (num / 1000000).toFixed(1) + 'M' : Math.floor(num / 1000000) + 'M';
    } else if (num >= 1000) {
      return num < 10000 ? (num / 1000).toFixed(1) + 'K' : Math.floor(num / 1000) + 'K';
    } else {
      return num.toString();
    }
  }

  // Format calculated stats
  const formattedActiveLinks = calculatedStats.activeLinks !== null ? formatNumber(calculatedStats.activeLinks) : null;
  const formattedTotalViews = calculatedStats.totalViews !== null ? formatNumber(calculatedStats.totalViews) : null;
  const formattedGlobalLinks = calculatedStats.globalLinks !== null ? formatNumber(calculatedStats.globalLinks) : null;
  const formattedGlobalUsers = calculatedStats.globalUsers !== null ? formatNumber(calculatedStats.globalUsers) : null;
  const formattedGlobalViews = calculatedStats.globalViews !== null ? formatNumber(calculatedStats.globalViews) : null;


  return (
    <div className="flex flex-col gap-5 pb-10">
      <div>
        <div className="text-3xl font-semibold">Dashboard</div>
        <div className="text-sm text-gray-500">{`You can view all of your statitics here.`}</div>
      </div>
      {/* boxes */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-5 grid-flow-row gap-5">
        {/* card 1 */}
        <div className="bg-cardColor border border-cardBorderColor p-5 rounded-lg flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between text-gray-400">
            <div className="font-medium">Your Active Links</div>
            <Activity size={18} />
          </div>
          <div className="">
            {calculatedStats?.activeLinks !== null ? (
              <div className="text-3xl font-semibold">
                {formattedActiveLinks}
              </div>
            ) : (
              <Skeleton className="rounded-md bg-gray-400 w-fit">
                <div className="text-gray-500 uppercase w-16 h-9"> </div>
              </Skeleton>
            )}
          </div>
        </div>
        {/* card 2 */}
        <div className="bg-cardColor border border-cardBorderColor p-5 rounded-lg flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between text-gray-400">
            <div className="font-medium">Your Views</div>
            <Eye size={18} />
          </div>
          <div className="">
            {calculatedStats?.totalViews !== null ? (
              <div className="text-3xl font-semibold">
                {formattedTotalViews}
              </div>
            ) : (
              <Skeleton className="rounded-md bg-gray-400 w-fit">
                <div className="text-gray-500 uppercase w-16 h-9"> </div>
              </Skeleton>
            )}
          </div>
        </div>
        {/* card 3 */}
        <div className="bg-cardColor border border-cardBorderColor p-5 rounded-lg flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between text-gray-400">
            <div className="font-medium">Global Views</div>
            <BarChart2 size={18} />
          </div>
          <div className="">
            {calculatedStats?.globalLinks !== null ? (
              <div className="text-3xl font-semibold">
                {formattedGlobalViews}
              </div>
            ) : (
              <Skeleton className="rounded-md bg-gray-400 w-fit">
                <div className="text-gray-500 uppercase w-16 h-9"> </div>
              </Skeleton>
            )}
          </div>
        </div>
        {/* card 4 */}
        <div className="bg-cardColor border border-cardBorderColor p-5 rounded-lg flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between text-gray-400">
            <div className="font-medium">Global Links</div>
            <Link size={18} />
          </div>
          <div className="">
            {calculatedStats?.globalLinks !== null ? (
              <div className="text-3xl font-semibold">
                {formattedGlobalLinks}
              </div>
            ) : (
              <Skeleton className="rounded-md bg-gray-400 w-fit">
                <div className="text-gray-500 uppercase w-16 h-9"> </div>
              </Skeleton>
            )}
          </div>
        </div>
        {/* card 5 */}
        <div className="bg-cardColor border border-cardBorderColor p-5 rounded-lg flex flex-col gap-2">
          <div className="flex flex-row items-center justify-between text-gray-400">
            <div className="font-medium">Global Users</div>
            <Users size={18} />
          </div>
          <div className="">
            {calculatedStats?.globalUsers !== null ? (
              <div className="text-3xl font-semibold">
                {formattedGlobalUsers}
              </div>
            ) : (
              <Skeleton className="rounded-md bg-gray-400 w-fit">
                <div className="text-gray-500 uppercase w-16 h-9"> </div>
              </Skeleton>
            )}
          </div>
        </div>
      </div>
      {/* Chart if its more than MD screens */}
      <div className="bg-cardColor border border-cardBorderColor p-5 rounded-lg flex-col gap-2 overflow-x-scroll noScrollBar hidden md:flex">
        <StatsTable data={userStats?.own_links} />
      </div>
      {/* BOXES if its less than MD screens */}
      <div className="md:hidden">
        <StatsCard data={userStats?.own_links} />
      </div>
    </div>
  );
};

export default Page;
