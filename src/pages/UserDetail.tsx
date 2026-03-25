import { useParams, useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import type { User } from "@/hooks/useUsers";
import { UserProfileCard } from "@/components/UserProfileCard";
import { InfoGrid } from "@/components/InfoGrid";
import { ArrowLeft } from "lucide-react";
import SEO from "@/components/SEO";

const UserDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("User not found");
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <SEO title="Loading User... | User Directory" />
        <div className="glass rounded-xl p-12 animate-pulse-soft">
          <div className="h-6 w-48 bg-muted rounded mx-auto" />
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <SEO title="User Not Found | User Directory" />
        <div className="glass rounded-xl p-12 text-center max-w-md">
          <h2 className="text-lg font-semibold text-foreground mb-2">
            User not found
          </h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <Button onClick={() => navigate("/")} variant="outline">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    // <div className="min-h-screen bg-background">
    //   <header className="border-b border-border/50 glass sticky top-0 z-10">
    //     <div className="container mx-auto px-4 py-4 flex items-center gap-3">
    //       <Button
    //         variant="ghost"
    //         size="icon"
    //         onClick={() => navigate("/")}
    //         className="shrink-0"
    //       >
    //         <ArrowLeft className="h-5 w-5" />
    //       </Button>
    //       <h1 className="text-xl font-bold text-foreground tracking-tight truncate">
    //         {user.name}
    //       </h1>
    //     </div>
    //   </header>

    //   <main className="container mx-auto px-4 py-8 max-w-3xl space-y-6">
    //     {/* Profile header */}
    //     <div className="glass rounded-xl p-8 text-center animate-fade-in">
    //       <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-3xl mx-auto mb-4">
    //         {user.name.charAt(0)}
    //       </div>
    //       <h2 className="text-2xl font-bold text-foreground">{user.name}</h2>
    //       <p className="text-muted-foreground mt-1">{user.company.catchPhrase}</p>
    //     </div>

    //     {/* Contact info */}
    //     <div className="glass rounded-xl p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
    //       <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
    //         Contact Information
    //       </h3>
    //       <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    //         {infoItems.map((item) => (
    //           <div key={item.label} className="flex items-center gap-3">
    //             <div className="h-9 w-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
    //               <item.icon className="h-4 w-4 text-primary" />
    //             </div>
    //             <div className="min-w-0">
    //               <p className="text-xs text-muted-foreground">{item.label}</p>
    //               <p className="text-sm font-medium text-foreground truncate">{item.value}</p>
    //             </div>
    //           </div>
    //         ))}
    //       </div>
    //     </div>

    //     {/* Address */}
    //     <div className="glass rounded-xl p-6 animate-fade-in" style={{ animationDelay: "200ms" }}>
    //       <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
    //         <MapPin className="h-4 w-4" /> Address
    //       </h3>
    //       <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
    //         {addressItems.map((item) => (
    //           <div key={item.label}>
    //             <p className="text-xs text-muted-foreground">{item.label}</p>
    //             <p className="text-sm font-medium text-foreground">{item.value}</p>
    //           </div>
    //         ))}
    //       </div>
    //     </div>

    //     {/* Geo */}
    //     <div className="glass rounded-xl p-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
    //       <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
    //         <Navigation className="h-4 w-4" /> Geo-coordinates
    //       </h3>
    //       <div className="grid grid-cols-2 gap-4">
    //         {geoItems.map((item) => (
    //           <div key={item.label} className="bg-muted/50 rounded-lg p-4 text-center">
    //             <p className="text-xs text-muted-foreground mb-1">{item.label}</p>
    //             <p className="text-lg font-mono font-semibold text-foreground">{item.value}</p>
    //           </div>
    //         ))}
    //       </div>
    //     </div>

    //     {/* Back button */}
    //     <div className="text-center pb-4">
    //       <Button
    //         onClick={() => navigate("/")}
    //         className="bg-primary text-primary-foreground hover:bg-primary/90"
    //       >
    //         <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
    //       </Button>
    //     </div>
    //   </main>
    // </div>
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background">
      <SEO
        title={`${user.name} | User Directory`}
        description={`Profile details and contact information for ${user.name}.`}
      />
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Back Button */}
        <Link to="/" className="inline-block mb-8">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Directory
          </Button>
        </Link>

        {/* Profile Section */}
        <UserProfileCard user={user} />

        {/* Details Section */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Location & Details
          </h2>
          <InfoGrid user={user} />
        </div>
      </div>
    </main>
  );
};

export default UserDetail;
