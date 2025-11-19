import { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Loader2, Sparkles } from 'lucide-react';
import { indianStates, travelInterests, transportModes } from '@/data/destinations';
import DestinationSelector from './DestinationSelector';

interface TripPlannerFormProps {
  onGenerate: (data: TripFormData) => void;
  isGenerating: boolean;
}

export interface TripFormData {
  state: string;
  selectedDestinations: string[];
  days: number;
  budget: string;
  interests: string[];
  transport: string;
  accommodation: string;
  additionalInfo: string;
}

const TripPlannerForm = ({ onGenerate, isGenerating }: TripPlannerFormProps) => {
  const [formData, setFormData] = useState<TripFormData>({
    state: '',
    selectedDestinations: [],
    days: 5,
    budget: '',
    interests: [],
    transport: '',
    accommodation: '',
    additionalInfo: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted with data:', formData);
    if (formData.state && formData.selectedDestinations.length > 0 && formData.days && formData.budget) {
      onGenerate(formData);
    }
  };

  const toggleInterest = useCallback((interestId: string) => {
    console.log('Toggling interest:', interestId);
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(i => i !== interestId)
        : [...prev.interests, interestId]
    }));
  }, []);

  const handleStateChange = useCallback((value: string) => {
    console.log('State changed to:', value);
    setFormData(prev => ({...prev, state: value, selectedDestinations: []}));
  }, []);

  const handleBudgetChange = useCallback((value: string) => {
    console.log('Budget changed to:', value);
    setFormData(prev => ({...prev, budget: value}));
  }, []);

  const handleTransportChange = useCallback((transportId: string) => {
    console.log('Transport changed to:', transportId);
    setFormData(prev => ({...prev, transport: transportId}));
  }, []);

  const handleAccommodationChange = useCallback((value: string) => {
    console.log('Accommodation changed to:', value);
    setFormData(prev => ({...prev, accommodation: value}));
  }, []);

  const handleDestinationsChange = useCallback((destinations: string[]) => {
    console.log('Destinations changed to:', destinations);
    setFormData(prev => ({...prev, selectedDestinations: destinations}));
  }, []);

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* State Selection */}
      <div className="space-y-3">
        <Label className="text-lg font-semibold">Which state do you want to explore?</Label>
        <Select 
          value={formData.state || undefined}
          onValueChange={handleStateChange}
        >
          <SelectTrigger className="w-full h-12 text-base">
            <SelectValue placeholder="Select a state" />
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

      {/* Destination Selector */}
      {formData.state && (
        <DestinationSelector
          state={formData.state}
          selectedDestinations={formData.selectedDestinations}
          onDestinationsChange={handleDestinationsChange}
        />
      )}

      {/* Days and Budget */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <Label className="text-lg font-semibold">How many days?</Label>
          <Input
            type="number"
            min="1"
            max="30"
            value={formData.days}
            onChange={(e) => {
              const days = parseInt(e.target.value) || 1;
              console.log('Days changed to:', days);
              setFormData(prev => ({...prev, days}));
            }}
            className="h-12 text-base"
            required
          />
        </div>

        <div className="space-y-3">
          <Label className="text-lg font-semibold">Budget per person</Label>
          <Select 
            value={formData.budget || undefined}
            onValueChange={handleBudgetChange}
          >
            <SelectTrigger className="h-12 text-base">
              <SelectValue placeholder="Select budget range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="budget">Budget (₹10,000 - ₹20,000)</SelectItem>
              <SelectItem value="moderate">Moderate (₹20,000 - ₹40,000)</SelectItem>
              <SelectItem value="premium">Premium (₹40,000 - ₹70,000)</SelectItem>
              <SelectItem value="luxury">Luxury (₹70,000+)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Travel Interests */}
      <div className="space-y-3">
        <Label className="text-lg font-semibold">What kind of experience are you looking for?</Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {travelInterests.map((interest) => (
            <div
              key={interest.id}
              className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${
                formData.interests.includes(interest.id)
                  ? 'border-primary bg-saffron-50 shadow-md'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
              }`}
              onClick={() => toggleInterest(interest.id)}
            >
              <Checkbox
                checked={formData.interests.includes(interest.id)}
                className="pointer-events-none"
              />
              <div className="flex items-center gap-2">
                <span className="text-2xl">{interest.icon}</span>
                <span className="text-sm font-medium">{interest.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transport Mode */}
      <div className="space-y-3">
        <Label className="text-lg font-semibold">Preferred mode of transport</Label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {transportModes.map((mode) => (
            <div
              key={mode.id}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all text-center hover:scale-105 ${
                formData.transport === mode.id
                  ? 'border-primary bg-saffron-50 shadow-md'
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
              }`}
              onClick={() => handleTransportChange(mode.id)}
            >
              <div className="text-3xl mb-2">{mode.icon}</div>
              <div className="font-medium text-sm">{mode.label}</div>
              <div className="text-xs text-gray-500 mt-1">
                {mode.speed} • {mode.cost}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Accommodation */}
      <div className="space-y-3">
        <Label className="text-lg font-semibold">Accommodation preference</Label>
        <Select 
          value={formData.accommodation || undefined}
          onValueChange={handleAccommodationChange}
        >
          <SelectTrigger className="h-12 text-base">
            <SelectValue placeholder="Select accommodation type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="budget">Budget Hotels / Hostels</SelectItem>
            <SelectItem value="mid-range">Mid-range Hotels (3★)</SelectItem>
            <SelectItem value="premium">Premium Hotels (4★)</SelectItem>
            <SelectItem value="luxury">Luxury Hotels / Resorts (5★)</SelectItem>
            <SelectItem value="homestay">Homestays / Guesthouses</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Additional Information */}
      <div className="space-y-3">
        <Label className="text-lg font-semibold">Any special requests? (Optional)</Label>
        <Textarea
          placeholder="E.g., I'm vegetarian, traveling with kids, prefer morning activities, etc."
          value={formData.additionalInfo}
          onChange={(e) => setFormData(prev => ({...prev, additionalInfo: e.target.value}))}
          className="min-h-24 text-base"
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        size="lg"
        className="w-full bg-gradient-to-r from-primary to-secondary hover:shadow-glow text-lg py-6"
        disabled={isGenerating || !formData.state || formData.selectedDestinations.length === 0 || !formData.budget}
      >
        {isGenerating ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Generating Your Perfect Itinerary...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-5 w-5" />
            Generate AI Itinerary
          </>
        )}
      </Button>
    </form>
  );
};

export default TripPlannerForm;