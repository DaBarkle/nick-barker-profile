import { Nav } from "@/components/nav";
import { Hero } from "@/components/sections/hero";
import { Story } from "@/components/sections/story";
import { Science } from "@/components/sections/science";
import { Career } from "@/components/sections/career";
import { Athlete } from "@/components/sections/athlete";
import { Values } from "@/components/sections/values";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div className="h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />
        <Story />
        <div className="h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />
        <Science />
        <div className="h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />
        <Career />
        <div className="h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />
        <Athlete />
        <div className="h-px bg-gradient-to-r from-transparent via-border-default to-transparent" />
        <Values />
      </main>
      <Footer />
    </>
  );
}
