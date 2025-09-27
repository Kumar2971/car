import Header from "./components/Header";
import ImageCarousel from "./components/ImageCarousel";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Destinations from "./components/Destinations";
import Reviews from "./components/Reviews";
import Footer from "./components/Footer";

import { munnarDestinations, ootyDestinations } from "./data/destinations";
import { services } from "./data/services";
import { reviews } from "./data/reviews";
import Places from "./components/Places";

function App() {
  return (
    <div className="font-[Poppins] w-full h-screen relative overflow-x-hidden">
      <Header />
      <ImageCarousel />
      <Hero />
      <Services services={services} />
      <Destinations
        title="Munnar"
        destinations={munnarDestinations}
        color="emerald"
        description="God's Own Country"
        id="munnar"
      />
      <Destinations
        title="Ooty"
        destinations={ootyDestinations}
        color="blue"
        description="Queen of Hill Stations"
        id="ooty"
      />
      <Places />
      <Reviews reviews={reviews} />
      <Footer />
    </div>
  );
}

export default App;
