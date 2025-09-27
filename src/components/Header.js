import { useState } from "react";
import { Mountain, X, Menu } from "lucide-react";
import { motion } from "framer-motion";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="fixed w-full top-0 z-50 bg-white shadow-md">
            <div className="max-w-6xl mx-auto px-4 py-6 flex justify-between items-center">
                {/* Logo + Brand */}
                <motion.div
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center space-x-3"
                >
                    {/* Bigger Hill Icon */}
                    <Mountain className="h-14 w-14 text-emerald-600" />

                    {/* Title scaled to ~75% of icon height */}
                    <div className="flex flex-col justify-center">
                        <h1 className="text-[1.6rem] font-bold text-gray-800 leading-tight">
                            Day Night Trip
                        </h1>
                        <p className="text-sm text-emerald-600">
                            Your Trusted Travel Partner
                        </p>
                    </div>
                </motion.div>

                {/* Navigation */}
                <nav
                    className={`md:flex space-x-8 ${isMenuOpen
                        ? "flex flex-col absolute top-20 left-0 w-full bg-white shadow-md md:static md:w-auto md:flex-row"
                        : "hidden md:flex"
                        }`}
                >
                    {["home", "services", "gallery", "reviews", "contact"].map((link) => (
                        <a
                            key={link}
                            href={`#${link}`}
                            className="relative px-4 py-2 text-lg text-gray-700 font-medium transition-colors 
             no-underline hover:no-underline hover:text-emerald-600
             after:content-[''] after:block after:h-0.5 after:w-0 after:bg-emerald-600 after:mt-1 after:transition-all hover:after:w-full"
                        >
                            {link.charAt(0).toUpperCase() + link.slice(1)}
                        </a>
                    ))}
                </nav>


                {/* Mobile Menu Toggle */}
                <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? (
                        <X className="h-6 w-6 text-gray-700" />
                    ) : (
                        <Menu className="h-6 w-6 text-gray-700" />
                    )}
                </button>
            </div>
        </header>
    );
};

export default Header;
