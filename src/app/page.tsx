import HomeHero from "../components/HomeHero";
import HomeFeatured from "../components/HomeFeatured";
import HomeMenuPreview from "../components/HomeMenuPreview";
import HomeGalleryPreview from "../components/HomeGalleryPreview";
import HomeExperience from "../components/HomeExperience";
import HomeTestimonials from "../components/HomeTestimonials";
import HomeContactCTA from "../components/HomeContactCTA";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeFeatured />
      <HomeMenuPreview />
      <HomeGalleryPreview />
      <HomeExperience />
      <HomeTestimonials />
      <HomeContactCTA />
    </>
  );
}
