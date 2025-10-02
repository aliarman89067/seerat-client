import { Card } from "@/components/home/card";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";

const data = [
  {
    imgHref: "/grocery/item1.jpg",
    title: "Slim Fit Chinos",
    desc: "Clean look with stretch fabric — ideal for work or weekend outings.",
  },
  {
    imgHref: "/grocery/item2.jpg",
    title: "Modern Ceramic Vase",
    desc: "Sleek and minimal — adds a touch of elegance to any room.",
  },
  {
    imgHref: "/grocery/item3.jpg",
    title: "Woven Storage Basket",
    desc: "Stylish and practical for organizing everyday clutter.",
  },
  {
    imgHref: "/grocery/item4.jpg",
    title: "Decorative Wall Clock",
    desc: "Functional wall art with a clean and modern aesthetic.",
  },
  {
    imgHref: "/grocery/item5.jpg",
    title: "Soothing Face Mask",
    desc: "Calms skin with natural extracts for a refreshed glow.",
  },
  {
    imgHref: "/grocery/item6.jpg",
    title: "Hydrating Face Serum",
    desc: "Lightweight formula that deeply nourishes and smooths skin.",
  },
  {
    imgHref: "/grocery/item7.jpg",
    title: "Matte Lipstick Duo",
    desc: "Bold color payoff with all-day wear and no smudge.",
  },
  {
    imgHref: "/grocery/item8.jpg",
    title: "Everyday Essentials, Delivered Smart",
    desc: "Bulk and daily goods, sourced with care and delivered reliably for homes and businesses.",
  },
  {
    imgHref: "/grocery/item9.jpg",
    title: "Modern Ceramic Vase",
    desc: "Sleek and minimal — adds a touch of elegance to any room.",
  },
];

export const OurProducts = () => {
  return (
    <section className="flex flex-col gap-2 w-full min-h-screen bg-gradient-to-t from-white to-orange-100 mb-10">
      <MaxWidthWrapper classNames="mt-28">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
          {data.map((item, index) => (
            <Card
              key={index}
              imgHref={item.imgHref}
              title={item.title}
              desc={item.desc}
            />
          ))}
        </div>
      </MaxWidthWrapper>
    </section>
  );
};
