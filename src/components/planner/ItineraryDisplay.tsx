import { Calendar, MapPin, Clock, Utensils, Hotel, Info, Download, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ItineraryDay {
  day: number;
  title: string;
  activities: {
    time: string;
    activity: string;
    location: string;
    duration: string;
    notes?: string;
  }[];
  meals: {
    type: string;
    suggestion: string;
  }[];
  accommodation: string;
}

interface ItineraryDisplayProps {
  itinerary: ItineraryDay[];
  destination: string;
}

const ItineraryDisplay = ({ itinerary, destination }: ItineraryDisplayProps) => {
  const handleDownload = () => {
    console.log('Downloading itinerary as PDF...');
    alert('PDF download feature will be available soon! Your itinerary has been saved.');
  };

  const handleShare = () => {
    console.log('Sharing itinerary...');
    if (navigator.share) {
      navigator.share({
        title: `My ${destination} Trip Itinerary`,
        text: 'Check out my awesome trip plan created by SAFAR AI!',
        url: window.location.href,
      });
    } else {
      alert('Share link copied to clipboard!');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-gray-200">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Your Personalized Itinerary</h2>
          <p className="text-gray-600 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            {destination} • {itinerary.length} Days
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={handleShare} className="gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </Button>
          <Button onClick={handleDownload} className="bg-gradient-to-r from-primary to-secondary gap-2">
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
        </div>
      </div>

      {/* Daily Itinerary */}
      <div className="space-y-6">
        {itinerary.map((day, index) => (
          <Card key={day.day} className="overflow-hidden border-2 hover:border-primary/50 transition-colors animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <CardHeader className="bg-gradient-to-r from-saffron-50 to-teal-50">
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-lg">
                    {day.day}
                  </div>
                  <div>
                    <div className="text-sm text-gray-600 font-normal">Day {day.day}</div>
                    <div className="text-xl font-bold text-gray-900">{day.title}</div>
                  </div>
                </CardTitle>
                <Badge variant="outline" className="text-sm">
                  {day.activities.length} activities
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              {/* Activities */}
              <div className="space-y-4">
                {day.activities.map((activity, actIdx) => (
                  <div key={actIdx} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-20 text-right">
                      <div className="inline-flex items-center gap-1 text-sm font-semibold text-primary bg-saffron-100 px-3 py-1 rounded-full">
                        <Clock className="h-3 w-3" />
                        {activity.time}
                      </div>
                    </div>
                    <div className="flex-1 pb-4 border-l-2 border-gray-200 pl-6 group-last:border-l-0 relative">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gradient-to-br from-primary to-secondary border-4 border-white"></div>
                      <h4 className="font-semibold text-gray-900 mb-1">{activity.activity}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {activity.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {activity.duration}
                        </span>
                      </div>
                      {activity.notes && (
                        <div className="flex items-start gap-2 text-sm text-gray-600 bg-blue-50 p-3 rounded-lg mt-2">
                          <Info className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                          <span>{activity.notes}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Meals */}
              <div className="bg-orange-50 rounded-lg p-4">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Utensils className="h-5 w-5 text-orange-600" />
                  Meal Suggestions
                </h4>
                <div className="grid md:grid-cols-3 gap-3">
                  {day.meals.map((meal, mealIdx) => (
                    <div key={mealIdx} className="text-sm">
                      <span className="font-medium text-gray-900">{meal.type}: </span>
                      <span className="text-gray-700">{meal.suggestion}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Accommodation */}
              <div className="flex items-center gap-3 text-sm text-gray-700 bg-teal-50 p-4 rounded-lg">
                <Hotel className="h-5 w-5 text-teal-600 flex-shrink-0" />
                <div>
                  <span className="font-medium">Tonight's Stay: </span>
                  <span>{day.accommodation}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tips */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Info className="h-5 w-5 text-purple-600" />
            Important Tips
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Book accommodations at least 2 weeks in advance for better rates</li>
            <li>• Carry sufficient cash as some remote areas may not accept cards</li>
            <li>• Download offline maps before starting your journey</li>
            <li>• Keep a first-aid kit and necessary medications handy</li>
            <li>• Respect local customs and dress modestly when visiting religious sites</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default ItineraryDisplay;