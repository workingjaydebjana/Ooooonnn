import { useState } from 'react';
import { MessageCircle, ArrowRight, Star, Sparkles, Filter, CheckCircle2, Heart, RefreshCw } from 'lucide-react';
import { Link } from 'wouter';
import { allProducts, getWaUrl, asset, fabricsGuide, drapeStyles } from '@/data/fashionData';
import { SareeDrapeGuide } from '@/components/SareeDrapeGuide';
import { InteractiveStylist } from '@/components/InteractiveStylist';
import { CouponScratcher } from '@/components/CouponScratcher';

interface CollectionPageProps {
  slug: 'sarees' | 'kurti-ethnic-wear' | 'western-wear' | 'festive-wedding' | 'new-arrivals' | 'ladies-collection';
}

export function CollectionPage({ slug }: CollectionPageProps) {
  const [activeOccasion, setActiveOccasion] = useState<string>('all');
  const [priceSort, setPriceSort] = useState<'default' | 'low-high' | 'high-low'>('default');

  const configs: Record<string, {
    title: string;
    subtitle: string;
    kicker: string;
    desc: string;
    heroImage: string;
    categoryFilter: string[];
  }> = {
    sarees: {
      title: 'The Saree Gallery',
      subtitle: 'Timeless Bengal Heritage · Jamdani, Tussar Silk, Linen & Brocade',
      kicker: 'Drape with Elegance',
      desc: 'From lightweight breathable everyday linen drapes to majestic festive Jamdanis and royal wedding brocades, explore our hand-curated saree collection in Contai.',
      heroImage: 'look-12.webp',
      categoryFilter: ['sarees']
    },
    'kurti-ethnic-wear': {
      title: 'Kurtis, Co-ords & Ethnic Wear',
      subtitle: 'Modern Kurtis, Flared Co-ords & Anarkali Suits',
      kicker: 'Comfort & Style',
      desc: 'Discover trending Alia cuts, Nayra cuts, side-slit tunics, and comfortable office cottons designed with pure breathable fabrics and fine embroidery.',
      heroImage: 'look-06.jpg',
      categoryFilter: ['kurtis']
    },
    'western-wear': {
      title: 'Western Wear & Contemporary Dresses',
      subtitle: 'Western Dresses, Flowing Maxis & Smart Casuals',
      kicker: 'Modern Silhouettes',
      desc: 'Tiered floral chiffons, satin evening gowns, smart linen shirts, and relaxed coordinate sets for cafe visits, celebrations, and vacations.',
      heroImage: 'look-08.webp',
      categoryFilter: ['western']
    },
    'festive-wedding': {
      title: 'Festive & Bridal Wedding Edit',
      subtitle: 'Special Outfits for Weddings, Sangeet & Puja Nights',
      kicker: 'Moments That Matter',
      desc: 'Celebrate in regal style with golden zari borders, Gota Patti work, rich jewel tones, and opulent bridal guest outfits for Haldi, Sangeet, and Reception.',
      heroImage: 'look-09.jpg',
      categoryFilter: ['festive', 'sarees']
    },
    'new-arrivals': {
      title: 'New Arrivals · This Season’s Drop',
      subtitle: 'Fresh Arrivals on Our Contai Racks This Week',
      kicker: 'Fresh On Our Racks',
      desc: 'Every week, new pieces arrive at Sohagi Fashion in Contai. Explore the freshest prints, silhouettes, and fabric blends before they sell out.',
      heroImage: 'look-10.webp',
      categoryFilter: ['sarees', 'kurtis', 'western', 'festive']
    },
    'ladies-collection': {
      title: 'The Complete Ladies Collection',
      subtitle: 'Full Wardrobe of Everyday & Celebration Wear',
      kicker: 'For Every Woman',
      desc: 'Your one-stop boutique in Contai for ethnic sarees, festive gowns, office wear tunics, comfortable lounge coordinates, and modern dresses.',
      heroImage: 'look-11.webp',
      categoryFilter: ['sarees', 'kurtis', 'western', 'festive']
    }
  };

  const current = configs[slug] || configs.sarees;

  // Filter products
  let products = allProducts.filter(p => current.categoryFilter.includes(p.category));
  if (slug === 'new-arrivals') {
    products = allProducts;
  }
  if (activeOccasion !== 'all') {
    products = products.filter(p => p.occasion.some(o => o.toLowerCase().includes(activeOccasion.toLowerCase())));
  }

  return (
    <main className="overflow-hidden">
      {/* 1. HERO BANNER */}
      <section className="page-wrap pt-8 sm:pt-16 pb-10">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-7 space-y-6">
            <span className="eyebrow">{current.kicker}</span>
            <h1 className="display-lg font-bold leading-tight">{current.title}</h1>
            <p className="text-lg sm:text-xl text-primary font-semibold">
              {current.subtitle}
            </p>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xl">
              {current.desc}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={getWaUrl(`Hello Sohagi Fashion, I am browsing your "${current.title}" collection online. Please share current available stock at Contai.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="button-red"
              >
                <MessageCircle size={15} /> WhatsApp Inquire & Video Tour
              </a>
              <Link href="/visit-store" className="button-outline text-foreground">
                Visit Store in Contai
              </Link>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pl-6">
            <div className="image-frame aspect-[0.88] border border-border shadow-lg">
              <img src={asset(current.heroImage)} alt={current.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. FILTER & SORT BAR */}
      <section className="page-wrap pb-6 border-b border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0">
            <span className="text-xs font-mono-ui uppercase text-muted-foreground mr-1 flex items-center gap-1">
              <Filter size={13} /> Occasion:
            </span>
            {[
              { key: 'all', label: 'All Occasions' },
              { key: 'festive', label: 'Festive / Puja' },
              { key: 'wedding', label: 'Wedding / Sangeet' },
              { key: 'daily', label: 'Daily / Office' },
              { key: 'party', label: 'Party & Outing' }
            ].map(tab => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveOccasion(tab.key)}
                className={`px-3 py-1.5 text-xs whitespace-nowrap rounded-full border transition-all cursor-pointer ${
                  activeOccasion === tab.key
                    ? 'bg-foreground text-background border-foreground font-medium'
                    : 'bg-card text-muted-foreground border-border hover:text-foreground'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono-ui text-muted-foreground">
            Showing <strong>{products.length}</strong> styles in store
          </div>
        </div>
      </section>

      {/* 3. PRODUCT CATALOGUE GRID */}
      <section className="page-wrap section-space !pt-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {products.map((item) => (
            <article key={item.id} className="product-card border border-border bg-card lift group flex flex-col justify-between">
              <div className="product-image image-frame relative">
                <img src={asset(item.image)} alt={item.name} loading="lazy" />
                <span className="absolute top-3 left-3 tag-pill tag-red z-10">{item.tag}</span>
              </div>
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[0.65rem] font-mono-ui uppercase text-muted-foreground block">{item.fabric}</span>
                  <h3 className="serif text-xl font-bold mt-1 group-hover:text-primary transition-colors leading-tight">{item.name}</h3>
                  <p className="text-xs text-primary font-medium mt-0.5">{item.subtitle}</p>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{item.description}</p>
                </div>
                <div className="pt-4 mt-4 border-t border-border flex items-center justify-between">
                  <span className="font-mono-ui text-xs font-bold">{item.priceEstimate}</span>
                  <a
                    href={getWaUrl(`Hello Sohagi Fashion! I am interested in ordering/checking "${item.name}" (${item.subtitle}) priced ${item.priceEstimate}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[0.68rem] font-bold uppercase tracking-wider text-primary hover:underline"
                  >
                    <MessageCircle size={13} /> Order
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. CATEGORY SPECIFIC INTERACTIVE MODULE */}
      {slug === 'sarees' && (
        <section className="page-wrap pb-16">
          <SareeDrapeGuide />
        </section>
      )}

      {/* 5. INTERACTIVE STYLIST ASSISTANT */}
      <section className="page-wrap pb-16">
        <InteractiveStylist />
      </section>

      {/* 6. FABRIC CARE MASTERCLASS */}
      <section className="ink-panel section-space">
        <div className="page-wrap">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
            <span className="eyebrow !text-accent">Fabric & Garment Longevity</span>
            <h2 className="serif text-3xl sm:text-5xl font-bold text-white">How to Care for Your Silks & Cottons</h2>
            <p className="text-base text-accent">Simple Pro Tips to Keep Your Sarees & Dresses Looking Brand New</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 border border-white/15 bg-white/5 space-y-3">
              <span className="font-mono-ui text-accent text-sm font-bold">01 · Pure Silks & Jamdanis</span>
              <h3 className="serif text-2xl font-bold text-white">Dry Cleaning & Rolling</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Always store your expensive Zari sarees in breathable cotton mulmul covers, never in plastic. Change fold creases every 4-6 months to prevent zari breakage.
              </p>
            </div>
            <div className="p-6 border border-white/15 bg-white/5 space-y-3">
              <span className="font-mono-ui text-accent text-sm font-bold">02 · Mulmul & Linen Cottons</span>
              <h3 className="serif text-2xl font-bold text-white">Gentle Handwash</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Wash separately in cold water with mild liquid detergent. Shade dry inside out to retain natural fabric vibrancy in Bengal’s coastal sunshine.
              </p>
            </div>
            <div className="p-6 border border-white/15 bg-white/5 space-y-3">
              <span className="font-mono-ui text-accent text-sm font-bold">03 · Organza & Georgette</span>
              <h3 className="serif text-2xl font-bold text-white">Low Steam Ironing</h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                Never use direct high-heat iron on mirror work or organza tissue. Use a lightweight cotton pressing cloth on top or low steam setting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. COUPON SCRATCHER */}
      <section className="page-wrap">
        <CouponScratcher />
      </section>

      {/* 8. BOTTOM CONTACT / CONCIERGE */}
      <section className="page-wrap section-space border-t border-border text-center space-y-6">
        <span className="eyebrow">Personal Shopping Concierge</span>
        <h2 className="display-md font-bold max-w-xl mx-auto">Want to Try it on in Person?</h2>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          Visit our Contai store near Central Bus Stand. Our trial rooms and friendly stylists are ready to welcome you.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link href="/visit-store" className="button-red">
            Plan Store Visit <ArrowRight size={15} />
          </Link>
          <a
            href={getWaUrl(`Hello Sohagi Fashion! I want to check availability for ${current.title}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="button-outline"
          >
            <MessageCircle size={15} /> Message on WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
}
