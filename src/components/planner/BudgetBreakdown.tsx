import { IndianRupee, Plane, Hotel, Utensils, Camera, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface BudgetItem {
  category: string;
  amount: number;
  percentage: number;
  icon: any;
  color: string;
}

interface BudgetBreakdownProps {
  totalBudget: number;
  breakdown: {
    transport: number;
    accommodation: number;
    food: number;
    activities: number;
    miscellaneous: number;
  };
  savings?: string[];
}

const BudgetBreakdown = ({ totalBudget, breakdown, savings }: BudgetBreakdownProps) => {
  const budgetItems: BudgetItem[] = [
    {
      category: 'Transport',
      amount: breakdown.transport,
      percentage: (breakdown.transport / totalBudget) * 100,
      icon: Plane,
      color: 'from-blue-500 to-blue-600',
    },
    {
      category: 'Accommodation',
      amount: breakdown.accommodation,
      percentage: (breakdown.accommodation / totalBudget) * 100,
      icon: Hotel,
      color: 'from-purple-500 to-purple-600',
    },
    {
      category: 'Food & Dining',
      amount: breakdown.food,
      percentage: (breakdown.food / totalBudget) * 100,
      icon: Utensils,
      color: 'from-orange-500 to-orange-600',
    },
    {
      category: 'Activities',
      amount: breakdown.activities,
      percentage: (breakdown.activities / totalBudget) * 100,
      icon: Camera,
      color: 'from-green-500 to-green-600',
    },
    {
      category: 'Miscellaneous',
      amount: breakdown.miscellaneous,
      percentage: (breakdown.miscellaneous / totalBudget) * 100,
      icon: IndianRupee,
      color: 'from-teal-500 to-teal-600',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Total Budget Card */}
      <Card className="overflow-hidden border-2 border-primary">
        <CardHeader className="bg-gradient-to-r from-saffron-500 to-secondary text-white">
          <CardTitle className="flex items-center justify-between">
            <span className="text-2xl">Total Estimated Cost</span>
            <div className="text-right">
              <div className="text-4xl font-bold">₹{totalBudget.toLocaleString()}</div>
              <div className="text-sm opacity-90">Per person</div>
            </div>
          </CardTitle>
        </CardHeader>
      </Card>

      {/* Detailed Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <IndianRupee className="h-6 w-6 text-primary" />
            Detailed Budget Breakdown
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {budgetItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={item.category} className="space-y-2 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{item.category}</div>
                      <div className="text-sm text-gray-500">{item.percentage.toFixed(1)}% of total</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-gray-900">₹{item.amount.toLocaleString()}</div>
                  </div>
                </div>
                <Progress value={item.percentage} className="h-2" />
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Money Saving Tips */}
      {savings && savings.length > 0 && (
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-800">
              <TrendingDown className="h-6 w-6" />
              Money-Saving Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {savings.map((tip, index) => (
                <li key={index} className="flex items-start gap-3 text-sm text-gray-700">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Budget Tips */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <h4 className="font-semibold text-gray-900 mb-3">Budget Planning Tips</h4>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Always keep 10-15% buffer for unexpected expenses</li>
            <li>• Book transport and accommodation in advance for better deals</li>
            <li>• Use travel passes for public transport when available</li>
            <li>• Try local eateries instead of tourist restaurants to save money</li>
            <li>• Look for free walking tours and off-season discounts</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
};

export default BudgetBreakdown;