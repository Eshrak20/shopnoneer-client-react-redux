import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Autoplay } from "swiper/modules";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
import LoadingLottie from "../../../../public/assets/loadingLottie/loadingLottie";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/autoplay";
import "./FeatureSlider.css";
import { Link } from "react-router-dom";
import { useGetHomeCardsQuery } from "../../../redux/api/homeApi";

// Fisher-Yates shuffle
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

const FeatureSlider = () => {
  const [shuffledProjects, setShuffledProjects] = useState([]);
  const { data, isLoading, isError } = useGetHomeCardsQuery({ page: 1, size: 10 });

  // Shuffle projects periodically
  useEffect(() => {
    if (data?.data) {
      setShuffledProjects(shuffleArray(data.data).slice(0, 10)); // show 10 randomly
      const interval = setInterval(() => {
        setShuffledProjects(shuffleArray(data.data).slice(0, 10));
      }, 5000); // shuffle every 5 seconds
      return () => clearInterval(interval);
    }
  }, [data]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[600px]">
        <LoadingLottie />
      </div>
    );
  }

  if (isError) {
    return <p>Failed to load projects.</p>;
  }

  return (
    <div className="max-w-7xl mx-auto px-5 relative my-44">
      <SectionTitle
        heading="হাইলাইটেড প্রজেক্টস"
        subHeading="আমাদের নতুন কাজগুলো এক নজরে দেখুন"
      />

      <Swiper
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 1, spaceBetween: 20 },
          768: { slidesPerView: 2, spaceBetween: 30 },
          1024: { slidesPerView: 3, spaceBetween: 40 },
        }}
        loop={true}
        spaceBetween={40}
        freeMode={true}
        speed={800}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        modules={[FreeMode, Autoplay]}
        className="mySwiper mt-8"
      >
        {shuffledProjects.map((project) => (
          <SwiperSlide
            key={project.id}
            className="relative rounded-lg overflow-hidden shadow-lg group transform transition-all duration-300 ease-in-out"
          >
            <Link to={`/detailsPropMain/${project.id}`}>
              <div className="relative w-full md:h-[450px] 2xl:h-[600px]">
                <img
                  src={project.images[0]}
                  alt={project.name_bn}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-transparent opacity-80 flex items-center justify-center transition-opacity duration-500 group-hover:opacity-100">
                  <h3 className="text-center text-white text-2xl font-semibold transform transition-all duration-300 group-hover:scale-110">
                    {project.name_bn}
                  </h3>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default FeatureSlider;
