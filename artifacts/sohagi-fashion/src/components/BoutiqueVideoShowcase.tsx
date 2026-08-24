import { useState, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, MessageCircle, MapPin, Film, ShieldCheck } from 'lucide-react';
import { getWaUrl } from '@/data/fashionData';

const VIDEO_URL = 'https://www.image2url.com/r2/default/videos/1787581479833-1058efe0-37ab-4df2-a53a-2a5a630a5fb6.mp4';

export function BoutiqueVideoShowcase() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section className="page-wrap section-space !pt-8 !pb-12 border-b border-border/80">
      {/* Header Title & Subtitle */}
      <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="tag-pill tag-red">
            <Film size={12} /> Boutique Reel & Showcase
          </span>
          <span className="tag-pill tag-gold">
            <Sparkles size={12} /> New Season Arrivals
          </span>
        </div>

        <h2 className="serif text-3xl sm:text-5xl font-bold tracking-tight">
          See the Grace, Fall & Texture in Motion
        </h2>
        <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Experience our hand-selected sarees, festive kurtis, and designer ensembles up close in full view.
        </p>
      </div>

      {/* FULL REEL SIZED CINEMATIC VIDEO (No black sidebars, 9:16 vertical ratio) */}
      <div className="w-full max-w-[440px] mx-auto">
        <div className="relative w-full bg-card border-2 border-border shadow-2xl overflow-hidden rounded-2xl group">
          {/* Top boutique branding bar */}
          <div className="bg-foreground text-background px-4 py-2.5 flex items-center justify-between font-mono-ui text-[11px] uppercase tracking-wider">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              <span className="font-semibold text-accent">Sohagi Fashion Boutique</span>
            </div>
            <span className="text-background/70 text-[10px]">Contai · Purba Medinipur</span>
          </div>

          {/* Full vertical 9:16 Reel Container (Edge-to-edge, zero black borders) */}
          <div className="relative w-full aspect-[9/16] bg-black flex items-center justify-center overflow-hidden">
            <video
              ref={videoRef}
              src={VIDEO_URL}
              playsInline
              autoPlay
              loop
              muted
              className="w-full h-full object-cover"
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            {/* Bottom Gradient for Controls */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/20 pointer-events-none" />

            {/* Floating Player Control Bar */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between text-white z-20">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="p-2.5 sm:p-3 bg-black/70 hover:bg-black backdrop-blur-md rounded-full border border-white/20 transition-all cursor-pointer text-white shadow-lg hover:scale-105"
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                >
                  {isPlaying ? <Pause size={18} /> : <Play size={18} className="ml-0.5" />}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-2.5 sm:p-3 bg-black/70 hover:bg-black backdrop-blur-md rounded-full border border-white/20 transition-all cursor-pointer text-white shadow-lg hover:scale-105"
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              </div>

              <a
                href={getWaUrl("Hello Sohagi Fashion, I want to order/inquire about the look featured in your boutique video reel!")}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold px-4 py-2 rounded-full flex items-center gap-2 shadow-lg transition-all hover:scale-105"
              >
                <MessageCircle size={15} />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Bottom Information Footer */}
          <div className="p-4 bg-card border-t border-border flex flex-col gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
              <span className="font-bold text-foreground">Featured In Video:</span>
              <span className="text-muted-foreground">Original Jamdani, Pure Tussar Silk, Alia Cut Kurtis</span>
            </div>
            <div className="pt-2 border-t border-border/60 flex items-center justify-between">
              <span className="text-muted-foreground">Open Daily 9:30 AM – 9:30 PM</span>
              <a
                href={getWaUrl("Hello Sohagi Fashion! I saw your boutique video and want to see today's available stock.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary font-bold hover:underline inline-flex items-center gap-1 font-mono-ui uppercase tracking-wider text-[11px]"
              >
                Inquire on WhatsApp →
              </a>
            </div>
          </div>
        </div>

        {/* Quick Highlights underneath */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
          <div className="flex items-center gap-3 p-3.5 bg-card border border-border rounded-lg">
            <ShieldCheck className="text-primary shrink-0" size={20} />
            <div className="text-xs">
              <span className="font-bold text-foreground block">Authentic Weaves</span>
              <span className="text-muted-foreground">Pure silk & original handloom.</span>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3.5 bg-card border border-border rounded-lg">
            <MapPin className="text-primary shrink-0" size={20} />
            <div className="text-xs">
              <span className="font-bold text-foreground block">Contai Boutique</span>
              <span className="text-muted-foreground">Near Contai Central Bus Stand.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
