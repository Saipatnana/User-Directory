import { Mail, Phone, Building2, ArrowRight } from "lucide-react";
import { Button } from "../components/ui/button";
import { useNavigate } from "react-router-dom";
import type { User } from "../hooks/useUsers";

interface UserCardProps {
  user: User;
  index: number;
}

const UserCard = ({ user, index }: UserCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      className="glass glass-hover rounded-xl p-6 opacity-0 animate-fade-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="min-w-0">
          <h3 className="font-semibold text-foreground truncate">{user.name}</h3>
          <p className="text-sm text-muted-foreground truncate">@{user.username}</p>
        </div>
      </div>

      <div className="space-y-2 mb-5 text-sm">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Mail className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{user.email.toLowerCase()}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Phone className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{user.phone}</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <Building2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{user.company.name}</span>
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full group border-border/50 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all"
        onClick={() => navigate(`/user/${user.id}`)}
      >
        View Profile
        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
      </Button>
    </div>
  );
};

export default UserCard;
