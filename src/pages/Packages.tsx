import { useState } from 'react';
import { Star, MapPin, Calendar, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import { tourPackages } from '@/data/packages';

const Packages = () => {
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('popular');

  const filteredPackages = tourPackages.filter(pkg => 
    filter === 'all' ? true : pkg.category.toLowerCase() === filter
  );

  const sortedPackages = [...filteredPackages].sort((a, b) => {
    if (sort === 'price-low') return a.price - b.price;
    if (sort === 'price-high') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    return 0; // popular (default order)
  });

  const categories = [
    { id: 'all', label: 'All Packages', icon: '🗺️' },
    { id: 'heritage', label: 'Heritage', icon: '🏛️' },
    { id: 'adventure', label: 'Adventure', icon: '🏔️' },
    { id: 'relaxation', label: 'Relaxation', icon: '🧘' },
    { id: 'beach', label: 'Beach', icon: '🏖️' },
    { id: 'spiritual', label: 'Spiritual', icon: '🕉️' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Curated Tour Packages</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Handpicked experiences designed by travel experts. Just pack and go!
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Filters */}
          <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-3">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setFilter(cat.id)}
                  className={`px-4 py-2 rounded-full font-medium transition-all ${
                    filter === cat.id
                      ? 'bg-gradient-to-r from-primary to-secondary text-white shadow-glow'
                      : 'bg-white text-gray-700 border border-gray-200 hover:border-primary'
                  }`}
                >
                  <span className="mr-2">{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>

            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-48 bg-white">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Packages Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sortedPackages.map((pkg, index) => (
              <Card
                key={pkg.id}
                className="group overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/50 animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardHeader className="p-0">
                  <div className="relative overflow-hidden h-64">
                    <img
                      src={pkg.image}
                      alt={pkg.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-2xl font-bold text-gray-900">₹{pkg.price.toLocaleString()}</span>
                    </div>
                    <div className="absolute top-4 left-4 flex gap-2">
                      <Badge className="bg-saffron-500 text-white">{pkg.category}</Badge>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <h3 className="text-2xl font-bold mb-1">{pkg.name}</h3>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4" />
                        <span>{pkg.destination}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      <span className="font-medium">{pkg.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{pkg.rating}</span>
                      <span className="text-sm text-gray-500">({pkg.reviews})</span>
                    </div>
                  </div>

                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                      <Users className="h-4 w-4" />
                      <span className="font-medium">Best for: {pkg.bestFor}</span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <h4 className="font-semibold text-gray-900 text-sm">Highlights:</h4>
                      <ul className="space-y-1">
                        {pkg.highlights.slice(0, 3).map((highlight, idx) => (
                          <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button className="w-full bg-gradient-to-r from-primary to-secondary group-hover:shadow-glow">
                      Book Now
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Packages;