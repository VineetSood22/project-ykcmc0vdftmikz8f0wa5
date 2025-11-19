import { MapPin, Sparkles, Download, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: MapPin,
    number: '01',
    title: 'Tell Us Your Dream',
    description: 'Select your destination, travel dates, budget, and interests. Takes just 2 minutes!',
  },
  {
    icon: Sparkles,
    number: '02',
    title: 'AI Creates Your Plan',
    description: 'Our smart AI analyzes thousands of options and creates a perfect itinerary just for you.',
  },
  {
    icon: CheckCircle,
    number: '03',
    title: 'Review & Customize',
    description: 'Browse your personalized plan with hotels, activities, and budget. Adjust anything you like.',
  },
  {
    icon: Download,
    number: '04',
    title: 'Download & Travel',
    description: 'Get your complete trip plan as a beautiful PDF. Pack your bags and go!',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-saffron-50 to-transparent opacity-50 -z-10"></div>
      
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Planning Made
            <span className="text-gradient"> Simple</span>
          </h2>
          <p className="text-xl text-gray-600">
            From idea to itinerary in minutes. No research, no stress, just smart planning.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-saffron-300 to-transparent -z-10"></div>
                )}
                
                <div className="text-center space-y-4">
                  {/* Icon */}
                  <div className="relative inline-flex items-center justify-center">
                    <div className="absolute w-24 h-24 bg-saffron-100 rounded-full blur-xl opacity-50"></div>
                    <div className="relative w-20 h-20 bg-gradient-to-br from-saffron-500 to-secondary rounded-full flex items-center justify-center">
                      <Icon className="h-10 w-10 text-white" />
                    </div>
                    {/* Step number */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-saffron-600 text-sm shadow-md border-2 border-saffron-200">
                      {step.number}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a href="/trip-planner">
            <button className="bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-glow transition-all hover:scale-105">
              Start Planning Your Trip →
            </button>
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;