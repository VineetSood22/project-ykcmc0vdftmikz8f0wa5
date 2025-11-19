import { Sparkles, IndianRupee, Cloud, Shield, Route, Hotel, Map, MessageSquare } from 'lucide-react';

const features = [
  {
    icon: Sparkles,
    title: 'AI Itinerary Generator',
    description: 'Get personalized day-wise plans with places to visit, activities, and travel times.',
    color: 'from-saffron-500 to-orange-600',
  },
  {
    icon: IndianRupee,
    title: 'Smart Budget Planner',
    description: 'Detailed cost breakdown for travel, stay, food, and activities. Save smartly!',
    color: 'from-teal-500 to-cyan-600',
  },
  {
    icon: Cloud,
    title: 'Weather & Crowd Predictor',
    description: 'Real-time weather forecasts and crowd levels to plan the perfect time to visit.',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    icon: Shield,
    title: 'Travel Safety Score',
    description: 'AI-powered safety ratings based on current conditions, crowd, and historical data.',
    color: 'from-green-500 to-emerald-600',
  },
  {
    icon: Route,
    title: 'Multi-City Optimizer',
    description: 'Planning multiple cities? Get the fastest and cheapest route automatically.',
    color: 'from-purple-500 to-violet-600',
  },
  {
    icon: Hotel,
    title: 'Hotel Recommender',
    description: 'Family-friendly, couple-safe, or solo traveler options with AI-summarized reviews.',
    color: 'from-pink-500 to-rose-600',
  },
  {
    icon: Map,
    title: 'Interactive Map Explorer',
    description: 'Click any place to discover hidden gems, local cuisine, and expert travel tips.',
    color: 'from-amber-500 to-yellow-600',
  },
  {
    icon: MessageSquare,
    title: 'AI Travel Assistant',
    description: 'Chat with our AI like a local guide. Ask anything about your destination!',
    color: 'from-red-500 to-orange-600',
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-saffron-100 text-saffron-700 px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            Powered by Advanced AI
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Everything You Need for the
            <span className="text-gradient"> Perfect Trip</span>
          </h2>
          <p className="text-xl text-gray-600">
            From planning to packing, our AI handles every detail so you can focus on creating memories.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-transparent hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Trust badges */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-gray-600">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span className="text-sm font-medium">Real-time Data</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-medium">100% Personalized</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
            <span className="text-sm font-medium">India-Specific</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
            <span className="text-sm font-medium">Always Free</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;