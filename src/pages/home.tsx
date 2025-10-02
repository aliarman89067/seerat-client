import { About } from "@/components/home/about";
import { Blog } from "@/components/home/blog";
import { Hero } from "@/components/home/hero";
import { Portfolio } from "@/components/home/portfolio";
import { Products } from "@/components/home/products";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";

const Home = () => {
  return (
    <section className="flex flex-col gap-2 w-full min-h-screen bg-gradient-to-t from-white to-orange-100">
      <MaxWidthWrapper>
        <div className="flex flex-col w-full">
          <Hero />
          <Portfolio />
          <About />
          <Products />
          <Blog />
        </div>
      </MaxWidthWrapper>
    </section>
  );
};

export default Home;
