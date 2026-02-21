"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import Image from "next/image";

export default function Hero() {
  useGSAP(() => {
    gsap.fromTo(
      "#hero-container",
      {
        opacity: 0,
        y: 0,
      },
      {
        opacity: 1,
        y: 20,
        stagger: 0.1,
        delay: 0.8,
      },
    );
  }, []);
  return (
    <section className="relative h-screen w-full ">
      <Image
        src="/bg-image-container.png"
        alt="hero image"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40 z-0" />

      <div
        id="hero-container"
        className=" absolute bottom-40 left-20 z-10 text-white text-left"
      >
        <div className="mb-8">
          <p className="text-[1rem] text-[1rem] mb-2">/ WELCOME TO MBEJET</p>
          <h1
            id="header-text"
            className="text-[42px] flex flex-col font-bold mb-2"
          >
            Your Home. <span className="">Your Comfort. Your Peace.</span>
          </h1>
          <p className="text-[1rem]">
            Where your dream comfort is made a reality
          </p>
        </div>

        <div className="flex items-center gap-2 ">
          <button className="bg-[#EDE2D0] text-[#212121] px-4 py-3 rounded-[8px] cursor-pointer">
            Explore Floor Plans
          </button>

          <button className="bg-[#fff] text-[#212121] px-4 py-3 rounded-[8px] cursor-pointer">
            Take a Tour
          </button>
        </div>
      </div>
    </section>
  );
}
