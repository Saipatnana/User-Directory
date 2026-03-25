import { Card } from '@/components/ui/card';
import type { User } from '@/hooks/useUsers';
import { Mail, Phone, Globe, Users } from 'lucide-react';

interface UserProfileCardProps {
  user: User;
}

export function UserProfileCard({ user }: UserProfileCardProps) {
  return (
    <Card className="p-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground mb-2">{user.name}</h1>
        <p className="text-lg text-muted-foreground">@{user.username}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="flex items-start gap-3">
          <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-muted-foreground">Email</p>
            <a href={`mailto:${user.email}`} className="text-primary hover:underline break-all">{user.email}</a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Phone className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-muted-foreground">Phone</p>
            <a href={`tel:${user.phone}`} className="text-primary hover:underline">{user.phone}</a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Globe className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-muted-foreground">Website</p>
            <a
              href={`https://${user.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              {user.website}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Users className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-muted-foreground">Company</p>
            <p className="text-foreground">{user.company.name}</p>
          </div>
        </div>
      </div>

      {user.company.catchPhrase && (
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Company Tagline
          </p>
          <p className="text-foreground italic">"{user.company.catchPhrase}"</p>
        </div>
      )}

      {user.company.bs && (
        <div className="mt-4">
          <p className="text-sm font-medium text-muted-foreground mb-2">
            Business Strategy
          </p>
          <p className="text-foreground">{user.company.bs}</p>
        </div>
      )}
    </Card>
  );
}
