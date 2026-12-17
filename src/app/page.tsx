import { Doors } from "@/components/sections/Doors";
import { Hero } from "@/components/sections/Hero";
import { Story } from "@/components/sections/Story";
import { Toolkit } from "@/components/sections/Toolkit";

export default function Home() {
  return (
    <>
      <Hero />
      <Doors />
      <Toolkit />
      <Story />
    </>
  );
}
