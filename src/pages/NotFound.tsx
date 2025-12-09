import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import FloatingParticles from "@/components/FloatingParticles";
import Navbar from "@/components/Navbar";
import GlowingText from "@/components/GlowingText";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <FloatingParticles />
      <Navbar />
      
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center relative">
          {/* Large 404 */}
          <div className="relative mb-8">
            <span className="text-[200px] md:text-[300px] font-display font-bold gradient-text opacity-20 select-none animate-pulse">
              404
            </span>
            <div className="absolute inset-0 flex items-center justify-center">
              <h1 className="text-6xl md:text-8xl font-display font-bold">
                <GlowingText blinking>Oops!</GlowingText>
              </h1>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-md mx-auto animate-slide-up">
            The page you're looking for seems to have vanished into the digital void.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Button asChild variant="hero" size="xl" className="group">
              <Link to="/">
                <Home className="w-5 h-5 mr-2" />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="xl" className="group" onClick={() => window.history.back()}>
              <span className="cursor-pointer">
                <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                Go Back
              </span>
            </Button>
          </div>

          {/* Floating elements */}
          <div className="absolute -top-20 -left-20 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-float" />
          <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-secondary/20 rounded-full blur-3xl animate-float-slow" />
        </div>
      </div>
    </div>
  );
};

export default NotFound;
