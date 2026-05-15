"use client";

import React from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
  Spinner,
  Chip,
} from "@nextui-org/react";
import { LinksPageData } from "@/constants/Strings";
import Link from "next/link";

const StatsTable = ({ data }: any) => {
  var tableHeight = "min-h-[200px]"
  if (data) {
    tableHeight = "min-h-[0px]"
  }

  return (
    <div className="dark">
      <Table
        classNames={{
          table: tableHeight,
        }}
        removeWrapper
        aria-label="Example static collection table"
      >
        <TableHeader>
          <TableColumn>PLATFORM</TableColumn>
          <TableColumn>STATUS</TableColumn>
          <TableColumn>USERNAME</TableColumn>
          <TableColumn>URL</TableColumn>
          <TableColumn>VIEWS</TableColumn>
          <TableColumn>COPY CLICKS</TableColumn>
          <TableColumn>PROFILE CLICKS</TableColumn>
        </TableHeader>
        <TableBody
          emptyContent={!data ? null : `No links found. Create a link first.`}
          isLoading={!data}
          loadingContent={<Spinner label="Loading..." />}
          className="dark"
        >
          {data?.map((row: any, index: number) => (
            <TableRow key={index} className="">
              <TableCell>
                <div className="capitalize flex flex-row items-center gap-2">
                  <div className="h-[22px] w-[22px] rounded-md">
                    {getIcon(row?.platform, "22px")}
                  </div>
                  <div>{row?.platform}</div>
                </div>
              </TableCell>
              <TableCell>
                <Chip
                  className="capitalize"
                  color={row?.active ? "success" : "danger"}
                  size="sm"
                  variant="flat"
                >
                  {row?.active ? "ACTIVE" : "TERMINATED"}
                </Chip>
              </TableCell>
              <TableCell>{row?.username}</TableCell>
              <TableCell>
                <Link
                  href={`/${row?.url_id}`}
                  target="_blank"
                >
                  <Chip size="md" variant="light" color="primary">
                    {`/${row?.url_id}`}
                  </Chip>
                </Link>
              </TableCell>
              <TableCell>{row?.views}</TableCell>
              <TableCell>{row?.copy_username_clicks}</TableCell>
              <TableCell>{row?.open_profile_clicks}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default StatsTable;

// getting icon with platform name
const getIcon = (platform: string, size: string) => {
  let icon = LinksPageData.find((link) => link.title === platform);

  return icon?.icon && React.cloneElement(icon.icon, { style: { height: size, width: size } });
};
