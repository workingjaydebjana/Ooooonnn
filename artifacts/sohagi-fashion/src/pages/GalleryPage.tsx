import { useState } from 'react';
import { Sparkles, MessageCircle, Eye, X, ZoomIn, Heart, Instagram } from 'lucide-react';
import { asset, getWaUrl } from '@/data/fashionData';
import { CouponScratcher } from '@/components/CouponScratcher';

interface GalleryItem {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  category: 'sarees' | 'kurtis' | 'western' | 'store';
  desc: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 'g-1',
    image: 'look-12.webp',
    title: 'Crimson Jamdani Masterpiece',
    subtitle: 'Classic Bengal Festive Drape',
    category: 'sarees',
    desc: 'Woven with gold zari motifs across a rich crimson cotton-silk canvas. Perfect for Ashtami night.'
  },
  {
    id: 'g-2',
    image: 'look-01.jpg',
    title: 'Pastel Tussar Floral Symphony',
    subtitle: 'Hand-block Printed Silk Saree',
    category: 'sarees',
    desc: 'Soft ivory base highlighted with coral-rose floral creepers, ideal for morning pujas & weddings.'
  },
  {
    id: 'g-3',
    image: 'look-06.jpg',
    title: 'Peacock Teal Alia Cut Anarkali',
    subtitle: 'Trending Flared Kurta Set',
    category: 'kurtis',
    desc: 'High-waisted Alia cut bodice adorned with subtle silver sitara work and digital print dupatta.'
  },
  {
    id: 'g-4',
    image: 'look-08.webp',
    title: 'Lavender Breeze Tiered Maxi',
    subtitle: 'Romantic Longline Summer Maxi',
    category: 'western',
    desc: 'Breezy layered georgette silhouette for casual dinner dates, holidays, and celebrations.'
  },
  {
    id: 'g-5',
    image: 'look-09.jpg',
    title: 'Royal Wine Kanjivaram Finish',
    subtitle: 'Embossed Golden Zari Brocade',
    category: 'sarees',
    desc: 'Heavy traditional zari border with grand pallu designed for reception and bridal trousseau.'
  },
  {
    id: 'g-6',
    image: 'look-07.jpg',
    title: 'Dusty Rose Nayra Cut Co-ord',
    subtitle: 'Side Slit Kurti with Wide Palazzo',
    category: 'kurtis',
    desc: 'Comfortable twill rayon fabric with embroidered collar, perfect for college & festive wear.'
  },
  {
    id: 'g-7',
    image: 'look-10.webp',
    title: 'Boutique Storefront at Twilight',
    subtitle: 'Our Contai Store Experience',
    category: 'store',
    desc: 'Warm golden interior lighting welcoming shoppers every day until 9:30 PM in Jalalkhanbarh.'
  },
  {
    id: 'g-8',
    image: 'look-11.webp',
    title: 'Welcome to Sohagi Fashion',
    subtitle: 'Near Contai Central Bus Stand',
    category: 'store',
    desc: 'Spacious displays and trial rooms for comfortable shopping in Contai town.'
  },
  {
    id: 'g-9',
    image: 'look-03.jpg',
    title: 'Midnight Blue Velvet Yoke Set',
    subtitle: 'Winter & Festive Silk Kurti',
    category: 'kurtis',
    desc: 'Rich zardozi hand embroidery on deep royal navy silk for evening parties and sangeet.'
  },
  {
    id: 'g-10',
    image: 'look-05.jpg',
    title: 'Sunny Marigold Gota Patti Gown',
    subtitle: 'Haldi & Festive Anarkali Ensemble',
    category: 'western',
    desc: 'Gleaming festive yellow ensemble made for joyful pre-wedding celebrations.'
  },
  {
    id: 'g-11',
    image: 'look-04.jpg',
    title: 'Sand Linen Minimalist Co-ord',
    subtitle: 'Smart Casual Trousers & Tunic',
    category: 'western',
    desc: 'Contemporary everyday comfort for modern professionals on the move.'
  },
  {
    id: 'g-12',
    image: 'look-02.jpg',
    title: 'Indigo Khadi Daily Work Tunic',
    subtitle: 'Breathable Pure Cotton Tunic',
    category: 'kurtis',
    desc: 'Skin-friendly organic cotton tunic designed for enduring daily freshness in humid weather.'
  }
];

