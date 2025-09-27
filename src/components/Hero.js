import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Lottie from "lottie-react";
import carAnimation from "../assets/car.json";
import { FaMapMarkedAlt, FaHeart, FaUmbrellaBeach } from "react-icons/fa";

const About = () => {
    const controls = useAnimation();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    if (inView) controls.start("visible");

    return (
        <section
            id="about"
            ref={ref}
            className="relative w-full bg-gradient-to-br from-emerald-50 to-white text-gray-800 pt-10 pb-12 px-6"
        >
            <div className="max-w-7xl mx-auto flex flex-col gap-8">

                {/* Title */}
                <motion.div
                    initial="hidden"
                    animate={controls}
                    variants={{
                        hidden: { opacity: 0, y: 30 },
                        visible: { opacity: 1, y: 0 },
                    }}
                    transition={{ duration: 0.6 }}
                    className="text-center"
                >
                    <h2 className="text-5xl md:text-6xl font-extrabold text-emerald-600 leading-tight mb-4">
                        Day Night Trip
                    </h2>
                    <p className="text-2xl md:text-3xl text-gray-700">
                        Your Trusted Travel Partner in Kerala’s Paradise
                    </p>
                </motion.div>

                {/* Content and Animation */}
                <div className="flex flex-col md:flex-row items-center justify-between md:gap-12">

                    {/* Left: Text */}
                    <motion.div
                        initial="hidden"
                        animate={controls}
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.6 }}
                        className="w-full md:w-1/2 space-y-8"
                    >
                        <div className="space-y-8 text-gray-800 text-xl md:text-2xl leading-relaxed">
                            <div className="flex items-start gap-5">
                                <FaMapMarkedAlt className="text-emerald-500 text-3xl mt-1" />
                                <p>
                                    Reliable & affordable taxi services to explore lush tea gardens, misty waterfalls, and charming villages.
                                </p>
                            </div>
                            <div className="flex items-start gap-5">
                                <FaUmbrellaBeach className="text-emerald-500 text-3xl mt-1" />
                                <p>
                                    Curated tour packages with experienced guides ensuring safety, comfort, and unforgettable experiences.
                                </p>
                            </div>
                            <div className="flex items-start gap-5">
                                <FaHeart className="text-emerald-500 text-3xl mt-1" />
                                <p>
                                    Whether it's a romantic honeymoon or a relaxing vacation, we craft memories that last a lifetime.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Lottie */}
                    <motion.div
                        initial={{ x: 200, opacity: 0 }}
                        animate={controls}
                        variants={{ visible: { x: 0, opacity: 1 } }}
                        transition={{ duration: 1 }}
                        className="w-full md:w-1/2 flex justify-center items-center"
                    >
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="w-full max-w-md"
                        >
                            <Lottie
                                animationData={carAnimation}
                                loop={true}
                                className="w-full h-[250px] md:h-[400px]"
                            />
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default About;
