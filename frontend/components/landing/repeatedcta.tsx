import { Button } from "@nextui-org/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const RepeatedCta = () => {
  return (
    <div className="px-4">
      <div className="middle pt-[200px] pb-[100px]">
        <div className="pb-14 relative">
          <Image
            className="opacity-60 absolute top-[-150px] z-0"
            src="/PNG/gridbg.png"
            width={1216}
            height={600}
            alt="cta-bg"
          />
          <div className="flex flex-col items-center w-full gap-2">
            <div className="text-center">
              <div className="text-[20px] sm:text-[50px] sm:leading-[60px] font-bold tracking-tighter">
              Frustrated by Terminations?
              </div>
              <div className="text-[40px] font-bold leading-[50px] tracking-tighter">
                We can <span className="text-brand">Fix That</span> for you.
              </div>
            </div>
            <div className="mb-5 text-sm text-gray-500 max-w-[500px] text-center">
              {`Simplify the process of notifying others about your termination and redirect them to your new account effortlessly, with our service.`}
            </div>
            <div className="mt-10">
              <div className="relative">
                <div className="absolute bg-gradient-to-tr from-brand to-purple-500 top-0 left-0 right-0 bottom-0 h-full w-full rounded-2xl blur-2xl"></div>
                <div className="p-1 bg-white rounded-2xl bg-opacity-15 relative">
                  <Link href="/login">
                    <Button color="default">Sign Up for Free</Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RepeatedCta;
