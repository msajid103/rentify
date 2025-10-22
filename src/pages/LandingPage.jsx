import React from "react";
import HeroSection from "../components/LangingPage/HeroSection";
import NavBar from "../components/LangingPage/NavBar";
import FeatureSection from "../components/LangingPage/FeatueSection";
import StatsSection from "../components/LangingPage/StatsSection";
import Footer from "../components/LangingPage/Footer";
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />

      <HeroSection />

      {/* Trust Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-4 text-gray-900">
            Everything you need for rental property search
          </h2>
          <p className="text-xl text-gray-600">
            Powerful features designed for tenants and landlords
          </p>
        </div>
      </section>

      <FeatureSection />

      <StatsSection />

      {/* CTA Section */}
      <section className="bg-blue-600 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to find your perfect home?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join us today and experience smart rental search
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition font-semibold">
            Get Started Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;