import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star } from "lucide-react";

const Reviews = ({ reviews }) => {
    const controls = useAnimation();
    const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

    if (inView) controls.start("visible");

    return (
        <section id="reviews" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4 text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-800">Google Reviews</h2>
            </div>

            <div ref={ref} className="max-w-6xl mx-auto px-4 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {reviews.map((review, index) => (
                    <motion.div
                        key={index}
                        variants={{
                            hidden: { opacity: 0, y: 50 },
                            visible: { opacity: 1, y: 0 }
                        }}
                        initial="hidden"
                        animate={controls}
                        transition={{ duration: 0.25, delay: index * 0.07 }}
                        className="bg-gradient-to-br from-gray-50 to-emerald-50 p-6 rounded-xl shadow-lg hover:shadow-xl relative overflow-hidden"
                    >
                        <div className="flex items-start space-x-4">
                            <div className="w-12 h-12 rounded-full bg-emerald-400 flex items-center justify-center text-white font-bold">{review.name.charAt(0)}</div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-800">{review.name}</h4>
                                <span className="text-sm text-gray-500">{review.time}</span>
                                <div className="flex space-x-1 my-2">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Reviews;
