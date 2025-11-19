export interface TourPackage {
  id: string;
  name: string;
  destination: string;
  duration: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  highlights: string[];
  includes: string[];
  category: string;
  bestFor: string;
}

export const tourPackages: TourPackage[] = [
  {
    id: "1",
    name: "Golden Triangle Tour",
    destination: "Delhi - Agra - Jaipur",
    duration: "6 Days / 5 Nights",
    price: 18999,
    image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800",
    rating: 4.8,
    reviews: 245,
    highlights: [
      "Visit Taj Mahal at sunrise",
      "Explore Amber Fort",
      "Red Fort & Qutub Minar",
      "City Palace Jaipur",
      "Traditional Rajasthani dinner"
    ],
    includes: ["5-star hotels", "Private AC transport", "All meals", "Professional guide", "Entry tickets"],
    category: "Heritage",
    bestFor: "First-time visitors to India"
  },
  {
    id: "2",
    name: "Himalayan Adventure",
    destination: "Manali - Leh - Ladakh",
    duration: "8 Days / 7 Nights",
    price: 32999,
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800",
    rating: 4.9,
    reviews: 189,
    highlights: [
      "Rohtang Pass crossing",
      "Pangong Lake visit",
      "Magnetic Hill experience",
      "Nubra Valley sand dunes",
      "Khardung La - World's highest motorable road"
    ],
    includes: ["Oxygen cylinders", "Experienced driver", "Camping equipment", "All permits", "Breakfast & dinner"],
    category: "Adventure",
    bestFor: "Adventure seekers & bikers"
  },
  {
    id: "3",
    name: "Kerala Backwaters Cruise",
    destination: "Kochi - Alleppey - Munnar",
    duration: "5 Days / 4 Nights",
    price: 24999,
    image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
    rating: 4.7,
    reviews: 312,
    highlights: [
      "Luxury houseboat stay",
      "Tea plantation tour",
      "Kathakali dance show",
      "Ayurvedic spa treatment",
      "Fresh Kerala seafood"
    ],
    includes: ["Houseboat accommodation", "All meals", "Pickup & drop", "Sightseeing", "Ayurvedic massage"],
    category: "Relaxation",
    bestFor: "Couples & families"
  },
  {
    id: "4",
    name: "Goa Beach Party Package",
    destination: "North & South Goa",
    duration: "4 Days / 3 Nights",
    price: 12999,
    image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
    rating: 4.6,
    reviews: 428,
    highlights: [
      "Beach parties & clubs",
      "Water sports activities",
      "Dudhsagar waterfall trek",
      "Portuguese fort tours",
      "Sunset cruise"
    ],
    includes: ["Beach resort stay", "Breakfast", "Water sports", "Club entry", "Airport transfers"],
    category: "Beach",
    bestFor: "Youth & groups"
  },
  {
    id: "5",
    name: "Spiritual Haridwar-Rishikesh",
    destination: "Haridwar - Rishikesh",
    duration: "3 Days / 2 Nights",
    price: 9999,
    image: "https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=800",
    rating: 4.9,
    reviews: 267,
    highlights: [
      "Ganga Aarti ceremony",
      "Yoga & meditation sessions",
      "River rafting",
      "Beatles Ashram visit",
      "Temple tours"
    ],
    includes: ["Riverside hotel", "Yoga sessions", "All meals (vegetarian)", "Temple guide", "Rafting"],
    category: "Spiritual",
    bestFor: "Spiritual seekers & yoga enthusiasts"
  },
  {
    id: "6",
    name: "Rajasthan Royal Heritage",
    destination: "Udaipur - Jodhpur - Jaisalmer",
    duration: "7 Days / 6 Nights",
    price: 29999,
    image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800",
    rating: 4.8,
    reviews: 198,
    highlights: [
      "Stay in heritage hotels",
      "Camel safari in Thar desert",
      "Lake Pichola boat ride",
      "Mehrangarh Fort",
      "Traditional folk performances"
    ],
    includes: ["Heritage properties", "Private transport", "Cultural shows", "Desert camping", "All meals"],
    category: "Heritage",
    bestFor: "Culture enthusiasts & photographers"
  }
];