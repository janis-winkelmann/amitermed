import React from "react";
import AnimatedBadge from "../myui/AnimatedBadge";
import { ChevronRight } from "lucide-react";
import { Sparkles, Sparkles2 } from "@/assests/svgs";
import { Button } from "@nextui-org/react";
import Link from "next/link";

const Hero = () => {
  return (
    <div id="home" className="px-4 relative z-20">
      {/* content */}
      <div className="middle">
        <div className="w-full h-[calc(100svh-250px)] items-center justify-center flex flex-col">
          {/* a top badge */}
          <div className="relative">
            <Sparkles className="sparkles-floating1 absolute w-[15px] h-[15px] text-white/50 right-[-30px] top-[-20px]" />
            <AnimatedBadge
              icon={<ChevronRight size={14} />}
              iconSide="right"
              showIcon={true}
              text="Introducing Am I Termed"
            />
          </div>
          {/* big text */}
          <div className="mt-10 flex flex-col items-center MonumentExtendedRegular text-[40px] leading-[50px] sm:text-[60px] sm:leading-[70px] md:text-[100px] md:leading-[110px] relative text-center z-10">
            {/* sparkles */}
            <Sparkles className="sparkles-floating2 absolute w-[40px] h-[40px] text-brand left-[100px] top-[-190px] sm:top-[-90px]" />
            <Sparkles className="sparkles-floating3 absolute w-[60px] h-[60px] text-white/15 left-[-100px] bottom-[-120px]" />
            <Sparkles className="sparkles-floating4 absolute w-[25px] h-[25px] text-white/20 right-[200px] bottom-[-120px]" />
            {/* content */}
            <div>Tired of being</div>
            <div style={{ background: `linear-gradient(to right, rgb(0, 100, 220), rgb(0, 145, 255))`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }} className="">
              Termed?
            </div>
          </div>
          {/* a description */}
          <div className="mb-6 text-sm text-gray-500 max-w-[500px] text-center">
            {`Stop losing touch. Connect seamlessly with one click and let everyone know your new account. Stay connected, effortlessly.`}
          </div>
          {/* get started button */}
          <div className="mt-5 text-sm relative">
            <Sparkles className="sparkles-floating5 absolute w-[15px] h-[15px] text-white/80 bottom-[-120px]" />
            <Link href="/login">
              <Button className="bg-gradient-to-tr from-brand to-brand/80 text-brandText shadow-lg shadow-brand/20">
                Sign Up in 1-Click
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
