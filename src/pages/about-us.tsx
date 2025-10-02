import { MaxWidthWrapper } from "@/components/max-width-wrapper";

const AboutUs = () => {
  return (
    <section className="flex flex-col gap-2 w-full min-h-screen bg-gradient-to-t from-white to-orange-100">
      <MaxWidthWrapper classNames="mt-28">
        <div className="flex flex-col gap-5">
          <h1 className="font-bold text-black text-4xl text-center">
            We don’t just sell products — we curate lifestyle essentials that
            elevate your home, beauty, and everyday living.
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full mb-10">
            <img
              src="/blog3.jpg"
              alt="Product Image"
              className="w-full h-[415px] object-cover rounded-xl"
            />
            <div className="grid grid-cols-1 gap-4 w-full">
              <img
                src="/blog1.jpg"
                alt="Product Image"
                className="w-full h-[415px] md:h-[200px] object-cover rounded-xl"
              />
              <img
                src="/blog3.jpg"
                alt="Product Image"
                className="w-full h-[415px] md:h-[200px] object-cover rounded-xl"
              />
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
};
export default AboutUs;
