import { CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';

interface SuccessPageProps {
  onReset: () => void;
}

export function SuccessPage({ onReset }: SuccessPageProps) {
  return (
    <div className="w-full max-w-md">
      <Card>
        <CardContent className="pt-12 pb-8">
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <div className="rounded-full bg-green-100 p-3">
                <CheckCircle2 className="h-16 w-16 text-green-600" />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl">Registration Successful!</h2>
              <p className="text-gray-600">
                Thank you for registering for Sarawak Youth Talent 2025!
              </p>
              <p className="text-sm text-gray-500">
                We have received your poster submission. You will be contacted via email within 3-5 working days.
              </p>
            </div>

            <div className="pt-4">
              <Button onClick={onReset} className="w-full">
                Return to Home
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}