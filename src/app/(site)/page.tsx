import { CategoryGrid } from "@/components/CategoryGrid";
import { CocktailAndEvents } from "@/components/CocktailAndEvents";
import { Hero } from "@/components/Hero";
import { InstagramGrid } from "@/components/InstagramGrid";
import { NewArrivals } from "@/components/NewArrivals";
import { SignupBand } from "@/components/SignupBand";
import { getInstagramPosts } from "@/lib/instagram";
import {
  getArrivals,
  getCategories,
  getCocktail,
  getEvents,
  getSettings,
} from "@/sanity/queries";

// Must be a literal — Next statically analyses route segment config, so an
// imported constant here fails the build. Keep in step with REVALIDATE in
// src/sanity/client.ts.
export const revalidate = 300;

export default async function HomePage() {
  // Independent reads — fetch them concurrently rather than waterfalling.
  const [settings, categories, arrivals, cocktail, events, instagramPosts] = await Promise.all([
    getSettings(),
    getCategories(),
    getArrivals(),
    getCocktail(),
    getEvents(),
    getInstagramPosts(6),
  ]);

  return (
    <>
      <Hero settings={settings} image={settings.heroImage} />
      <CategoryGrid settings={settings} categories={categories} />
      <NewArrivals arrivals={arrivals} />
      <InstagramGrid posts={instagramPosts} />
      <CocktailAndEvents cocktail={cocktail} events={events} />
      <SignupBand settings={settings} />
    </>
  );
}
