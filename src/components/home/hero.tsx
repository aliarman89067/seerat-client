import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const Hero = () => {
  const persons = [
    {
      id: 1,
      img: "/hero-profiles/person1.jpg",
    },
    {
      id: 2,
      img: "/hero-profiles/person2.jpg",
    },
    {
      id: 3,
      img: "/hero-profiles/person3.jpg",
    },
    {
      id: 4,
      img: "/hero-profiles/person4.jpg",
    },
    {
      id: 5,
      img: "/hero-profiles/person5.jpg",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen items-center justify-center text-center">
      <div className="flex flex-col gap-7 max-w-4xl w-full mx-auto">
        <h1 className="text-gray-800 font-extrabold text-4xl md:text-6xl flex gap-x-5 gap-y-2 flex-wrap items-center justify-center">
          {"Where Quality Meets Quantity".split(" ").map((item, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: index * 0.1,
              }}
            >
              {item}
            </motion.span>
          ))}
        </h1>
        <p className="text-gray-500 text-base md:text-lg flex items-center gap-x-1 justify-center flex-wrap">
          {"Explore a portfolio of responsive and clean ecommerce experiences tailored for wholesale grocery — where functionality meets ease of use."
            .split(" ")
            .map((item, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 1,
                  delay: (index + 8) * 0.1,
                }}
              >
                {item}
              </motion.span>
            ))}
        </p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="flex items-center mx-auto flex-col mt-4"
        >
          <div className="-left-16 relative flex items-center mb-6">
            {persons.map((item, index) => (
              <div
                key={item.id}
                style={{
                  left: `${index * 25}px`,
                }}
                className="w-10 h-10 rounded-full absolute overflow-hidden"
              >
                <img
                  src={item.img}
                  alt="Img"
                  className={cn("w-full h-full object-cover")}
                />
              </div>
            ))}
          </div>
          <span className="relative text-base font-semibold text-orange-600">
            53K More Happy Customers
          </span>
        </motion.div>
      </div>
    </div>
  );
};
