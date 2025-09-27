import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Resort, car_book, mountain } from "../assets";

const carouselItems = [
    {
        image: Resort,
        text: "Explore the Beauty of Kerala",
    },
    {
        image: car_book,
        text: "Discover the Charm of Ooty",
    },
    {
        image: mountain,
        text: "Relax in Pondicherry",
    },
];

export default function ImageCarousel() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        pauseOnHover: false,
        fade: true,
    };

    return (
        <div className="w-full h-screen relative">
            <Slider {...settings}>
                {carouselItems.map((item, index) => (
                    <div key={index} className="relative w-full h-screen">
                        {/* Background image */}
                        <img
                            src={item.image}
                            alt={item.text}
                            className="w-full h-screen object-cover object-center"
                        />

                        {/* Overlay with text */}
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <h2 className="text-white text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-center px-6 max-w-2xl leading-snug drop-shadow-lg">
                                {item.text}
                            </h2>
                        </div>
                    </div>
                ))}
            </Slider>

            {/* Custom CSS for dots */}
            <style jsx global>{`
        .slick-dots {
          position: absolute;
          bottom: 20px; /* distance from bottom */
          left: 50%;
          transform: translateX(-50%);
          z-index: 50;
        }
        .slick-dots li button:before {
          font-size: 12px; /* dot size */
          color: white; /* inactive color */
          opacity: 0.7;
        }
        .slick-dots li.slick-active button:before {
          color: #10b981; /* active dot color (emerald green) */
          opacity: 1;
        }
      `}</style>
        </div>
    );
}
