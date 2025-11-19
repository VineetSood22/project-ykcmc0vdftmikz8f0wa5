import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, MapPin, Calendar, IndianRupee } from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();
  const [quickSearch, setQuickSearch] = useState({
    destination: '',
    days: '',
    budget: '',
  });

  const handleQuickPlan = () => {
    const params = new URLSearchParams();
    if (quickSearch.destination) params.set('destination', quickSearch.destination);
    if (quickSearch.days) params.set('days', quickSearch.days);
    if (quickSearch.budget) params.set('budget', quickSearch.budget);
    navigate(`/trip-planner?${params.toString()}`);
  };

  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://ellprnxjjzatijdxcogk.supabase.co/storage/v1/object/public/files/chat-generated-images/project-ykcmc0vdftmikz8f0wa5/c0f96df1-812e-46c9-a5d8-652a47a9b83d.png"
          alt="Beautiful Indian travel destinations"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white space-y-6 animate-fade-in">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <Sparkles className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-medium">AI-Powered Travel Planning</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
              Your Perfect
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-saffron-400 to-teal-400">
                Indian Adventure
              </span>
              Starts Here
            </h1>

            <p className="text-xl text-gray-200 max-w-lg">
              Plan personalized trips across India with AI. Get instant itineraries, budget estimates, 
              and smart recommendations tailored just for you.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-saffron-500 to-saffron-600 hover:shadow-glow text-lg px-8"
                onClick={() => navigate('/trip-planner')}
              >
                Start Planning Free
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 text-lg px-8"
                onClick={() => navigate('/packages')}
              >
                View Packages
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-saffron-400">50K+</div>
                <div className="text-sm text-gray-300">Trips Planned</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-teal-400">4.9★</div>
                <div className="text-sm text-gray-300">User Rating</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-400">1000+</div>
                <div className="text-sm text-gray-300">Destinations</div>
              </div>
            </div>
          </div>

          {/* Right - Quick Plan Form */}
          <div className="glass-effect rounded-2xl p-8 space-y-6 animate-fade-in animate-delay-200">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold text-gray-900">Quick Trip Planner</h3>
              <p className="text-gray-600">Get instant AI-powered itinerary</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Where do you want to go?
                </label>
                <Select onValueChange={(value) => setQuickSearch({...quickSearch, destination: value})}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select destination" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Himachal Pradesh">Himachal Pradesh</SelectItem>
                    <SelectItem value="Uttarakhand">Uttarakhand</SelectItem>
                    <SelectItem value="Rajasthan">Rajasthan</SelectItem>
                    <SelectItem value="Goa">Goa</SelectItem>
                    <SelectItem value="Kerala">Kerala</SelectItem>
                    <SelectItem value="Jammu & Kashmir">Jammu & Kashmir</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Days
                  </label>
                  <Input
                    type="number"
                    placeholder="e.g., 5"
                    className="bg-white"
                    value={quickSearch.days}
                    onChange={(e) => setQuickSearch({...quickSearch, days: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <IndianRupee className="h-4 w-4" />
                    Budget
                  </label>
                  <Select onValueChange={(value) => setQuickSearch({...quickSearch, budget: value})}>
                    <SelectTrigger className="bg-white">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="budget">Budget (₹10k-20k)</SelectItem>
                      <SelectItem value="moderate">Moderate (₹20k-40k)</SelectItem>
                      <SelectItem value="luxury">Luxury (₹40k+)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button 
                className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-glow text-lg py-6"
                onClick={handleQuickPlan}
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Generate AI Itinerary
              </Button>
            </div>

            <p className="text-xs text-center text-gray-500">
              ✓ No credit card required • ✓ Instant results • ✓ 100% free
            </p>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute bottom-10 left-10 animate-float hidden lg:block">
        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-sm">
          🎒 Smart Packing Lists
        </div>
      </div>
      <div className="absolute top-32 right-20 animate-float hidden lg:block" style={{animationDelay: '1s'}}>
        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-sm">
          🗺️ Real-time Weather
        </div>
      </div>
    </section>
  );
};

export default Hero;