import { useState } from 'react';
import { Sparkles, ArrowRight, MessageCircle, CheckCircle2 } from 'lucide-react';
import { getWaUrl, asset } from '@/data/fashionData';

export function InteractiveStylist() {
  const [occasion, setOccasion] = useState<'puja' | 'wedding' | 'daily' | 'party'>('puja');
  const [silhouette, setSilhouette] = useState<'saree' | 'anarkali' | 'western' | 'coord'>('saree');
  const [colorPref, setColorPref] = useState<string>('Red & Antique Gold');

  const recommendations = {
    puja: {
      saree: {
        title: 'Traditional Red Zari Border Jamdani or Gorod',
        subtitle: 'Authentic Festive Weave with Intricate Zari Work',
        desc: 'Pair with antique temple gold jewellery, traditional footwear, and fresh jasmine flowers in hair.',
        image: 'look-12.webp',
        price: '₹1,850 – ₹3,400',
        palette: ['#b91c1c', '#d97706', '#fef3c7']
      },
      anarkali: {
        title: 'Marigold Yellow Alia Cut Flared Kurti Set',
        subtitle: 'Festive High-Waist Silhouette with Organza Dupatta',
        desc: 'Comfortable for pandal hopping and morning puja rituals with breathable mulmul cotton.',
        image: 'look-06.jpg',
        price: '₹1,450 – ₹2,800',
        palette: ['#eab308', '#f97316', '#fffbeb']
      },
      western: {
        title: 'Floral Chiffon Tiered Maxi with Gold Belt',
        subtitle: 'Breezy Romantic Silhouette with Accent Belt',
        desc: 'Effortless festive evening wear for casual dinner with friends in Contai.',
        image: 'look-08.webp',
        price: '₹1,350 – ₹2,600',
        palette: ['#8b5cf6', '#ec4899', '#faf5ff']
      },
      coord: {
        title: 'Printed Silk Blend Peplum Co-ord Set',
        subtitle: 'Modern Ethnic Fusion Two-Piece',
        desc: 'Modern festive fusion that looks poised, graceful and stays wrinkle-free all day.',
        image: 'look-07.jpg',
        price: '₹1,250 – ₹2,400',
        palette: ['#0d9488', '#0284c7', '#f0fdfa']
      }
    },
    wedding: {
      saree: {
        title: 'Royal Kanjivaram Finish Brocade in Wine Red',
        subtitle: 'Grand Bridal Guest & Reception Special',
        desc: 'Rich embossed zari work designed to stand out at the wedding reception and sangeet night.',
        image: 'look-09.jpg',
        price: '₹3,500 – ₹7,200',
        palette: ['#881337', '#eab308', '#fff1f2']
      },
      anarkali: {
        title: 'Gota Patti Floor Length Festive Gown',
        subtitle: 'Opulent Flared Gown with Sequin Motifs',
        desc: 'Heavy flare with delicate sequin embellishments for wedding guests and sisters of the bride.',
        image: 'look-05.jpg',
        price: '₹2,400 – ₹4,800',
        palette: ['#e11d48', '#ca8a04', '#fff1f2']
      },
      western: {
        title: 'Emerald Satin Wrap Evening Gown',
        subtitle: 'Lustrous Cocktail Reception Silhouette',
        desc: 'Sophisticated cocktail reception outfit with high-slit and elegant side drape.',
        image: 'look-10.webp',
        price: '₹1,600 – ₹2,900',
        palette: ['#047857', '#ca8a04', '#ecfdf5']
      },
      coord: {
        title: 'Zardozi Embellished Crop Top & Palazzo Set',
        subtitle: 'Chic Dance-Ready Sangeet Outfit',
        desc: 'Easy-to-dance sangeet outfit with hand embroidered jacket layer.',
        image: 'look-03.jpg',
        price: '₹1,800 – ₹3,200',
        palette: ['#1e1b4b', '#f59e0b', '#eef2ff']
      }
    },
    daily: {
      saree: {
        title: 'Soft Linen Breathable Saree with Contrast Blouse',
        subtitle: 'Feather-light Everyday & Office Drape',
        desc: 'Feather-light fabric that keeps you cool during humid summer days and long commutes.',
        image: 'look-05.jpg',
        price: '₹1,200 – ₹2,100',
        palette: ['#78716c', '#0284c7', '#f5f5f4']
      },
      anarkali: {
        title: 'Cotton Printed Daily A-Line Kurti',
        subtitle: '100% Breathable Khadi Cotton Everyday Tunic',
        desc: 'Everyday comfortable silhouette with deep side pockets and breathable dye.',
        image: 'look-02.jpg',
        price: '₹650 – ₹1,200',
        palette: ['#0284c7', '#64748b', '#f0f9ff']
      },
      western: {
        title: 'Crisp Cotton Button-Down Longline Shirt',
        subtitle: 'Smart Casual Collared Tunic',
        desc: 'Pair with classic denim or cigarette trousers for college and teaching work.',
        image: 'look-04.jpg',
        price: '₹750 – ₹1,450',
        palette: ['#3b82f6', '#94a3b8', '#eff6ff']
      },
      coord: {
        title: 'Solid Rayon Comfort Co-ord Lounge Set',
        subtitle: 'Relaxed Daily Wear Two-Piece',
        desc: 'Effortless style for errands, home styling and casual visits.',
        image: 'look-07.jpg',
        price: '₹950 – ₹1,650',
        palette: ['#65a30d', '#a1a1aa', '#f7fee7']
      }
    },
    party: {
      saree: {
        title: 'Glass Organza with Hand Mirror Borders',
        subtitle: 'Shimmering Light-Catching Party Drape',
        desc: 'Catches every beam of light at evening celebrations and dinner banquets.',
        image: 'look-11.webp',
        price: '₹2,800 – ₹5,500',
        palette: ['#ec4899', '#9333ea', '#fdf2f8']
      },
      anarkali: {
        title: 'Georgette Sharara Suit with Shimmer Dupatta',
        subtitle: 'Layered Festive Party Ensemble',
        desc: 'Flared tiered sharara with short peplum kurti for festival parties.',
        image: 'look-06.jpg',
        price: '₹1,950 – ₹3,800',
        palette: ['#c026d3', '#e11d48', '#fae8ff']
      },
      western: {
        title: 'Pleated Velvet Night-Out Dress',
        subtitle: 'Rich Structured Evening Dress',
        desc: 'Timeless luxury with subtle sheen and flattering waistline fit.',
        image: 'look-10.webp',
        price: '₹1,800 – ₹3,200',
        palette: ['#4c1d95', '#fbbf24', '#f5f3ff']
      },
      coord: {
        title: 'Sequin Trimmed Modern Blazer & Pant Set',
        subtitle: 'High-Glamour Tailored Two-Piece',
        desc: 'High-fashion modern formal look for milestone birthdays and celebrations.',
        image: 'look-03.jpg',
        price: '₹2,200 – ₹3,900',
        palette: ['#0f172a', '#e2e8f0', '#f8fafc']
      }
    }
  };

  const currentLook = recommendations[occasion][silhouette];
  const customQuery = `Hello Sohagi Stylist! Based on the Interactive Stylist, I like the look "${currentLook.title}" (${currentLook.subtitle}) for a ${occasion.toUpperCase()} occasion in ${colorPref} colors. Please share available sizes and photos at Contai store.`;

  return (
    <div className="border border-border bg-card p-6 sm:p-10 shadow-sm">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="tag-pill tag-gold">
              <Sparkles size={12} /> Interactive Stylist
            </span>
            <span className="font-mono-ui text-[.65rem] uppercase tracking-wider text-muted-foreground">
              Style & Outfit Assistant
            </span>
          </div>
          <h3 className="serif text-3xl sm:text-4xl mt-2">Find Your Perfect Look for Any Occasion</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Select your event type and preferred silhouette to see curated styling advice and instant store stock.
          </p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div>
            <label className="eyebrow block mb-2.5">1. Select Occasion</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { key: 'puja', label: 'Durga Puja / Festive', sub: 'Puja & Celebrations' },
                { key: 'wedding', label: 'Wedding / Sangeet', sub: 'Marriage Events' },
                { key: 'daily', label: 'Daily / Office', sub: 'Everyday Wear' },
                { key: 'party', label: 'Evening Party', sub: 'Cocktail & Dinner' }
              ].map((item) => (
                <button
                  type="button"
                  key={item.key}
                  onClick={() => setOccasion(item.key as any)}
                  className={`p-3 text-left border transition-all cursor-pointer ${
                    occasion === item.key
                      ? 'border-primary bg-primary text-primary-foreground font-bold shadow-sm'
                      : 'border-border bg-background hover:border-foreground/40'
                  }`}
                >
                  <span className="block text-xs uppercase tracking-wider">{item.label}</span>
                  <span className="block text-[0.68rem] opacity-85 mt-0.5">{item.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="eyebrow block mb-2.5">2. Preferred Silhouette</label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { key: 'saree', label: 'Saree Drape', sub: 'Classic 6 Yards' },
                { key: 'anarkali', label: 'Anarkali / Suit', sub: 'Flared Kurta Set' },
                { key: 'western', label: 'Western Dress', sub: 'Maxis & Dresses' },
                { key: 'coord', label: 'Co-ord Set', sub: 'Two-Piece Outfit' }
              ].map((item) => (
                <button
                  type="button"
                  key={item.key}
                  onClick={() => setSilhouette(item.key as any)}
                  className={`p-3 text-left border transition-all cursor-pointer ${
                    silhouette === item.key
                      ? 'border-primary bg-primary text-primary-foreground font-bold shadow-sm'
                      : 'border-border bg-background hover:border-foreground/40'
                  }`}
                >
                  <span className="block text-xs uppercase tracking-wider">{item.label}</span>
                  <span className="block text-[0.68rem] opacity-85 mt-0.5">{item.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="eyebrow block mb-2.5">3. Preferred Color Mood</label>
            <div className="flex flex-wrap gap-2">
              {['Red & Antique Gold', 'Pastels & Dusty Pink', 'Royal Peacock Teal', 'Sunny Festive Yellow', 'Emerald Forest Green', 'Ivory & Earth Tones'].map((col) => (
                <button
                  type="button"
                  key={col}
                  onClick={() => setColorPref(col)}
                  className={`px-3 py-1.5 text-xs rounded-full border transition-all cursor-pointer ${
                    colorPref === col
                      ? 'bg-foreground text-background border-foreground font-medium'
                      : 'border-border bg-background text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-muted/40 p-6 border border-border">
          <div className="flex flex-col sm:flex-row gap-5 items-center">
            <div className="w-full sm:w-48 aspect-[0.8] image-frame shrink-0 border border-border">
              <img src={asset(currentLook.image)} alt={currentLook.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <span className="tag-pill tag-red">Stylist Recommended</span>
                <span className="font-mono-ui text-xs font-bold text-primary">{currentLook.price}</span>
              </div>
              <h4 className="serif text-2xl font-bold leading-tight">{currentLook.title}</h4>
              <p className="text-sm font-semibold text-primary">{currentLook.subtitle}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{currentLook.desc}</p>
              
              <div className="pt-2 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-[0.65rem] font-mono-ui uppercase text-muted-foreground mr-1">Palette:</span>
                  {currentLook.palette.map((c, i) => (
                    <span key={i} className="w-4 h-4 rounded-full border border-black/10 shadow-xs" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
            <a
              href={getWaUrl(customQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="button-red flex-1 text-center justify-center text-xs"
            >
              <MessageCircle size={15} /> Check Stock via WhatsApp
            </a>
            <div className="flex items-center gap-2 text-xs text-muted-foreground px-2 py-1 justify-center">
              <CheckCircle2 size={14} className="text-green-600" />
              <span>Available in Store at Contai</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
