import About from "@/components/about";
import Footer from "@/components/footer";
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
        <About />
        <HouseType />
        <Footer />
      </main>
    </div>
  );
}
