import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay, Pagination } from "swiper/modules";
// @ts-ignore
import "swiper/css";
// @ts-ignore
import "swiper/css/pagination";
// @ts-ignore
import "swiper/css/navigation";
import { useEffect, useState } from "react";

const data = [
  {
    imgSrc: "/grocery/item1.jpg",
  },
  {
    imgSrc: "/grocery/item6.jpg",
  },
  {
    imgSrc: "/grocery/item2.jpg",
  },
  {
    imgSrc: "/grocery/item8.jpg",
  },
  {
    imgSrc: "/grocery/item3.jpg",
  },
  {
    imgSrc: "/grocery/item5.jpg",
  },
  {
    imgSrc: "/grocery/item7.jpg",
  },
  {
    imgSrc: "/grocery/item9.jpg",
  },
  {
    imgSrc: "/grocery/item10.jpg",
  },
  {
    imgSrc: "/grocery/item4.jpg",
  },
];
export const Portfolio = () => {
  const [screenType, setScreenType] = useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );
  const [swiperReady, setSwiperReady] = useState(false);

  useEffect(() => {
    setSwiperReady(true);
  });

  useEffect(() => {
    const handleScreenChange = () => {
      const windowWidth = window.innerWidth;
      if (windowWidth > 1024) {
        setScreenType("desktop");
      } else if (windowWidth > 640) {
        setScreenType("tablet");
      } else {
        setScreenType("mobile");
      }
    };

    // Call once initially to set the correct screen type
    handleScreenChange();

    window.addEventListener("resize", handleScreenChange);

    // Cleanup to remove the event listener on unmount
    return () => window.removeEventListener("resize", handleScreenChange);
  }, []);
  return (
    <div className="flex w-full -translate-y-20 relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 bg-gradient-to-l from-transparent to-orange-300/60 w-20 h-60 z-10" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-gradient-to-r from-transparent to-orange-300/60 w-20 h-60 z-10" />
      {swiperReady && (
        <Swiper
          slidesPerView={
            screenType === "desktop" ? 3 : screenType === "tablet" ? 2 : 1
          }
          spaceBetween={30}
          // pagination={{ clickable: true }}
          // navigation={{
          //   prevEl: prevRef.current,
          //   nextEl: nextRef.current,
          // }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          modules={[Navigation, Autoplay, Pagination]}
          className="w-full pb-10"
        >
          {data.map((item, index) => (
            <SwiperSlide
              key={index}
              className="w-full h-60 rounded-lg overflow-hidden bg-white shadow-xl"
            >
              <img
                src={item.imgSrc}
                alt="Image"
                className="w-full h-60 object-cover rounded-sm"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      )}
    </div>
  );
};
