"use client";

import { cn } from "@/lib/utils";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@nextui-org/react";
import { ExternalLink } from "lucide-react";

interface ReviewDataProps {
  imageLink: string;
  reviewLink: string;
  name: string;
  username: string;
  text: string[];
}

const FirstReviewData = [
  {
    imageLink: "/Icons/review_2.webp",
    reviewLink: "https://www.trustpilot.com/reviews/661833aa13226a2ab90d589c",
    name: "Amitermed is essential",
    username: "CrackerBites",
    text: [
      "Amitermed is essential. It's perfect for everybody that participates in actions which their account might get banned, so why start over? Just redirect everybody to your new main with a link in your bio easy as that. This service does exactly what it advertises, and the privacy policy is very robust. No complaints from me would recommend.",
    ],
  },
];

const SecondReviewData = [
  {
    imageLink: "/Icons/review_1.webp",
    reviewLink: "https://www.trustpilot.com/reviews/661833f1f54f261fa9eecc7b",
    name: "amitermed is really good",
    username: "Zuot",
    text: [
      "amitermed is really good and very important for me. I always get falsely termed from discord and lose all my friends. But amitermed helped me to change that, from now I can just have it in my bio and when I'm not responding, people just can check if I'm termed and then add me to a new account. Also amitermed supports other platforms like: Telegram, github and twitch. And the owner is adding more platforms soon, I can't wait to use it everywhere. I strongly recommend this website for everyone.",
    ],
  },
];

const ThirdReviewData = [
  {
    imageLink: "/Icons/review_3.webp",
    reviewLink: "",
    name: "Amazing Service",
    username: "Catlover",
    text: [
      "I've been using the service since the beginning, and it's helpful to have some sort of recovery page in case of term, which I have to deal with on a regular basis. 10/10",
    ],
  },
  {
    imageLink: "/Icons/review_4.webp",
    reviewLink: "",
    name: "10/10",
    username: "Random Name",
    text: [
      "10/10 would suck again",
    ],
  },
];

const Reviews = () => {
  return (
    <div id="reviews" className="px-4">
      <div className="flex flex-col items-center">
      <div className="text-[18px] sm:text-[25px] font-medium tracking-tighter">
          What people say about us
          </div>
          <div className="font-semibold text-[35px] sm:text-[50px] text-brand tracking-tighter">
          Reviews
          </div>
        {/* cards */}
        <div className="mt-20 grid grid-flow-row sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="flex flex-col gap-4">
            {FirstReviewData?.map((item: ReviewDataProps, index: number) => (
              <ReviewCard key={index} data={item} />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {SecondReviewData?.map((item: ReviewDataProps, index: number) => (
              <ReviewCard key={index} data={item} />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {ThirdReviewData?.map((item: ReviewDataProps, index: number) => (
              <ReviewCard key={index} data={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;

const ReviewCard = (props: { data: ReviewDataProps }) => {
  return (
    <div
      className={
        "p-[1px] bg-gray-800 via-transparent to-transparent rounded-lg"
      }
    >
      <div
        className={cn(
          "p-5 rounded-lg w-full sm:max-w-[350px] flex flex-col bg-[#04050c]"
        )}
      >
        <div className="flex flex-row items-center">
          <div>
            <Image
              src={props.data.imageLink}
              alt="profile"
              width={50}
              height={50}
              className="rounded-full w-[50px] h-[50px]"
            />
          </div>
          <div className="ml-3">
            <div className="font-semibold">{props.data.name}</div>
            <div className="text-sm opacity-60">{props.data.username}</div>
          </div>
        </div>
        <div className="mt-4 flex-1 text-sm opacity-60 flex flex-col gap-4 w-full">
          {props.data.text.map((item: string, index: number) => (
            <div key={index}>{item}</div>
          ))}
        </div>
        {props.data.reviewLink && (
          <Link href={props.data.reviewLink} target="_blank" className="w-fit mt-1">
            <Button
              color="primary"
              variant="light"
              className="pl-0"
              endContent={<ExternalLink size={16}/>}
            >
              View on Trustpilot 
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
};
