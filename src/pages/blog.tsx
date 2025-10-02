import { MaxWidthWrapper } from "@/components/max-width-wrapper";

export const Blog = () => {
  return (
    <section className="flex flex-col w-full mt-28 gap-10 mb-10">
      <div className="bg-orange-400 w-full rounded-3xl">
        <MaxWidthWrapper classNames="grid grid-cols-1 md:grid-cols-2 md:gap-10 overflow-hidden">
          <div className="flex flex-col gap-5 py-20">
            <h1 className="text-white font-extrabold text-4xl">
              The Art of Styling with Vases: Simple Tips for Every Home
            </h1>
            <p className="text-white text-xl">
              Learn how to decorate with vases to add elegance, color, and charm
              to any space.
            </p>
          </div>
          <img
            src="/grocery/item10.jpg"
            alt="Lady Image"
            className="w-full h-full object-cover"
          />
        </MaxWidthWrapper>
      </div>
      <div className="bg-black w-full rounded-3xl">
        <MaxWidthWrapper classNames="grid grid-cols-1 md:grid-cols-2 md:gap-10 overflow-hidden">
          <img
            src="/grocery/item3.jpg"
            alt="Lady Image"
            className="w-full h-full object-cover"
          />
          <div className="flex flex-col gap-5 py-20">
            <h1 className="text-white font-extrabold text-4xl">
              Choosing the Perfect Accessories for Your Space
            </h1>
            <p className="text-white text-xl">
              Learn how to decorate with vases to add elegance, color, and charm
              to any space.
            </p>
          </div>
        </MaxWidthWrapper>
      </div>
    </section>
  );
};
