import { motion, useAnimation } from "framer-motion";
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";

const cardVariants = {
    hidden: { opacity: 0 },
    visible: (i) => ({
        opacity: 1,
        transition: {
            ease: "easeOut",       // smooth easing
            duration: 0.6,         // slightly longer fade
            delay: i * 0.2         // staggered delay
        }
    })
};





const Services = ({ services }) => {
    const controls = useAnimation();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    useEffect(() => {
        if (inView) {
            controls.start("visible");
        }
    }, [controls, inView]);

    return (
        <section id="services" className="py-16 bg-gradient-to-br from-green-50 to-emerald-100">
            <div className="max-w-6xl mx-auto px-4 text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Services</h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    We offer premium travel services in Munnar and Ooty to make your journey unforgettable.
                </p>
            </div>

            <div
                ref={ref}
                className="max-w-6xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6"
            >
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        custom={index}
                        variants={cardVariants}
                        initial="hidden"
                        animate={controls}
                        className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition relative overflow-hidden"
                    >
                        <service.icon className="h-12 w-12 text-emerald-600 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                        <p className="text-gray-600 text-sm">{service.description}</p>
                    </motion.div>
                ))}

            </div>
        </section>
    );
};

export default Services;
