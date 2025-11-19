import { Cloud, CloudRain, Sun, Wind, Droplets, ThermometerSun, Users, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface WeatherInfo {
  temperature: string;
  condition: string;
  humidity: string;
  rainfall: string;
  crowdLevel: 'low' | 'medium' | 'high';
  bestTimeToVisit: string;
  warnings?: string[];
}

interface WeatherCardProps {
  destination: string;
  weather: WeatherInfo;
  safetyScore: number;
}

const WeatherCard = ({ destination, weather, safetyScore }: WeatherCardProps) => {
  const crowdColors = {
    low: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700',
  };

  const getSafetyColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Weather Card */}
      <Card className="overflow-hidden border-2 hover:border-primary/50 transition-colors">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50">
          <CardTitle className="flex items-center gap-2">
            <Cloud className="h-6 w-6 text-blue-600" />
            Weather & Conditions for {destination}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Current Weather */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-5xl font-bold text-gray-900">{weather.temperature}</div>
                  <div className="text-lg text-gray-600 mt-1">{weather.condition}</div>
                </div>
                <Sun className="h-20 w-20 text-yellow-500" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Droplets className="h-5 w-5 text-blue-500" />
                    <span className="font-medium">Humidity</span>
                  </div>
                  <span className="font-semibold">{weather.humidity}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-700">
                    <CloudRain className="h-5 w-5 text-blue-500" />
                    <span className="font-medium">Rainfall</span>
                  </div>
                  <span className="font-semibold">{weather.rainfall}</span>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 text-gray-700">
                    <Users className="h-5 w-5 text-purple-500" />
                    <span className="font-medium">Crowd Level</span>
                  </div>
                  <Badge className={crowdColors[weather.crowdLevel]}>
                    {weather.crowdLevel.toUpperCase()}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Safety Score & Best Time */}
            <div className="space-y-4">
              <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                    <ThermometerSun className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-600">Safety Score</div>
                    <div className={`text-3xl font-bold ${getSafetyColor(safetyScore)}`}>
                      {safetyScore}/100
                    </div>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className={`h-full transition-all ${
                      safetyScore >= 80 ? 'bg-green-500' : safetyScore >= 60 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${safetyScore}%` }}
                  />
                </div>
              </div>

              <div className="p-6 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl border border-teal-200">
                <div className="flex items-center gap-2 mb-2">
                  <Sun className="h-5 w-5 text-teal-600" />
                  <span className="font-semibold text-gray-900">Best Time to Visit</span>
                </div>
                <p className="text-gray-700">{weather.bestTimeToVisit}</p>
              </div>

              {weather.warnings && weather.warnings.length > 0 && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="h-5 w-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="font-semibold text-red-900 text-sm">Travel Warnings</div>
                      {weather.warnings.map((warning, index) => (
                        <p key={index} className="text-sm text-red-700">• {warning}</p>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WeatherCard;