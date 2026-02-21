"use client";
import Link from "next/link";
import Image from "next/image";
// import { MagnifyingGlass, List } from "@phosphor-icons/react";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap/all";

export default function Navbar() {
  useGSAP(() => {
    const navTween = gsap.timeline({
      scrollTrigger: {
        trigger: "nav",
        start: "bottom top",
      },
    });

    navTween.fromTo(
      "nav",
      {
        backgroundColor: "#f3f3f3",
      },
      {
        backgroundColor: "#f3f3f350",
        // backgroundFilter: "blur(10px)",
        opacity: "blur(10px)",
        duration: 1,
        ease: "power1.inOut",
      },
    );
  }, []);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  // Disable page scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "auto";
  }, [isMenuOpen]);

  // useEffect(() => {
  //   const handleClick = () => {
  //     setIsMenuOpen(false);
  //   };

  //   if (isMenuOpen) {
  //     document.body.addEventListener("click", handleClick);
  //   }

  //   return () => {
  //     document.body.removeEventListener("click", handleClick);
  //   };
  // }, [isMenuOpen]);

  return (
    <nav
      id="nav-element"
      className="w-full bg-[#f3f3f3] flex items-center justify-between fixed top-0 shadow-[0_2px_8px_rgba(0,0,0,0.08)] backdrop-blur-sm pl-2 pr-4 md:pl-4 md:pr-6 lg:pl-9 lg:pr-12 py-2 lg:py-3 z-1"
    >
      <div className="w-1/3 text-[#f3f3f3] text-[36px] font-bold italic">
        MBejet
      </div>
      <div className="w-2/3 hidden lg:flex items-center justify-center space-x-8 p-2">
        {["Home", "About", "Projects", "Payment Plan"].map((item) => {
          const href =
            item.toLowerCase() === "home" ? "/" : `/${item.toLowerCase()}`;

          const isActive =
            href === "/" ? pathname === "/" : pathname.startsWith(href);

          return (
            <Link key={item} href={href} className="group relative">
              <span
                className={`
                font-medium text-[1.125rem] transition-colors duration-300
                ${
                  isActive
                    ? "text-[#C16F3C]"
                    : "text-[#626262] group-hover:text-[#C16F3C]"
                }
              `}
              >
                {item}
              </span>

              <span
                className={`
                absolute -bottom-1 left-0 h-0.5 bg-[#C16F3C] transition-all duration-300
                ${isActive ? "w-full" : "w-0 group-hover:w-full"}
              `}
              />
            </Link>
          );
        })}
      </div>
      <div className="w-1/3 hidden lg:block relative">
        <div className="w-full">
          <button className="w-full bg-[] text-right p-4 cursor-pointer">
            Book a Tour
          </button>
        </div>
      </div>
      {/* <List
        onClick={(e) => {
          e.stopPropagation();
          toggleMenu();
        }}
        className="block lg:hidden"
        size={32}
      /> */}

      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full bg-[#fff] absolute top-[95%] left-0 min-h-1/2 flex flex-col lg:hidden py-5 px-4 transform transition-transform duration-300 ease-in-out 
    lg:hidden ${isMenuOpen ? "translate-x-0" : "translate-x-full"} transition-shadow ${
      isMenuOpen ? "shadow-[0_12px_32px_rgba(0,0,0,0.12)]" : "shadow-none"
    }
`}
      >
        <div className="flex flex-col lg:flex-row gap-4 p-2 mb-4">
          {["Home", "About", "Services"].map((item) => {
            const href =
              item.toLowerCase() === "home" ? "/" : `/${item.toLowerCase()}`;
            return (
              <Link
                key={item}
                href={href}
                onClick={() => setIsMenuOpen(false)}
                className="group relative border-b-[1px] border-[#C0C0C0] py-[0.5rem] px-[0.25rem]"
              >
                <span
                  className="transition-colors duration-300 
                       font-medium text-[#626262] text-[1rem] "
                >
                  {item}
                </span>
              </Link>
            );
          })}
        </div>

        <div className="w-full relative">
          <input
            className="w-full bg-[#EDE2D0] border-0 focus:outline-none px-4 py-2.5 rounded-[5px] pr-12 transition-colors duration-200"
            placeholder="Search articles..."
            aria-label="Search articles"
          />

          <button
            className={`
      absolute top-1/2 right-2 transform -translate-y-1/2 
      p-1.5 rounded-lg transition-all duration-300
      
          ? "bg-gradient-to-br from-[#3B9B48] to-emerald-500 text-white scale-110"
          : "bg-gray-100 text-[#999999] hover:bg-gray-200"
    
    `}
            aria-label="Search"
          >
            {/* <MagnifyingGlass
              size={20}
              weight={query.trim().length > 0 ? "bold" : "regular"}
            /> */}
          </button>
        </div>
      </div>
    </nav>
  );
}
