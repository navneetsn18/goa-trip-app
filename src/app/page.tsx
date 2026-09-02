import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { ItinerarySection } from "@/components/site/itinerary-section";
import { TransportSection } from "@/components/site/transport-section";
import { StaysSection } from "@/components/site/stays-section";
import { FoodSection } from "@/components/site/food-section";
import { ActivitiesSection } from "@/components/site/activities-section";
import { PackingSection } from "@/components/site/packing-section";
import { WeatherSection } from "@/components/site/weather-section";
import { DosDontsSection } from "@/components/site/dos-donts-section";
import { Footer } from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto w-full max-w-[1400px]">
        <Hero />
        <ItinerarySection />
        <TransportSection />
        <StaysSection />
        <FoodSection />
        <ActivitiesSection />
        <PackingSection />
        <WeatherSection />
        <DosDontsSection />
      </main>
      <Footer />
    </>
  );
}
