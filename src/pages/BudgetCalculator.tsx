import { useState } from 'react';
import { Calculator, IndianRupee, Loader2, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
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
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    destination: '',
    days: '',
    travelers: '',
    accommodation: '',
    foodPreference: '',
  });

  const validateForm = () => {
    if (!formData.destination) {
      toast({
        title: 'Missing Information',
        description: 'Please select a destination',
        variant: 'destructive',
      });
      return false;
    }
    if (!formData.days || parseInt(formData.days) < 1) {
      toast({
        title: 'Missing Information',
        description: 'Please enter the number of days',
        variant: 'destructive',
      });
      return false;
    }
    if (!formData.travelers || parseInt(formData.travelers) < 1) {
      toast({
        title: 'Missing Information',
        description: 'Please enter the number of travelers',
        variant: 'destructive',
      });
      return false;
    }
    if (!formData.accommodation) {
      toast({
        title: 'Missing Information',
        description: 'Please select accommodation type',
        variant: 'destructive',
      });
      return false;
    }
    if (!formData.foodPreference) {
      toast({
        title: 'Missing Information',
        description: 'Please select food preference',
        variant: 'destructive',
      });
      return false;
    }
    return true;
  };

  const handleCalculate = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Form data:', formData);
    
    if (!validateForm()) {
      return;
    }

    setIsCalculating(true);
    setError(null);

    try {
      console.log('Starting budget calculation...');
      
      const prompt = `Calculate a detailed travel budget for a trip to ${formData.destination}, India.

Trip Details:
- Duration: ${formData.days} days
- Number of travelers: ${formData.travelers} people
- Accommodation: ${formData.accommodation}
- Food preference: ${formData.foodPreference}

Please provide a realistic budget estimate with:
1. Total cost per person in Indian Rupees
2. Breakdown by category (transport, accommodation, food, activities, miscellaneous)
3. 3-5 practical money-saving tips for this destination
4. Best month to visit for budget-conscious travelers

Base your estimates on current 2024 prices in India.`;

      console.log('Calling AI with prompt...');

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

      console.log('Budget calculation successful:', response);
      setBudgetResult(response);

      toast({
        title: 'Budget Calculated! 💰',
        description: 'Your trip estimate is ready.',
      });
    } catch (error: any) {
      console.error('Error calculating budget:', error);
      
      let errorMessage = 'Unable to calculate budget. ';
      
      if (error?.message?.includes('fetch')) {
        errorMessage += 'Network connection issue. Please check your internet connection and try again.';
      } else if (error?.message) {
        errorMessage += error.message;
      } else {
        errorMessage += 'Please try again in a moment.';
      }
      
      setError(errorMessage);
      
      toast({
        title: 'Calculation Failed',
        description: 'There was a problem calculating your budget. Please try again.',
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
          {error && (
            <Alert variant="destructive" className="mb-6 max-w-2xl mx-auto">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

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
                      <Label className="text-base font-semibold">
                        Destination <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={formData.destination || undefined}
                        onValueChange={(value) => {
                          console.log('Destination selected:', value);
                          setFormData({...formData, destination: value});
                          setError(null);
                        }}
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
                        <Label className="text-base font-semibold">
                          Number of Days <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          type="number"
                          min="1"
                          max="30"
                          value={formData.days}
                          onChange={(e) => {
                            setFormData({...formData, days: e.target.value});
                            setError(null);
                          }}
                          className="h-12 text-base"
                          placeholder="e.g., 5"
                        />
                      </div>

                      <div className="space-y-3">
                        <Label className="text-base font-semibold">
                          Number of Travelers <span className="text-red-500">*</span>
                        </Label>
                        <Input
                          type="number"
                          min="1"
                          max="20"
                          value={formData.travelers}
                          onChange={(e) => {
                            setFormData({...formData, travelers: e.target.value});
                            setError(null);
                          }}
                          className="h-12 text-base"
                          placeholder="e.g., 2"
                        />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label className="text-base font-semibold">
                        Accommodation Type <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={formData.accommodation || undefined}
                        onValueChange={(value) => {
                          console.log('Accommodation selected:', value);
                          setFormData({...formData, accommodation: value});
                          setError(null);
                        }}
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
                      <Label className="text-base font-semibold">
                        Food Preference <span className="text-red-500">*</span>
                      </Label>
                      <Select
                        value={formData.foodPreference || undefined}
                        onValueChange={(value) => {
                          console.log('Food preference selected:', value);
                          setFormData({...formData, foodPreference: value});
                          setError(null);
                        }}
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
                          Calculating Budget...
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
                  onClick={() => {
                    setBudgetResult(null);
                    setError(null);
                  }}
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