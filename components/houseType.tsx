"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";
import Image from "next/image";
import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface houseType {
  image: string;
  name: string;
  location: string;
  price: string;
  oldPrice: string;
}

const houses: houseType[] = [
  {
    image: "/houseType1-1.png",
    name: "North west abuja, Wuse 2",
    location: "Centenary city Airport road",
    price: "7m",
    oldPrice: "9.5m",
  },

  {
    image: "/houseType1-2.png",
    name: "4 bedroom terrace duplex",
    location: "Wuye",
    price: "10m",
    oldPrice: "12.5m",
  },

  {
    image: "/houseType1-3.png",
    name: "The Chateur",
    location: "Life camp, beside paradise estate",
    price: "7.5m",
    oldPrice: "8m",
  },

  {
    image: "/houseType1.png",
    name: "7 bedroom villa",
    location: "Cosgroove smart estate Guzape",
    price: "12m",
    oldPrice: "14m",
  },
];

export default function HouseType() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useGSAP(() => {
    gsap.set(cardsRef.current, {
      y: 100,
      opacity: 0,
    });

    gsap.to(cardsRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.8,
      ease: "power2.out",
      stagger: 0.15,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full flex items-center gap-4 px-12 mt-12"
    >
      {houses.map((house, index) => (
        <div
          ref={(el) => {
            if (el) cardsRef.current[index] = el;
          }}
          key={house.name}
          className="house-card w-full"
        >
          <div className="relative w-full h-[351px] rounded-[8px] mb-2">
            <Image
              src={house.image}
              fill
              alt="house image"
              className="rounded-[8px]"
            />
          </div>
          <div className="p-2">
            <h3 className="text-[1.125rem] font-medium">{house.name}</h3>
            <p className="text-[#737373]">{house.location}</p>
            <p className="flex item-center gap-2 text-[1.125rem] font-medium">
              <span className="line-through">{house.oldPrice}</span>
              {house.price}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
