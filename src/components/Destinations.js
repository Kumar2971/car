import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { MapPin } from "lucide-react";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
};

const Destinations = ({ title, destinations, description, id }) => {
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    return (
        <section
            id={id}
            className="py-20 bg-gradient-to-br from-blue-50 to-blue-100 relative overflow-hidden"
        >
            {/* Floating blobs for background */}
            <motion.div
                className="absolute top-20 left-10 w-64 h-64 bg-emerald-200 rounded-full blur-3xl opacity-30"
                animate={{ y: [0, 30, 0] }}
                transition={{ duration: 10, repeat: Infinity }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-72 h-72 bg-rose-200 rounded-full blur-3xl opacity-30"
                animate={{ y: [0, -30, 0] }}
                transition={{ duration: 12, repeat: Infinity }}
            />

            {/* Car animation (background accent) */}
            <motion.div
                initial={{ x: "-120%" }}
                animate={{ x: "120%" }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-8 w-28 sm:w-36 md:w-44 opacity-60 pointer-events-none"
            >
                {/* <Lottie animationData={carAnimation} loop /> */}
            </motion.div>

            {/* Main content */}
            <div className="max-w-7xl mx-auto px-4 relative z-10">
                <div className="text-center mb-12">
                    <h2 className="text-5xl font-extrabold bg-gradient-to-r from-emerald-500 to-blue-600 bg-clip-text text-transparent mb-4">
                        Top Destinations Around {title}
                    </h2>
                    <p className="text-lg text-gray-700 mb-6 font-medium">{description}</p>
                    <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 mx-auto rounded"></div>
                </div>

                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
                >
                    {destinations.map((place, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="flex items-center gap-3 bg-white/70 backdrop-blur-md rounded-xl p-4 shadow-md hover:shadow-2xl border border-blue-100 transition"
                        >
                            <motion.div
                                whileHover={{ rotate: 12, scale: 1.2 }}
                                className="p-2 rounded-full bg-gradient-to-r from-blue-100 to-emerald-100"
                            >
                                <MapPin className="h-5 w-5 text-blue-600" />
                            </motion.div>
                            <span className="text-base font-semibold text-gray-800">{place}</span>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Destinations;
