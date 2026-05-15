import React from "react";
import ProfileBox from "./ProfileBox";
import dynamic from "next/dynamic";
import { Link, Wand2 } from "lucide-react";
import { Button } from "@nextui-org/react";

const NoSSRProfileBox = dynamic(() => import("./ProfileBox"), { ssr: false });

const Page = async ({ params }: { params: { url_id: string } }) => {
  let fetchedData;
  try {
    const response = await fetch(
      `https://api.amitermed.com/v1/public/url_id`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url_id: params?.url_id }),
        cache: "no-store"
      }
    );

    const data = await response.json();

    fetchedData = data;

    console.log(`[SERVER_RESPONSE] at Public Url Page : `, data);
  } catch (error) {
    console.log(`[SERVER_ERROR] at Public Url Page : `, error);
  }

  return (
    <div className="w-full h-[100svh] flex items-center justify-center relative">
      <NoSSRProfileBox data={fetchedData} />

      {/* bottom water mark */}
      <a href="/login" className="absolute bottom-5 flex flex-row items-center">
        <Button
          variant="ghost"
          color="primary"
          radius="full"
          startContent={<Wand2 size={15} />}>
          {`Create your own page`}
        </Button>
      </a>
    </div>
  );
};

export default Page;

// export const dynamic = "force-dynamic";
