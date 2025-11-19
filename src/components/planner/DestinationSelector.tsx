import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { indianStates } from '@/data/destinations';
import { MapPin, Clock } from 'lucide-react';

interface DestinationSelectorProps {
  state: string;
  selectedDestinations: string[];
  onDestinationsChange: (destinations: string[]) => void;
}

const DestinationSelector = ({ state, selectedDestinations, onDestinationsChange }: DestinationSelectorProps) => {
  const stateData = indianStates.find(s => s.name === state);

  if (!stateData) return null;

  const toggleDestination = (destinationName: string) => {
    console.log('Toggling destination:', destinationName);
    if (selectedDestinations.includes(destinationName)) {
      onDestinationsChange(selectedDestinations.filter(d => d !== destinationName));
    } else {
      onDestinationsChange([...selectedDestinations, destinationName]);
    }
  };

  const categoryColors: Record<string, string> = {
    'spiritual': 'bg-purple-100 text-purple-700',
    'adventure': 'bg-green-100 text-green-700',
    'beach': 'bg-blue-100 text-blue-700',
    'hill-station': 'bg-teal-100 text-teal-700',
    'heritage': 'bg-orange-100 text-orange-700',
    'wildlife': 'bg-emerald-100 text-emerald-700',
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <Label className="text-lg font-semibold">
          Select places you want to visit in {state}
        </Label>
        <span className="text-sm text-gray-500">
          {selectedDestinations.length} selected
        </span>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {stateData.destinations.map((destination) => {
          const isSelected = selectedDestinations.includes(destination.name);
          return (
            <div
              key={destination.name}
              className={`group flex items-start space-x-4 p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md hover:scale-[1.02] ${
                isSelected
                  ? 'border-primary bg-saffron-50 shadow-sm'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => toggleDestination(destination.name)}
            >
              <Checkbox
                checked={isSelected}
                onCheckedChange={(e) => {
                  e.preventDefault?.();
                }}
                className="mt-1 pointer-events-none"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="h-4 w-4 text-primary flex-shrink-0" />
                  <h4 className="font-semibold text-gray-900">{destination.name}</h4>
                </div>
                <p className="text-sm text-gray-600 mb-2">{destination.description}</p>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-xs px-2 py-1 rounded-full ${categoryColors[destination.category]}`}>
                    {destination.category.replace('-', ' ')}
                  </span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    Best: {destination.bestTime}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selectedDestinations.length === 0 && (
        <p className="text-sm text-center py-4 text-gray-500">
          Select at least one destination to continue
        </p>
      )}
    </div>
  );
};

export default DestinationSelector;