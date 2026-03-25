import { Card } from '@/components/ui/card';
import type { User } from '@/hooks/useUsers';
import { MapPin, Navigation } from 'lucide-react';

interface InfoGridProps {
  user: User;
}

export function InfoGrid({ user }: InfoGridProps) {
  const { address } = user;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <MapPin className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
          <h3 className="text-lg font-semibold text-foreground">Address</h3>
        </div>
        <div className="space-y-2 ml-8">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Street</p>
            <p className="text-foreground">{address.street}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Suite</p>
            <p className="text-foreground">{address.suite}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">City</p>
            <p className="text-foreground">{address.city}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Zipcode</p>
            <p className="text-foreground">{address.zipcode}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-start gap-3 mb-4">
          <Navigation className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
          <h3 className="text-lg font-semibold text-foreground">Coordinates</h3>
        </div>
        <div className="space-y-3 ml-8">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Latitude</p>
            <p className="text-foreground font-mono">{address.geo.lat}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">Longitude</p>
            <p className="text-foreground font-mono">{address.geo.lng}</p>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <a
              href={`https://www.google.com/maps/search/${address.geo.lat},${address.geo.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline text-sm font-medium"
            >
              View on Google Maps →
            </a>
          </div>
        </div>
      </Card>
    </div>
  );
}
