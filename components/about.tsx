"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import { Globe, Handshake, Key, TrendUp } from "phosphor-react";

export default function About() {
  useGSAP(() => {
    const aboutTimeline = gsap.timeline();
  }, []);
  return (
    <section className="bg-[#fff] flex flex-col gap-4 md:flex-row lg:flex-row px-6 md:px-12 my-15">
      <div className="flex flex-col md:flex-row items-start lg:items-center gap-10">
        <div className="md:w-1/2 lg:w-1/2 flex flex-col items-center md:items-start">
          <p className="text-[#BF6028] font-semibold uppercase">
            Fun Facts About
          </p>

          <h2 className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold">
            Our Impact
          </h2>

          <p className="text-sm md:text-[1rem] text-[#666] text-center md:text-left leading-7 mt-4 lg:w-[82%]">
            We've made it possible for more than 330 companies to support local
            causes around the world. We help companies expand their
            philanthropic footprint with global nonprofit vetting, grantmaking,
            charitable gift cards, and digital campaigns to power cause
            marketing, disaster response, and employee giving.
          </p>
          <button className="mt-6 bg-[#BF6028] text-white py-4 px-8 rounded-full font-semibold text-sm hover:bg-[#AADB65] transition duration-300 cursor-pointer">
            DONATION NOW
          </button>
        </div>

        <div className="w-full lg:w-1/2 grid grid-cols-2 md:grid-cols-2 gap-8">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <div className="bg-gradient-to-b from-[#E4EDFD] to-[#fff] p-5 rounded-full">
              <Globe
                className="text-[#BF6028] transition-transform duration-300 hover:scale-90"
                size={50}
              />
            </div>
            <div className="text-center md:text-left">
              <p className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold">
                10+
              </p>

              <p className="text-[#666]">years of service</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <div className="bg-gradient-to-b from-[#E4EDFD] to-[#fff] p-5 rounded-full">
              <TrendUp
                className="text-[#BF6028] transition-transform duration-300 hover:scale-90"
                size={50}
              />
            </div>
            <div className="text-center md:text-left">
              <p className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold">
                95%
              </p>

              <p className="text-[#666]">Client Success rate</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <div className="bg-gradient-to-b from-[#E4EDFD] to-[#fff]-100 px-5 py-6 rounded-full">
              <Key
                className="text-[#BF6028] transition-transform duration-300 hover:scale-90"
                size={50}
              />
            </div>
            <div className="text-center md:text-left">
              <p className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold">
                78
              </p>

              <p className="text-[#666]">Home Sales</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <div className="bg-gradient-to-b from-[#E4EDFD] to-[#fff]-100 px-5 py-6 rounded-full">
              <Handshake
                className="text-[#BF6028] transition-transform duration-300 hover:scale-90"
                size={60}
              />
            </div>
            <div className="text-center md:text-left">
              <p className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold">
                60
              </p>

              <p className="text-[#666]">Successful Property Handovers</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
