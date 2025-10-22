import { Search, Shield, MessageSquare, TrendingUp } from 'lucide-react';
import PropertyCard from './PropertyCard';

const FeatureSection = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "AI Recommendations",
      content: "Get personalized property suggestions based on your preferences and search history.",
      iconBgColor: "bg-blue-100",
      iconColor: "text-blue-600"
    },
    {
      icon: Shield,
      title: "Fraud Detection",
      content: "Advanced AI technology protects you from scams and fake property listings.",
      iconBgColor: "bg-green-100",
      iconColor: "text-green-600"
    },
    {
      icon: MessageSquare,
      title: "Real-time Chat",
      content: "Connect instantly with landlords and get quick responses to your queries.",
      iconBgColor: "bg-purple-100",
      iconColor: "text-purple-600"
    },
    {
      icon: Search,
      title: "Smart Search",
      content: "Filter properties by location, price, amenities, and more to find your perfect match.",
      iconBgColor: "bg-orange-100",
      iconColor: "text-orange-600"
    }
  ];

  return (
    <section id="features" className="container mx-auto px-6 py-20">
      <div className="grid md:grid-cols-4 gap-8">
        {features.map((item, index) => (
          <PropertyCard key={index} item={item} />
        ))}
      </div>
    </section>
  );
};


export default FeatureSection;