export function GalleryPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'sarees' | 'kurtis' | 'western' | 'store'>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filtered = activeTab === 'all' ? galleryItems : galleryItems.filter(item => item.category === activeTab);

  return (
    <main className="overflow-hidden">
      {/* 1. HERO */}
      <section className="page-wrap pt-8 sm:pt-16 pb-10">
        <div className="max-w-3xl space-y-4">
          <span className="eyebrow">Visual Lookbook & Catalog</span>
          <h1 className="display-lg font-bold leading-tight">The Sohagi Lookbook</h1>
          <p className="text-xl text-primary font-semibold">
            Explore Handpicked Saree Drapes, Kurti Sets & In-Store Aesthetics
          </p>
          <p className="text-base text-muted-foreground leading-relaxed">
            Click on any photograph to zoom in on fabric textures, zari details, and inquire for real-time stock at our Contai boutique.
          </p>
        </div>
      </section>

      {/* 2. FILTER PILLS */}
      <section className="page-wrap pb-6 border-b border-border">
        <div className="flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'All Photos' },
            { key: 'sarees', label: 'Sarees Gallery' },
            { key: 'kurtis', label: 'Kurtis & Suits' },
            { key: 'western', label: 'Western Wear' },
            { key: 'store', label: 'Our Contai Store' }
          ].map(tab => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key as any)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border transition-all cursor-pointer ${
                activeTab === tab.key
                  ? 'bg-foreground text-background border-foreground font-bold'
                  : 'bg-card text-muted-foreground border-border hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* 3. MASONRY STYLE GALLERY */}
      <section className="page-wrap section-space !pt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative image-frame aspect-[0.88] border border-border cursor-pointer bg-card overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={asset(item.image)}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity p-6 flex flex-col justify-end text-white">
                <span className="text-[0.65rem] font-mono-ui uppercase tracking-widest text-accent mb-1">
                  {item.category.toUpperCase()}
                </span>
                <h3 className="serif text-2xl font-bold leading-tight">{item.title}</h3>
                <p className="text-xs text-white/85 mt-0.5">{item.subtitle}</p>
                <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/20 text-xs">
                  <span className="text-white/70 inline-flex items-center gap-1 font-mono-ui text-[0.7rem]">
                    <ZoomIn size={13} /> Click to View
                  </span>
                  <span className="font-bold text-accent">Order on WhatsApp →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. LIGHTBOX MODAL */}
      {selectedItem && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedItem(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="modal-card border border-border shadow-2xl bg-card max-w-4xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors cursor-pointer"
              aria-label="Close details"
            >
              <X size={20} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-7 image-frame aspect-[0.9] max-h-[70vh] bg-black">
                <img
                  src={asset(selectedItem.image)}
                  alt={selectedItem.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="md:col-span-5 p-6 sm:p-8 space-y-4">
                <span className="eyebrow !text-primary">{selectedItem.category.toUpperCase()}</span>
                <h3 className="serif text-3xl font-bold leading-tight">{selectedItem.title}</h3>
                <p className="text-sm font-semibold text-accent">{selectedItem.subtitle}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {selectedItem.desc}
                </p>

                <div className="pt-4 border-t border-border space-y-2">
                  <a
                    href={getWaUrl(`Hello Sohagi Fashion, I saw "${selectedItem.title}" in your online lookbook. Is this item currently available in store?`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button-red w-full justify-center text-xs"
                  >
                    <MessageCircle size={15} /> Inquire on WhatsApp
                  </a>
                  <p className="text-[0.68rem] text-center text-muted-foreground font-mono-ui">
                    📍 Live stock available at Central Bus Stand, Contai
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 5. COUPON SCRATCHER */}
      <section className="page-wrap">
        <CouponScratcher />
      </section>

      {/* 6. INSTAGRAM SOCIAL FEED BANNER */}
      <section className="ink-panel section-space">
        <div className="page-wrap text-center space-y-4 max-w-xl mx-auto">
          <Instagram size={36} className="mx-auto text-accent" />
          <h2 className="serif text-3xl sm:text-4xl font-bold text-white">Join 6,400+ Followers on Instagram</h2>
          <p className="text-xs text-neutral-300">
            Follow <strong>@sohagifashion4</strong> for daily reels of new arrivals, customer styling highlights, and Sunday festival drop announcements in Contai.
          </p>
          <a
            href="https://www.instagram.com/sohagifashion4/"
            target="_blank"
            rel="noopener noreferrer"
            className="button-outline !text-white !border-white text-xs mt-2"
          >
            Follow @sohagifashion4 on Instagram
          </a>
        </div>
      </section>
    </main>
  );
}
