import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react"; 

const slides = [
  {
    image: "public/assets/organi55.jpg",
    heading: "Grow-Bio",
    description: "A unit of Patel Agro Products & Services Pvt. Ltd.",
  },
  {
    image: "public/assets/organic44.jpg",
    heading: "Innovative Ideas",
    description: "We bring your visions to life.",
  },
  {
    image: "public/assets/organi2.webp",
    heading: "Sustainability",
    description: "Building a better future together.",
  },
  {
    image: "public/assets/organi3.jpg",
    heading: "Excellence",
    description: "Quality service and support you can trust.",
  },
  {
    image: "public/assets/organi1.webp",
    heading: "Let’s Collaborate",
    description: "Join us on this exciting journey.",
  },
];

const Heroslider = () => {
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () =>
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative h-[70vh] mt-12 lg:h-screen overflow-hidden shadow-lg">
      {/* Slides */}
      <div ref={sliderRef} className="absolute w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 flex flex-col gap-2 lg:gap-4 justify-center items-start bg-cover bg-center transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            {/* Softer gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-green-700/20 to-transparent"></div>

            {/* Text */}
            <div className="relative z-20 pl-10 lg:pl-36">
              <h1 className="lg:text-7xl text-3xl font-bold text-white drop-shadow-lg">
                {slide.heading}
              </h1>
              <p className="lg:text-2xl text-lg font-medium text-gray-100 mt-4 max-w-xl">
                {slide.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation arrows (Lucide icons) */}
      <button
        onClick={prevSlide}
        className="absolute top-1/2 left-5 transform -translate-y-1/2 bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition z-50"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={nextSlide}
        className="absolute top-1/2 right-5 transform -translate-y-1/2 bg-green-600 text-white p-3 rounded-full shadow-lg hover:bg-green-700 transition z-50"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 w-full flex justify-center space-x-2 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-3 h-3 rounded-full transition ${
              currentIndex === idx
                ? "bg-green-600 scale-110"
                : "bg-gray-300 hover:bg-green-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Heroslider;
