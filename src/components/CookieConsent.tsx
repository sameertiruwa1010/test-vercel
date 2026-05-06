import { useState, useEffect } from "react";
import { X, Cookie } from "lucide-react";
import { Button } from "@/components/ui/button";

const CookieConsent = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setShow(true);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setShow(false);
    // Initialize analytics here if needed
  };

  const acceptEssential = () => {
    localStorage.setItem("cookie-consent", "essential-only");
    setShow(false);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-card border-t border-border shadow-lg">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Cookie className="h-6 w-6 text-primary flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium mb-1">We use cookies to improve your experience</p>
              <p className="text-muted-foreground">
                We use cookies for analytics, personalization, and essential functionality.
                By continuing to use our site, you agree to our{" "}
                <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>.
              </p>
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <Button variant="outline" size="sm" onClick={acceptEssential}>
              Essential Only
            </Button>
            <Button size="sm" onClick={acceptAll}>
              Accept All
            </Button>
            <Button variant="ghost" size="sm" onClick={() => setShow(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;