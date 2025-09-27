import { where_we_take } from "../assets";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const destinations = [
    "Botanical Garden", "Signal Point View", "Lockhart (Factory Visit)", "Lockhart Photo Point",
    "Gap Road & Rock Cave", "Chinnakanal Waterfalls", "Anayirangal Dam view", "Kolukkumalai Sunrise",
    "Flower Garden", "Tea Garden Photo Point", "Elephant Park", "Tea Factory Visit",
    "Mattupatty Dam & Boating", "Film Shooting Point", "Echo Point", "Triple Village View",
    "Kundala Lake", "Top Station View Point", "TEA Museum", "Nayamakkad Falls",
    "Eravikulam National Park", "Anamudi View Point", "Green Valley View Point", "Lakkam Water Falls",
    "Coffee Plantation", "Sandal Wood Forest", "Karimutty Water Falls", "Jaggery Farm",
    "Thoovanam Waterfalls View", "Chinnar Wildlife Sanctuary", "Kanthalloor Jeep Safari",
    "Hydel Park", "Pothamedu View Point", "Attukad Water Falls", "2nd Mile View Point",
    "Chocolate Factory", "Kasavu Alayam", "Adventure Park", "Spice Garden (Visit)",
    "Chengulam Dam & Boating", "Off Road Jeep Safari", "Zipline", "Glass Bridge",
    "Elephant Ride", "Kallar Waterfalls"
];

function Places() {
    const [ref, inView] = useInView({
        triggerOnce: true, // only animate once
        threshold: 0.2,    // start when 20% visible
    });

    return (
        <section
            ref={ref}
            className="relative bg-cover bg-center bg-no-repeat text-white py-16 px-6"
            style={{ backgroundImage: `url(${where_we_take})` }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            <div className="relative max-w-7xl mx-auto text-center">
                {/* Title */}
                <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-6">
                    Where We Take You
                </h1>

                {/* Whole grid animation */}
                <motion.div
                    initial={{ opacity: 0, y: 80 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 text-left"
                >
                    {destinations.map((place, index) => (
                        <div key={index} className="flex items-start gap-2">
                            <span className="text-yellow-400 mt-1">✔</span>
                            <span className="text-lg">{place}</span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

export default Places;
