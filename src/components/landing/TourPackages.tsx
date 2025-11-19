import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Star, MapPin, Calendar, ArrowRight } from 'lucide-react';
import { tourPackages } from '@/data/packages';

const TourPackages = () => {
  const featuredPackages = tourPackages.slice(0, 3);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Popular
            <span className="text-gradient"> Tour Packages</span>
          </h2>
          <p className="text-xl text-gray-600">
            Can't decide? Start with our expertly curated packages designed for every type of traveler.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredPackages.map((pkg, index) => (
            <div
              key={pkg.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={pkg.image}
                  alt={pkg.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm font-bold text-gray-900">
                  ₹{pkg.price.toLocaleString()}
                </div>
                <div className="absolute top-4 left-4 bg-saffron-500 text-white px-3 py-1.5 rounded-full text-xs font-semibold">
                  {pkg.category}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                    {pkg.name}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{pkg.destination.split(' - ')[0]}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{pkg.duration.split(' / ')[0]}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="font-semibold text-gray-900">{pkg.rating}</span>
                  </div>
                  <span className="text-sm text-gray-500">({pkg.reviews} reviews)</span>
                </div>

                <div className="pt-2 border-t border-gray-100">
                  <p className="text-sm text-gray-600 mb-3">{pkg.bestFor}</p>
                  <Link to="/packages">
                    <Button className="w-full bg-gradient-to-r from-primary to-secondary group-hover:shadow-glow">
                      View Details
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link to="/packages">
            <Button variant="outline" size="lg" className="border-2 border-primary text-primary hover:bg-primary hover:text-white">
              View All Packages
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TourPackages;