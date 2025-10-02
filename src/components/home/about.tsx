import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";

export const About = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col md:flex-row w-full">
      <div className="flex-[1.1] flex flex-col max-md:items-center">
        <h1 className="text-black font-bold text-4xl md:text-5xl">
          Built for Business Efficiency
        </h1>
        <img
          src="/hero-image.png"
          alt="Lady Image"
          className="w-[300px] sm:w-[500px] md:w-full object-contain"
        />
      </div>
      <div className="flex-1 flex flex-col max-md:items-center">
        <img
          src="/grocery/item3.jpg"
          alt="Lady Image"
          className="w-[300px] sm:w-[500px] md:w-full object-contain "
        />
        <p className="text-gray-500  text-base">
          We’re a trusted name in wholesale grocery, providing quality products
          in bulk with reliable service and competitive pricing. Whether you're
          a retailer or a food business, we make bulk buying simple, fast, and
          efficient — helping you keep your shelves stocked and your customers
          satisfied.
        </p>
        <Button
          size="lg"
          onClick={() => navigate("/about-us")}
          className="w-fit mt-4 mr-auto"
        >
          About us
        </Button>
      </div>
    </div>
  );
};
