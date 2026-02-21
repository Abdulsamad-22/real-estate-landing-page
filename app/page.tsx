import Hero from "@/components/hero";
import HouseType from "@/components/houseType";
import Navbar from "@/components/navbar";
import gsap from "gsap/all";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
export default function Home() {
  return (
    <div>
      <main className="">
        <Navbar />
        <Hero />
        <HouseType />
        <div className="w-full min-h-50">hello</div>
      </main>
    </div>
  );
}
