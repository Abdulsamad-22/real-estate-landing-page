"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import { Globe, Handshake, Key, TrendUp } from "phosphor-react";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/all";

export default function About() {
  const sectionRef = useRef<HTMLDivElement | null>(null);

  function animateCount(el: HTMLElement, value: number, suffix: string) {
    gsap.fromTo(
      el,
      { innerText: 0 },
      {
        innerText: value,
        duration: 2,
        ease: "power1.out",
        snap: { innerText: 1 },
        onUpdate: function () {
          el.innerText = Math.floor(Number(el.innerText)) + suffix;
        },
      },
    );
  }

  function resetCount(el: HTMLElement, suffix: string) {
    el.innerText = "0" + suffix;
  }

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });

      tl.from(".about-text", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });

      tl.from(
        ".stat-card",
        {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
        },
        "-=0.6",
      );

      tl.from(
        ".stat-icon",
        {
          scale: 0.8,
          opacity: 0,
          duration: 0.6,
          stagger: 0.2,
          ease: "back.out(1.7)",
        },
        "-=0.8",
      );

      // Number count animation
      gsap.utils.toArray<HTMLElement>(".stat-number").forEach((el) => {
        const value = Number(el.dataset.value);
        const suffix = el.dataset.suffix || "";

        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          onEnter: () => animateCount(el, value, suffix),
          onEnterBack: () => animateCount(el, value, suffix),
          onLeave: () => resetCount(el, suffix),
          onLeaveBack: () => resetCount(el, suffix),
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#fff] flex flex-col gap-4 md:flex-row lg:flex-row px-6 md:px-12 mb-30"
    >
      <div className="flex flex-col md:flex-row items-start lg:items-center gap-10">
        <div className="md:w-1/2 lg:w-1/2 flex flex-col items-center md:items-start about-text">
          <p className="text-[#BF6028] font-semibold uppercase">
            Fun Facts About
          </p>

          <h2 className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold">
            Our Impact
          </h2>

          <p className="text-sm md:text-[1rem] text-[#666] text-center md:text-left leading-7 mt-4 lg:w-[82%]">
            At Elora Homes, we make buying, selling, and investing in property
            simple and transparent. We work closely with homeowners, first-time
            buyers, and investors to find spaces that fit their goals and
            budget. With local market insight, careful property selection, and
            hands-on support from start to finish, we help our clients move
            forward with confidence and secure real estate opportunities that
            truly add long-term value.
          </p>
          {/* <button className="mt-6 bg-[#BF6028] text-white py-4 px-8 rounded-full font-semibold text-sm hover:bg-[#AADB65] transition duration-300 cursor-pointer">
            DONATION NOW
          </button> */}
        </div>

        <div className="w-full lg:w-1/2 grid grid-cols-2 md:grid-cols-2 gap-8">
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 stat-card">
            <div className="bg-gradient-to-b from-[#E4EDFD] to-[#fff] p-5 rounded-full stat-icon">
              <Globe
                className="text-[#BF6028] transition-transform duration-300 hover:scale-90"
                size={50}
              />
            </div>
            <div className="text-center md:text-left">
              <p
                data-value="10"
                data-suffix="+"
                className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold stat-number"
              >
                0+
              </p>

              <p className="text-[#666]">years of service</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 stat-card">
            <div className="bg-gradient-to-b from-[#E4EDFD] to-[#fff] p-5 rounded-full stat-icon">
              <TrendUp
                className="text-[#BF6028] transition-transform duration-300 hover:scale-90"
                size={50}
              />
            </div>
            <div className="text-center md:text-left">
              <p
                data-value="95"
                data-suffix="%"
                className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold stat-number"
              >
                0%
              </p>

              <p className="text-[#666]">Client Success rate</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 stat-card">
            <div className="bg-gradient-to-b from-[#E4EDFD] to-[#fff]-100 px-5 py-6 rounded-full stat-icon">
              <Key
                className="text-[#BF6028] transition-transform duration-300 hover:scale-90"
                size={50}
              />
            </div>
            <div className="text-center md:text-left">
              <p
                data-value="78"
                className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold stat-number"
              >
                0
              </p>

              <p className="text-[#666]">Home Sales</p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 stat-card">
            <div className="bg-gradient-to-b from-[#E4EDFD] to-[#fff]-100 px-5 py-6 rounded-full stat-icon">
              <Handshake
                className="text-[#BF6028] transition-transform duration-300 hover:scale-90"
                size={60}
              />
            </div>
            <div className="text-center md:text-left">
              <p
                data-value="60"
                className="text-[2rem] md:text-[2.625rem] lg:text-[3.125rem] font-bold stat-number"
              >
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
