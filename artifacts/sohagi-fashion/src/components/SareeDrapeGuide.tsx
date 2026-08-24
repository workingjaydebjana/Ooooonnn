import { useState } from 'react';
import { Sparkles, MessageCircle, HelpCircle, Check, ArrowRight } from 'lucide-react';
import { drapeStyles, getWaUrl, asset } from '@/data/fashionData';

export function SareeDrapeGuide() {
  const [activeDrape, setActiveDrape] = useState<string>('atpoure');

  const selected = drapeStyles.find((d) => d.id === activeDrape) || drapeStyles[0];

  const drapeImages: Record<string, string> = {
    atpoure: 'look-12.webp',
    nivi: 'look-01.jpg',
    belted: 'look-09.jpg',
    dhoti: 'look-11.webp'
  };

  return (
    <div className="border border-border bg-card p-6 sm:p-10 my-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <span className="tag-pill tag-gold mb-2">
            <Sparkles size={12} /> Saree Draping Masterclass
          </span>
          <h3 className="serif text-3xl sm:text-5xl font-bold mt-2">
            The Art of the Bengal Drape
          </h3>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
            From the heritage eight-fold Atpoure of Bengal to the chic modern belted party drape, discover how to style your Sohagi Fashion saree with timeless grace.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-6">
        {drapeStyles.map((drape) => (
          <button
            type="button"
            key={drape.id}
            onClick={() => setActiveDrape(drape.id)}
            className={`p-3.5 text-left border transition-all cursor-pointer ${
              activeDrape === drape.id
                ? 'border-primary bg-primary text-primary-foreground font-semibold shadow-sm'
                : 'border-border bg-background hover:border-foreground/40'
            }`}
          >
            <span className="block text-xs font-mono-ui uppercase tracking-wider">{drape.title}</span>
            <span className="block text-[0.72rem] opacity-90 mt-1">{drape.subtitle}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-muted/30 p-6 sm:p-8 border border-border">
        <div className="lg:col-span-5 image-frame aspect-[0.82] border border-border">
          <img
            src={asset(drapeImages[selected.id] || 'look-12.webp')}
            alt={selected.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="eyebrow !text-primary">Featured Style</span>
            <h4 className="serif text-3xl font-bold mt-1">{selected.title}</h4>
            <p className="text-sm font-medium text-accent mt-0.5">{selected.subtitle}</p>
          </div>

          <p className="text-sm text-muted-foreground leading-relaxed">
            {selected.desc}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 bg-background border border-border">
              <span className="text-[0.65rem] font-mono-ui uppercase tracking-widest text-primary block">
                Best Suited For:
              </span>
              <p className="text-xs font-semibold mt-1 text-foreground">
                {selected.bestFor}
              </p>
            </div>
            <div className="p-3.5 bg-background border border-border">
              <span className="text-[0.65rem] font-mono-ui uppercase tracking-widest text-primary block">
                Stylist Pro Tip:
              </span>
              <p className="text-xs font-medium mt-1 text-muted-foreground">
                {selected.tip}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-border flex flex-wrap gap-4 items-center">
            <a
              href={getWaUrl(`Hello Sohagi Fashion, I want styling and saree options suitable for "${selected.title}" drape.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="button-red text-xs"
            >
              <MessageCircle size={15} /> Ask Stylist on WhatsApp
            </a>
            <span className="text-xs text-muted-foreground">
              📍 In-store saree draping trial & assistance available in Contai
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
