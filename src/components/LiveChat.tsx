import { useState } from "react";
import { MessageCircle, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const LiveChat = () => {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = "6478318485";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=Hi! I'm interested in renovation services.`;
  const messengerUrl = "https://m.me/YOUR_PAGE_ID"; // Replace with actual Facebook page

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          size="lg"
          className="rounded-full h-14 w-14 shadow-lg hover:shadow-xl transition-all duration-300 bg-primary hover:bg-primary/90"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>
      </div>

      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 bg-card rounded-xl shadow-2xl border border-border p-4 w-80 animate-in slide-in-from-bottom-2">
          <div className="text-center mb-4">
            <h3 className="font-heading font-semibold text-lg mb-1">Need Help?</h3>
            <p className="text-sm text-muted-foreground">Choose how you'd like to contact us</p>
          </div>

          <div className="space-y-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-green-500/10 hover:bg-green-500/20 border border-green-500/20 transition-colors"
            >
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-medium text-sm">WhatsApp</div>
                <div className="text-xs text-muted-foreground">Quick chat</div>
              </div>
            </a>

            <a
              href={messengerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 transition-colors"
            >
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="font-medium text-sm">Messenger</div>
                <div className="text-xs text-muted-foreground">Facebook chat</div>
              </div>
            </a>

            <a
              href={`tel:${phoneNumber}`}
              className="flex items-center gap-3 p-3 rounded-lg bg-primary/10 hover:bg-primary/20 border border-primary/20 transition-colors"
            >
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Phone className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <div className="font-medium text-sm">Call Now</div>
                <div className="text-xs text-muted-foreground">{phoneNumber}</div>
              </div>
            </a>
          </div>

          <div className="mt-4 pt-3 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              We typically respond within 1 hour
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default LiveChat;