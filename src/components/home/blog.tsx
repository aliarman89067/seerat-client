export const Blog = () => {
  return (
    <div className="flex flex-col gap-3 py-10 ">
      <div className="reltive">
        <h1 className="text-center text-gray-800 font-bold text-3xl">
          Insights & Industry Updates
        </h1>
        <p className="text-center text-gray-600 text-base">
          Stay informed with the latest trends, tips, and best practices from
          the world of wholesale and bulk distribution.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2">
        <img
          src="blog-image.jpg"
          alt="Blog Image"
          className="w-full h-[300px] md:h-[500px] object-cover md:rounded-tl-xl md:rounded-bl-xl"
        />
        <div className="w-full h-[300px] md:h-auto bg-black flex flex-col gap-4 py-10 px-5 md:rounded-tr-xl md:rounded-br-xl">
          <h1 className="text-white font-bold text-3xl md:text-4xl">
            Why Efficient Supply Chains Win in Wholesale
          </h1>
          <p className="text-gray-200  text-lg">
            Explore how streamlined logistics and fulfillment impact client
            trust and business growth.
          </p>
        </div>
      </div>
    </div>
  );
};
