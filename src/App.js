import React, { useState } from "react";
import {
  Star,
  MapPin,
  Phone,
  Mail,
  Menu,
  X,
  Mountain,
  Camera,
  TreePine,
} from "lucide-react";
import { motion } from "framer-motion";

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const destinations = [
    "Botanical Garden",
    "Signal Point View",
    "Lockhart (Factory Visit)",
    "Lockhart Photo Point",
    "Gap Road & Rock Cave",
    "Chinnakanal Waterfalls",
    "Anayirangal Dam View",
    "Kolukumalai Sunrise",
    "Flower Garden",
    "Tea Garden Photo Point",
    "Elephant Park",
    "Tea Factory Visit",
    "Mattupatty Dam & Boating",
    "Film Shooting Point",
    "Echo Point",
    "Triple Village View",
    "Kundala Lake",
    "Top Station View Point",
    "Tea Museum",
    "Nayamakkad Falls",
    "Eravikulam National Park",
    "Anamudi View Point",
    "Green Valley View Point",
    "Lakkam Water Falls",
    "Coffee Plantation",
    "Sandal Wood Forest",
    "Karimutty Water Falls",
    "Jaggery Farm",
    "Thoovanam Waterfalls View",
    "Chinnar Wildlife Sanctuary",
    "Kanthalloor Jeep Safari",
    "Hydel Park",
    "Pothamedu View Point",
    "Attukad Water Falls",
    "2nd Mile View Point",
    "Chocolate Factory",
    "Kasavu Alayam",
    "Adventure Park",
    "Spice Garden (Visit)",
    "Chengulam Dam & Boating",
    "Off Road Jeep Safari",
    "Zipline",
    "Glass Bridge",
    "Elephant Ride",
    "Kallar Waterfalls",
  ];

  const reviews = [
    {
      name: "Ramadevi Kuna",
      time: "4 days ago",
      rating: 5,
      text: "We had a wonderful trip organized by Dream moon holiday. Everything was well-planned and executed smoothly. Our guide, Karthik, was extremely knowledgeable, friendly, and made sure we felt comfortable throughout the journey.",
    },
    {
      name: "Siva Prasad",
      time: "a week ago",
      rating: 5,
      text: "Dream moons holidays tours and travels is very good. especially my car traveller Karthick is very cool & nice guy he cares lot of us and every where in package.we enjoyed a lot.",
    },
    {
      name: "Mariappan M",
      time: "2 weeks ago",
      rating: 5,
      text: "Excellent Service. Smooth and safe ride. The driver was punctual and polite, making the journey comfortable. Good Driving. Careful driving and a clean vehicle made for a pleasant experience.",
    },
    {
      name: "Amit Bansal",
      time: "3 weeks ago",
      rating: 5,
      text: "I was in kerala in August 2025 on a family trip. After reaching Munnar, I was searching for a cab or a tour guide for local sightseeing. I came in touch with KARTHIK via youtube videos posted by his tour agency.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-emerald-100">
      {/* Header */}
      <header className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Mountain className="h-8 w-8 text-emerald-600" />
              <div>
                <h1 className="text-xl font-bold text-emerald-800">
                  Munnar Dream Moon's
                </h1>
                <p className="text-sm text-emerald-600">Holidays</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a
                href="#home"
                className="text-gray-700 hover:text-emerald-600 transition-colors"
              >
                Home
              </a>
              <a
                href="#destinations"
                className="text-gray-700 hover:text-emerald-600 transition-colors"
              >
                Destinations
              </a>
              <a
                href="#reviews"
                className="text-gray-700 hover:text-emerald-600 transition-colors"
              >
                Reviews
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-emerald-600 transition-colors"
              >
                Contact
              </a>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-md text-gray-700 hover:text-emerald-600"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden pb-4">
              <div className="flex flex-col space-y-2">
                <a
                  href="#home"
                  className="px-3 py-2 text-gray-700 hover:text-emerald-600"
                >
                  Home
                </a>
                <a
                  href="#destinations"
                  className="px-3 py-2 text-gray-700 hover:text-emerald-600"
                >
                  Destinations
                </a>
                <a
                  href="#reviews"
                  className="px-3 py-2 text-gray-700 hover:text-emerald-600"
                >
                  Reviews
                </a>
                <a
                  href="#contact"
                  className="px-3 py-2 text-gray-700 hover:text-emerald-600"
                >
                  Contact
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative py-24 px-4 bg-cover bg-center bg-[url('https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=1600&q=80')]"
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative max-w-6xl mx-auto text-center text-white">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold mb-6"
          >
            Explore <span className="text-emerald-400">Munnar</span> with Us
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto text-emerald-100"
          >
            Safe rides, expert guides, and unforgettable experiences await you
            in Kerala’s paradise.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition">
              Book Your Trip
            </button>
            <button className="bg-white text-emerald-700 hover:bg-emerald-100 px-8 py-3 rounded-full font-semibold shadow-lg transition">
              View Packages
            </button>
          </motion.div>
        </div>
      </section>

      {/* Destinations Section */}
      <section
        id="destinations"
        className="py-16 bg-gradient-to-br from-emerald-50 to-green-100"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Top Destinations Around Munnar
            </h2>
            <p className="text-xl text-gray-600 mb-6">Where We Take You</p>
            <div className="w-24 h-1 bg-emerald-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {destinations.map((destination, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="group bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
              >
                <div className="flex items-center space-x-3">
                  <MapPin className="h-6 w-6 text-emerald-600 group-hover:text-emerald-800" />
                  <span className="text-gray-800 font-semibold">
                    {destination}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Google Reviews
            </h2>
            <div className="flex items-center justify-center space-x-2 mb-4">
              <span className="text-2xl font-bold text-gray-800">5.0</span>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="h-6 w-6 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-gray-600">Out of 5 stars</span>
            </div>
            <p className="text-gray-600">
              Overall rating out of 9 Google reviews
            </p>
          </div>

          <div className="flex gap-6 overflow-x-auto md:grid md:grid-cols-2 md:gap-6 md:overflow-visible pb-4">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-xl shadow-md min-w-[300px] md:min-w-0"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-green-700 flex items-center justify-center text-white font-bold">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {review.name}
                    </h4>
                    <span className="text-sm text-gray-500">{review.time}</span>
                    <div className="flex space-x-1 my-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 text-yellow-400 fill-yellow-400"
                        />
                      ))}
                    </div>
                    <p className="text-gray-600">{review.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-r from-emerald-700 to-green-900 text-white text-center"
      >
        <h2 className="text-4xl font-bold mb-6">Plan Your Adventure</h2>
        <p className="mb-6 text-emerald-100">
          Reach out today and let’s make your Munnar trip unforgettable.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <a
            href="tel:+91XXXXXXXXXX"
            className="flex items-center gap-2 hover:underline"
          >
            <Phone className="h-5 w-5" /> +91 XXXXX XXXXX
          </a>
          <a
            href="mailto:info@munnardreammoonsholidays.in"
            className="flex items-center gap-2 hover:underline"
          >
            <Mail className="h-5 w-5" /> info@munnardreammoonsholidays.in
          </a>
        </div>
        <div className="mt-8">
          <button className="bg-white text-emerald-800 px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-emerald-100 transition">
            Book Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Mountain className="h-8 w-8 text-emerald-400" />
            <div>
              <h3 className="text-xl font-bold">Munnar Dream Moon's Holidays</h3>
              <p className="text-sm text-gray-400">Your Trusted Travel Partner</p>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            © 2025 Munnar Dream Moon's Holidays. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
