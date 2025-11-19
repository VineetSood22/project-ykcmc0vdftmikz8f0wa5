import { useState } from 'react';
import { Calculator, IndianRupee, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Header from '@/components/landing/Header';
import Footer from '@/components/landing/Footer';
import BudgetBreakdown from '@/components/planner/BudgetBreakdown';
import { invokeLLM } from '@/integrations/core';
import { useToast } from '@/hooks/use-toast';
import { indianStates } from '@/data/destinations';

const BudgetCalculator = () => {
  const { toast } = useToast();
  const [isCalculating, setIsCalculating] = useState(false);
  const [budgetResult, setBudgetResult] = useState<any>(null);
  const [formData, setFormData] = useState({
    destination: '',
    days: '',
    travelers: '',
    accommodation: '',
    foodPreference: '',
  });

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculating(true);

    try {
      const prompt = `Calculate a detailed travel budget for:
Destination: ${formData.destination}
Duration: ${formData.days} days
Number of travelers: ${formData.travelers}
Accommodation type: ${formData.accommodation}
Food preference: ${formData.foodPreference}

Provide:
1. Total estimated cost per person
2. Detailed breakdown: transport, accommodation, food, activities, miscellaneous
3. Money-saving tips specific to this destination
4. Best month to visit for budget travelers

Use real current prices for India.`;

      const response = await invokeLLM({
        prompt,
        add_context_from_internet: true,
        response_json_schema: {
          type: 'object',
          properties: {
            totalBudget: { type: 'number' },
            breakdown: {
              type: 'object',
              properties: {
                transport: { type: 'number' },
                accommodation: { type: 'number' },
                food: { type: 'number' },
                activities: { type: 'number' },
                miscellaneous: { type: 'number' },
              }
            },
            savingsTips: { type: 'array', items: { type: 'string' } },
            bestMonth: { type: 'string' },
          }
        }
      });

      console.log('Budget calculation response:', response);
      setBudgetResult(response);

      toast({
        title: 'Budget Calculated! 💰',
        description: 'Your trip estimate is ready.',
      });
    } catch (error) {
      console.error('Error calculating budget:', error);
      toast({
        title: 'Calculation Failed',
        description: 'Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <Calculator className="h-16 w-16 mx-auto mb-4" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Budget Calculator</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Get accurate cost estimates for your Indian adventure in seconds
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {!budgetResult ? (
            <div className="max-w-2xl mx-auto">
              <Card className="shadow-xl border-2">
                <CardHeader className="bg-gradient-to-r from-teal-50 to-cyan-50">
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <IndianRupee className="h-7 w-7 text-teal-600" />
                    Calculate Your Trip Budget
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                  <form onSubmit={handleCalculate} className="space-y-6">
                    <div className="space-y-3">
                      <Label className="text-base font-semibold">Destination</Label>
                      <Select
                        value={formData.destination}
                        onValueChange={(value) => setFormData({...formData, destination: value})}
                        required
                      >
                        <SelectTrigger className="h-12 text-base">
                          <SelectValue placeholder="Select destination" />
                        </SelectTrigger>
                        <SelectContent>
                          {indianStates.map((state) => (
                            <SelectItem key={state.name} value={state.name}>
                              {state.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label className="text-base font-semibold">Number of Days</Label>
                        <Input
                          type="number"
                          min="1"
                          max="30"
                          value={formData.days}
                          onChange={(e) => setFormData({...formData, days: e.target.value})}
                          className="h-12 text-base"
                          placeholder="e.g., 5"
                          required
                        />
                      </div>

                      <div className="space-y-3">
                        <Label className="text-base font-semibold">Number of Travelers</Label>
                        <Input
                          type="number"
                          min="1"
                          max="20"
                          value={formData.travelers}
                          onChange={(e) => setFormData({...formData, travelers: e.target.value})}
                          className="h-12 text-base"
                          placeholder="e.g., 2"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-base font-semibold">Accommodation Type</Label>
                      <Select
                        value={formData.accommodation}
                        onValueChange={(value) => setFormData({...formData, accommodation: value})}
                        required
                      >
                        <SelectTrigger className="h-12 text-base">
                          <SelectValue placeholder="Select accommodation" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="budget">Budget (Hostels, Budget Hotels)</SelectItem>
                          <SelectItem value="mid-range">Mid-range (3★ Hotels)</SelectItem>
                          <SelectItem value="premium">Premium (4★ Hotels)</SelectItem>
                          <SelectItem value="luxury">Luxury (5★ Hotels & Resorts)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-base font-semibold">Food Preference</Label>
                      <Select
                        value={formData.foodPreference}
                        onValueChange={(value) => setFormData({...formData, foodPreference: value})}
                        required
                      >
                        <SelectTrigger className="h-12 text-base">
                          <SelectValue placeholder="Select food preference" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="budget">Street Food & Local Eateries</SelectItem>
                          <SelectItem value="moderate">Mix of Local & Restaurants</SelectItem>
                          <SelectItem value="premium">Fine Dining & Restaurants</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-gradient-to-r from-green-600 to-teal-600 hover:shadow-glow text-lg py-6"
                      disabled={isCalculating}
                    >
                      {isCalculating ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Calculating...
                        </>
                      ) : (
                        <>
                          <Calculator className="mr-2 h-5 w-5" />
                          Calculate Budget
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold">Your Budget Estimate</h2>
                <Button
                  variant="outline"
                  onClick={() => setBudgetResult(null)}
                >
                  Calculate Again
                </Button>
              </div>

              <BudgetBreakdown
                totalBudget={budgetResult.totalBudget}
                breakdown={budgetResult.breakdown}
                savings={budgetResult.savingsTips}
              />

              {budgetResult.bestMonth && (
                <Card className="bg-gradient-to-r from-yellow-50 to-amber-50 border-yellow-200">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                      <span className="text-2xl">💡</span>
                      Best Time for Budget Travelers
                    </h3>
                    <p className="text-gray-700">{budgetResult.bestMonth}</p>
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BudgetCalculator;