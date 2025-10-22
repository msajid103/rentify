import { Search,ArrowRight } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="container mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Find Your Perfect Home
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-12">
            The all-in-one platform for smart rental property search. Connect with verified landlords, use AI-powered recommendations, and protect yourself from fraud.
          </p>
          <div className="flex gap-4">
            <button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 font-semibold">
              Start Free Search
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300 font-semibold">
              Learn More
            </button>
          </div>
        </div>
        <div className="justify-self-end w-full">
          <div className="relative bg-white rounded-3xl shadow-2xl p-8 space-y-6">
            <div className="flex items-center space-x-3">
              <Search className="w-6 h-6 text-blue-600" />
              <input 
                type="text" 
                placeholder="Search location..."
                className="flex-1 outline-none text-gray-700 text-lg"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <select className="border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-600 text-gray-700">
                <option>Property Type</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Studio</option>
              </select>
              <select className="border border-gray-200 rounded-lg px-4 py-3 outline-none focus:border-blue-600 text-gray-700">
                <option>Price Range</option>
                <option>$500 - $1000</option>
                <option>$1000 - $2000</option>
                <option>$2000+</option>
              </select>
            </div>
            <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-xl hover:shadow-xl transition-all duration-300 font-semibold">
              Search Properties
            </button>
            
            <div className="pt-4 space-y-3">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors cursor-pointer">
                <div className="flex items-center space-x-3">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg"></div>
                  <div>
                    <div className="font-semibold text-gray-900">Modern Apartment</div>
                    <div className="text-sm text-gray-600">Downtown • $1,200/mo</div>
                  </div>
                </div>
                <div className="text-green-600 font-semibold">✓ Verified</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;