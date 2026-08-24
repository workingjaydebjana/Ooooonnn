import { useState, useEffect } from 'react';
import { Sparkles, MapPin, CheckCircle2, Video, ArrowRight } from 'lucide-react';
import { getWaUrl } from '@/data/fashionData';

export function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check if dismissed in this session
    const hasSeen = sessionStorage.getItem('sohagi_welcome_seen');
    if (!hasSeen) {
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 900); // smooth entry after page loads
      return () => clearTimeout(timer);
    }
    return undefined;
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('sohagi_welcome_seen', 'true');
  };

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/70 backdrop-blur-sm animate-in fade-in duration-300"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
    >
      <div 
        className="relative w-full max-w-lg bg-[#FAF8F5] text-foreground rounded-2xl shadow-2xl border-2 border-primary/30 overflow-hidden animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Visual Banner */}
        <div className="relative h-44 sm:h-52 w-full overflow-hidden bg-primary/10">
          <img
            src="/assets/look-12.webp"
            alt="Sohagi Fashion Contai Collection"
            className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F5] via-[#FAF8F5]/30 to-black/40" />

          {/* Floating Pill on image */}
          <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5 bg-primary text-white text-[11px] font-semibold px-3 py-1 rounded-full shadow-lg font-mono-ui uppercase tracking-wider">
            <Sparkles size={13} className="text-amber-300" />
            <span>কাঁথির সেরা লেডিজ ফ্যাশন হাব</span>
          </div>

          <div className="absolute bottom-2 left-4 right-4 z-20">
            <span className="text-[11px] font-mono-ui uppercase tracking-widest text-primary font-bold block">
              SOHAGI FASHION · CONTAI
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 space-y-4 pt-1">
          <div>
            <h3 
              id="welcome-modal-title"
              className="text-xl sm:text-2xl font-bold leading-snug tracking-tight text-foreground"
            >
              আপনি কি জানেন কাঁথির মধ্যে সেরা ফ্যাশন স্টোর এটাই? ✨
            </h3>
            <p className="text-xs sm:text-sm text-primary font-serif italic mt-1 font-medium">
              Contai's Most Loved Ladies Destination for Sarees, Kurtis & Designer Sets
            </p>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            এক্সক্লুসিভ জামদানি, পিওর তসর সিল্ক, ট্রেন্ডিং আলিয়া কাট ও ইন্দো-ওয়েস্টার্ন কালেকশনের বিশাল সম্ভার। সরাসরি কাঁথির সেন্ট্রাল বাস স্ট্যান্ড সংলগ্ন স্টোরে এসে ট্রায়াল দিন অথবা ঘরে বসেই অর্ডার করুন।
          </p>

          {/* Feature Badges in English */}
          <div className="grid grid-cols-2 gap-2 text-xs pt-1">
            <div className="flex items-center gap-1.5 p-2 bg-white/90 rounded-lg border border-border/80 text-foreground font-medium shadow-xs">
              <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
              <span>100% Authentic Quality</span>
            </div>
            <div className="flex items-center gap-1.5 p-2 bg-white/90 rounded-lg border border-border/80 text-foreground font-medium shadow-xs">
              <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
              <span>Open Daily (9:30 AM - 9:30 PM)</span>
            </div>
            <div className="flex items-center gap-1.5 p-2 bg-white/90 rounded-lg border border-border/80 text-foreground font-medium shadow-xs">
              <MapPin size={15} className="text-primary shrink-0" />
              <span>Near Central Bus Stand</span>
            </div>
            <div className="flex items-center gap-1.5 p-2 bg-white/90 rounded-lg border border-border/80 text-foreground font-medium shadow-xs">
              <Video size={15} className="text-primary shrink-0" />
              <span>Live Video Call Trial</span>
            </div>
          </div>

          {/* Action Buttons: Top Small WhatsApp Button + Bottom Big Skip Button */}
          <div className="pt-2 space-y-2.5">
            {/* Top Small WhatsApp Button */}
            <a
              href={getWaUrl("নমস্কার সোহাগী ফ্যাশন! আমি আপনার ওয়েবসাইটের পপ-আপ দেখেছি এবং নতুন শাড়ি ও কুর্তি কালেকশন জানতে চাই।")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleClose}
              className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl shadow-md transition-all hover:scale-[1.01] cursor-pointer"
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="currentColor"
                className="shrink-0"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              <span>Chat on WhatsApp</span>
            </a>

            {/* Bottom Big Skip Button */}
            <button
              type="button"
              onClick={handleClose}
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-sm sm:text-base py-3 px-5 rounded-xl shadow-lg transition-all hover:scale-[1.02] cursor-pointer"
            >
              <span>Skip & Explore Boutique</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
