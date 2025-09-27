import {
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Mail,
    Phone,
    MapPin,
} from "lucide-react";

const Footer = () => {
    return (
        <footer className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white">
            <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">

                {/* About */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-white">About Us</h3>
                    <p className="text-sm leading-relaxed text-emerald-50">
                        Discover the beauty of Munnar with our reliable and affordable Taxi
                        Services & Tour Planner. Whether exploring lush tea gardens, serene
                        waterfalls, or charming villages — we make your journey safe,
                        comfortable, and hassle-free.
                    </p>
                </div>

                {/* Services */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-white">Our Services</h3>
                    <ul className="space-y-3 text-sm text-emerald-50">
                        <li>› Taxi Services</li>
                        <li>› Hotel / Resort Booking</li>
                        <li>› Adventure Tours</li>
                        <li>› Honeymoon Package</li>
                        <li>› Local Sightseeing</li>
                        <li>› Couple Photoshoot</li>
                    </ul>
                </div>

                {/* Connect */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-white">Connect with Us</h3>
                    <p className="text-yellow-400 font-medium mb-2">Working Hours</p>
                    <p className="text-sm text-emerald-50 mb-4">
                        Monday – Sunday: 9:00 AM – 7:00 PM
                    </p>
                    <div className="flex space-x-4">
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-emerald-700 hover:bg-emerald-600 transition"
                        >
                            <Facebook className="h-5 w-5 text-white" />
                        </a>
                        <a
                            href="https://twitter.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-emerald-700 hover:bg-emerald-600 transition"
                        >
                            <Twitter className="h-5 w-5 text-white" />
                        </a>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-emerald-700 hover:bg-emerald-600 transition"
                        >
                            <Instagram className="h-5 w-5 text-white" />
                        </a>
                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-full bg-emerald-700 hover:bg-emerald-600 transition"
                        >
                            <Youtube className="h-5 w-5 text-white" />
                        </a>
                    </div>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-xl font-semibold mb-4 text-white">Contact Us</h3>
                    <ul className="space-y-3 text-sm text-emerald-50">
                        <li className="flex items-start space-x-2">
                            <MapPin className="h-4 w-4 mt-0.5 text-emerald-300" />
                            <span>
                                Devikulam Factory Division, Devikulam Post, Idukki Dt,
                                Kerala – 685612, India.
                            </span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <Phone className="h-4 w-4 text-emerald-300" />
                            <span>+91 85477 48725</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <Phone className="h-4 w-4 text-emerald-300" />
                            <span>+91 90742 46153</span>
                        </li>
                        <li className="flex items-center space-x-2">
                            <Mail className="h-4 w-4 text-emerald-300" />
                            <span>munnardreammoonsholidays@gmail.com</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-emerald-700 mt-10 py-6 text-center text-sm text-emerald-200">
                <p>
                    © 2025 Munnar Dream Moon Holidays - All Rights Reserved | Designed by{" "}
                    <span className="text-emerald-400 font-medium">Innovasys Infotech</span>
                </p>
            </div>
        </footer>
    );
};

export default Footer;
