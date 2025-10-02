import { Card } from "../home/card";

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
];

export const Products = () => {
  return (
    <div className="flex flex-col gap-3 items-center py-10">
      <div className="reltive">
        <h1 className="text-center text-gray-800 font-bold text-3xl">
          Our Popular Products
        </h1>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
        {data.map((item, index) => (
          <Card
            key={index}
            title={item.title}
            desc={item.desc}
            imgHref={item.imgHref}
          />
        ))}
      </div>
    </div>
  );
};
