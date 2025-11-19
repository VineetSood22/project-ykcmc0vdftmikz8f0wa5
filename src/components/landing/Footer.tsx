import { Link } from 'react-router-dom';
import { Plane, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-saffron-500 to-secondary p-2 rounded-lg">
                <Plane className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">SAFAR AI</span>
            </div>
            <p className="text-sm text-gray-400">
              Your intelligent travel companion for exploring incredible India. Powered by AI, designed for wanderers.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-saffron-500 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-saffron-500 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-saffron-500 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-saffron-500 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-saffron-400 transition-colors">Home</Link></li>
              <li><Link to="/trip-planner" className="hover:text-saffron-400 transition-colors">Plan Trip</Link></li>
              <li><Link to="/packages" className="hover:text-saffron-400 transition-colors">Tour Packages</Link></li>
              <li><Link to="/budget-calculator" className="hover:text-saffron-400 transition-colors">Budget Calculator</Link></li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div>
            <h3 className="text-white font-semibold mb-4">Popular Destinations</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-saffron-400 transition-colors">Himachal Pradesh</a></li>
              <li><a href="#" className="hover:text-saffron-400 transition-colors">Rajasthan</a></li>
              <li><a href="#" className="hover:text-saffron-400 transition-colors">Kerala</a></li>
              <li><a href="#" className="hover:text-saffron-400 transition-colors">Goa</a></li>
              <li><a href="#" className="hover:text-saffron-400 transition-colors">Uttarakhand</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-saffron-400 flex-shrink-0 mt-0.5" />
                <span>support@safarai.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 text-saffron-400 flex-shrink-0 mt-0.5" />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-saffron-400 flex-shrink-0 mt-0.5" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-gray-400">
            © 2024 SAFAR AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-saffron-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-saffron-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-saffron-400 transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;