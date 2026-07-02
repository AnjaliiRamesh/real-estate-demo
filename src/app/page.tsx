import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/hero/hero";
import { FeaturedProperties } from "@/components/properties/featured-properties";
import { Services } from "@/components/services/services";
import { Stats } from "@/components/stats/stats";
import { Testimonials } from "@/components/testimonials/testimonials";
import { LatestNews } from "@/components/blog/blog-card";
import { Newsletter } from "@/components/newsletter/newsletter";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <FeaturedProperties />
      <Services />
      <Stats />
      <Testimonials />
      <LatestNews />
      <Newsletter />
      <Footer />
    </main>
  );
}
