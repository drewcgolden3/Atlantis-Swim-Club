import About from "@/components/About";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HoursContact from "@/components/HoursContact";
import Navbar from "@/components/Navbar";
import NewLocation from "@/components/NewLocation";
import Programs from "@/components/Programs";
import WaveDivider from "@/components/WaveDivider";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <WaveDivider color="var(--color-navy-950)" />
        <Programs />
        <NewLocation />
        <HoursContact />
      </main>
      <Footer />
    </>
  );
}
