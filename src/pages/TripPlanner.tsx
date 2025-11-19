import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Sparkles, IndianRupee, Cloud } from 'lucide-react';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import TripPlannerForm, { TripFormData } from '@/components/planner/TripPlannerForm';
import ItineraryDisplay from '@/components/planner/ItineraryDisplay';
import BudgetBreakdown from '@/components/planner/BudgetBreakdown';
import WeatherCard from '@/components/planner/WeatherCard';
import { invokeLLM } from '@/integrations/core';
import { useToast } from '@/hooks/use-toast';

const TripPlanner = () => {
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [tripData, setTripData] = useState<any>(null);

  const generateItinerary = async (formData: TripFormData) => {
    setIsGenerating(true);
    console.log('Generating itinerary with data:', formData);

    try {
      const prompt = `You are an expert Indian travel planner. Create a detailed ${formData.days}-day trip itinerary for ${formData.selectedDestinations.join(', ')} in ${formData.state}.

Budget: ${formData.budget}
Interests: ${formData.interests.join(', ')}
Transport: ${formData.transport}
Accommodation: ${formData.accommodation}
Additional Info: ${formData.additionalInfo || 'None'}

Please provide:
1. Day-wise detailed itinerary with specific timings, activities, and locations
2. Complete budget breakdown (transport, accommodation, food, activities, miscellaneous)
3. Weather information and crowd levels
4. Safety score (0-100)
5. Money-saving tips
6. Best time to visit
7. Travel warnings if any

Use real, up-to-date information about these destinations. Be specific with place names, costs, and timings.`;

      const response = await invokeLLM({
        prompt: prompt,
        add_context_from_internet: true,
        response_json_schema: {
          type: 'object',
          properties: {
            itinerary: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  day: { type: 'number' },
                  title: { type: 'string' },
                  activities: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        time: { type: 'string' },
                        activity: { type: 'string' },
                        location: { type: 'string' },
                        duration: { type: 'string' },
                        notes: { type: 'string' }
                      }
                    }
                  },
                  meals: {
                    type: 'array',
                    items: {
                      type: 'object',
                      properties: {
                        type: { type: 'string' },
                        suggestion: { type: 'string' }
                      }
                    }
                  },
                  accommodation: { type: 'string' }
                }
              }
            },
            budget: {
              type: 'object',
              properties: {
                total: { type: 'number' },
                transport: { type: 'number' },
                accommodation: { type: 'number' },
                food: { type: 'number' },
                activities: { type: 'number' },
                miscellaneous: { type: 'number' }
              }
            },
            weather: {
              type: 'object',
              properties: {
                temperature: { type: 'string' },
                condition: { type: 'string' },
                humidity: { type: 'string' },
                rainfall: { type: 'string' },
                crowdLevel: { type: 'string' },
                bestTimeToVisit: { type: 'string' },
                warnings: { type: 'array', items: { type: 'string' } }
              }
            },
            safetyScore: { type: 'number' },
            savingsTips: { type: 'array', items: { type: 'string' } }
          }
        }
      });

      console.log('AI Response:', response);
      setTripData({
        ...response,
        destination: formData.selectedDestinations.join(', '),
        state: formData.state,
      });

      toast({
        title: 'Itinerary Generated! 🎉',
        description: 'Your personalized trip plan is ready. Scroll down to view.',
      });
    } catch (error) {
      console.error('Error generating itinerary:', error);
      toast({
        title: 'Oops! Something went wrong',
        description: 'Failed to generate itinerary. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-saffron-500 to-secondary text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">AI Trip Planner</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Tell us your dream, and our AI will create the perfect itinerary with real-time data
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {!tripData ? (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <TripPlannerForm onGenerate={generateItinerary} isGenerating={isGenerating} />
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Back Button */}
              <button
                onClick={() => setTripData(null)}
                className="text-primary hover:text-secondary font-medium flex items-center gap-2"
              >
                ← Plan Another Trip
              </button>

              {/* Results Tabs */}
              <Tabs defaultValue="itinerary" className="w-full">
                <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-3 h-14">
                  <TabsTrigger value="itinerary" className="text-base">
                    <Sparkles className="mr-2 h-5 w-5" />
                    Itinerary
                  </TabsTrigger>
                  <TabsTrigger value="budget" className="text-base">
                    <IndianRupee className="mr-2 h-5 w-5" />
                    Budget
                  </TabsTrigger>
                  <TabsTrigger value="weather" className="text-base">
                    <Cloud className="mr-2 h-5 w-5" />
                    Weather & Safety
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="itinerary" className="mt-8">
                  <ItineraryDisplay
                    itinerary={tripData.itinerary}
                    destination={`${tripData.destination}, ${tripData.state}`}
                  />
                </TabsContent>

                <TabsContent value="budget" className="mt-8">
                  <BudgetBreakdown
                    totalBudget={tripData.budget.total}
                    breakdown={{
                      transport: tripData.budget.transport,
                      accommodation: tripData.budget.accommodation,
                      food: tripData.budget.food,
                      activities: tripData.budget.activities,
                      miscellaneous: tripData.budget.miscellaneous,
                    }}
                    savings={tripData.savingsTips}
                  />
                </TabsContent>

                <TabsContent value="weather" className="mt-8">
                  <WeatherCard
                    destination={`${tripData.destination}, ${tripData.state}`}
                    weather={tripData.weather}
                    safetyScore={tripData.safetyScore}
                  />
                </TabsContent>
              </Tabs>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default TripPlanner;