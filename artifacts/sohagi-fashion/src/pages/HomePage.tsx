import { useState } from 'react';
import { ArrowRight, MessageCircle, Phone, MapPin, Star, Sparkles, CheckCircle2, ShieldCheck, Truck, RefreshCw, ShoppingBag, Eye, Heart } from 'lucide-react';
import { Link } from 'wouter';
import { allProducts, phone, phoneDisplay, mapUrl, getWaUrl, asset, fabricsGuide, customerReviews } from '@/data/fashionData';
import { InteractiveStylist } from '@/components/InteractiveStylist';
import { SareeDrapeGuide } from '@/components/SareeDrapeGuide';
import { CouponScratcher } from '@/components/CouponScratcher';
import { BoutiqueVideoShowcase } from '@/components/BoutiqueVideoShowcase';

export function HomePage() {
  const [filter, setFilter] = useState<'all' | 'sarees' | 'kurtis' | 'western' | 'festive'>('all');
  const [likedItems, setLikedItems] = useState<Record<string, boolean>>({});

  const filteredProducts = filter === 'all' ? allProducts.slice(0, 8) : allProducts.filter(p => p.category === filter);

  const toggleLike = (id: string) => {
    setLikedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="page-wrap pt-8 sm:pt-16 pb-12">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tag-pill tag-red">
                <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse inline-block" /> Open Daily in Contai until 9:30 PM
              </span>
              <span className="tag-pill tag-gold">
                ★ 5.0 Rated Ladies Boutique
              </span>
            </div>

            <h1 className="display-xl font-bold leading-none tracking-tight">
              A Little More Feeling in What You Wear.
            </h1>

            <p className="text-xl text-primary font-semibold">
              Sohagi Fashion · Contai's Premier Boutique for Sarees, Kurtis & Modern Ensembles
            </p>

            <p className="text-base text-muted-foreground leading-relaxed max-w-lg">
              A lovingly curated women’s boutique near Contai Central Bus Stand. Featuring Bengal Jamdanis, pure Tussar silks, trending Alia & Nayra cut kurtis, effortless western dresses, and grand bridal guest couture.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={getWaUrl("Hello Sohagi Fashion, I'd like to see your latest new arrivals and sarees currently in store at Contai!")}
                target="_blank"
                rel="noopener noreferrer"
                className="button-red"
              >
                <MessageCircle size={16} /> WhatsApp Video & Order
              </a>
              <Link href="/sarees" className="button-outline text-foreground">
                Explore Sarees <ArrowRight size={15} />
              </Link>
              <Link href="/visit-store" className="button-outline text-muted-foreground">
                <MapPin size={15} /> Find Store
              </Link>
            </div>

            {/* Micro Highlights */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div>
                <p className="stat-number text-2xl sm:text-3xl">500+</p>
                <p className="text-[0.65rem] font-mono-ui uppercase tracking-wider text-muted-foreground mt-1">Unique Styles</p>
              </div>
              <div>
                <p className="stat-number text-2xl sm:text-3xl">100%</p>
                <p className="text-[0.65rem] font-mono-ui uppercase tracking-wider text-muted-foreground mt-1">Pure Fabric Tested</p>
              </div>
              <div>
                <p className="stat-number text-2xl sm:text-3xl">Daily</p>
                <p className="text-[0.65rem] font-mono-ui uppercase tracking-wider text-muted-foreground mt-1">Fresh Drops</p>
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:pl-6">
            <div className="relative">
              <div className="image-frame hero-image border border-border shadow-lg">
                <img
                  src={asset('look-08.webp')}
                  alt="Sohagi Fashion store collection front in Contai"
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-5 -left-4 sm:bottom-6 sm:-left-6 bg-card border border-border p-4 sm:p-5 shadow-xl max-w-xs">
                <p className="eyebrow !text-primary">Personal Styling</p>
                <p className="serif text-xl sm:text-2xl font-bold mt-1">“The nicest shops remember how you like to feel.”</p>
                <p className="text-xs text-muted-foreground mt-2 font-mono-ui">Ward No. 20, Jalalkhanbarh, Contai</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. RUNNING MARQUEE */}
      <div className="marquee bg-foreground text-background py-3 border-y border-border">
        <div className="marquee-track font-mono-ui text-[0.68rem] uppercase tracking-[0.25em]">
          <span>✨ New Festive Silk & Jamdani Drop</span>
          <span>✦ Alia & Nayra Cut Kurtis</span>
          <span>✦ Video Call Shopping on WhatsApp</span>
          <span>✦ Located at Contai Central Bus Stand</span>
          <span>✦ Direct Delivery Across West Bengal</span>
          <span>✨ New Festive Silk & Jamdani Drop</span>
          <span>✦ Alia & Nayra Cut Kurtis</span>
          <span>✦ Video Call Shopping on WhatsApp</span>
        </div>
      </div>

      {/* 3. IN-STORE VIDEO SHOWCASE */}
      <BoutiqueVideoShowcase />

      {/* 4. BENTO CATEGORY SHOWCASE */}
      <section className="page-wrap section-space">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="eyebrow">Curated Collections</span>
            <h2 className="display-md mt-2 font-bold">Discover Our Departments</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Thoughtfully organized collections for your every mood, celebration and day out.
            </p>
          </div>
          <Link href="/ladies-collection" className="button-outline text-xs">
            Browse All Categories <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6">
          {/* Sarees Big Card */}
          <Link href="/sarees" className="md:col-span-7 group relative image-frame aspect-[1.1] border border-border">
            <img src={asset('look-12.webp')} alt="Sarees at Sohagi Fashion" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 sm:p-10 flex flex-col justify-end text-white">
              <span className="tag-pill bg-white/20 text-white border border-white/30 self-start mb-2">Heritage & Festive</span>
              <h3 className="serif text-3xl sm:text-5xl font-bold">The Saree Gallery</h3>
              <p className="text-sm text-white/90 mt-1">Exquisite Jamdani, Tussar Silk, Kanjivaram & Linen Sarees</p>
              <p className="text-xs text-white/75 mt-2 max-w-md hidden sm:block">From soft daily cottons to royal handwoven brocades for wedding evenings.</p>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent mt-4">
                Explore Sarees <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          {/* Kurtis Card */}
          <Link href="/kurti-ethnic-wear" className="md:col-span-5 group relative image-frame aspect-[1.1] border border-border">
            <img src={asset('look-06.jpg')} alt="Kurtis & Ethnic Wear" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 sm:p-8 flex flex-col justify-end text-white">
              <span className="tag-pill bg-white/20 text-white border border-white/30 self-start mb-2">Trending</span>
              <h3 className="serif text-2xl sm:text-4xl font-bold">Kurtis & Co-ords</h3>
              <p className="text-xs text-white/90 mt-1">Alia Cut, Nayra Cut & Flared Anarkali Sets</p>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent mt-3">
                View Kurtis <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          {/* Western Wear */}
          <Link href="/western-wear" className="md:col-span-4 group relative image-frame aspect-[0.95] border border-border">
            <img src={asset('look-08.webp')} alt="Western Wear" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 flex flex-col justify-end text-white">
              <span className="tag-pill bg-white/20 text-white border border-white/30 self-start mb-2">Chic Contemporary</span>
              <h3 className="serif text-2xl font-bold">Western Wear</h3>
              <p className="text-xs text-white/80 mt-1">Maxis, chic shirts, coordinates</p>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent mt-3">
                Explore <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          {/* Festive & Wedding */}
          <Link href="/festive-wedding" className="md:col-span-4 group relative image-frame aspect-[0.95] border border-border">
            <img src={asset('look-05.jpg')} alt="Festive and Wedding" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 flex flex-col justify-end text-white">
              <span className="tag-pill bg-white/20 text-white border border-white/30 self-start mb-2">Celebrations</span>
              <h3 className="serif text-2xl font-bold">Festive & Wedding</h3>
              <p className="text-xs text-white/80 mt-1">Haldi, Sangeet & Reception</p>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent mt-3">
                Explore <ArrowRight size={14} />
              </span>
            </div>
          </Link>

          {/* New Arrivals */}
          <Link href="/new-arrivals" className="md:col-span-4 group relative image-frame aspect-[0.95] border border-border">
            <img src={asset('look-10.webp')} alt="New in this week" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent p-6 flex flex-col justify-end text-white">
              <span className="tag-pill bg-white/20 text-white border border-white/30 self-start mb-2">Just Arrived</span>
              <h3 className="serif text-2xl font-bold">This Week's Drops</h3>
              <p className="text-xs text-white/80 mt-1">Fresh stock on racks daily</p>
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent mt-3">
                Explore <ArrowRight size={14} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* 4. INTERACTIVE OUTFIT BUILDER & STYLIST */}
      <section className="page-wrap pb-16">
        <InteractiveStylist />
      </section>

      {/* 5. FILTERABLE PRODUCT SHOWCASE (TRENDING ON RACKS) */}
      <section className="page-wrap section-space border-t border-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="eyebrow">Trending in Contai</span>
            <h2 className="display-md mt-2 font-bold">Handpicked Highlights</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Select a category to view styles waiting on our racks today. Instant WhatsApp ordering available.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { key: 'all', label: 'All Picks' },
              { key: 'sarees', label: 'Sarees' },
              { key: 'kurtis', label: 'Kurtis & Suits' },
              { key: 'western', label: 'Western' },
              { key: 'festive', label: 'Festive' }
            ].map(tab => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key as any)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider border transition-all cursor-pointer ${
                  filter === tab.key
                    ? 'bg-foreground text-background border-foreground'
                    : 'bg-card text-muted-foreground border-border hover:border-foreground/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {filteredProducts.map((product) => (
            <article key={product.id} className="product-card border border-border bg-card lift group relative flex flex-col">
              <div className="product-image image-frame relative">
                <img src={asset(product.image)} alt={product.name} loading="lazy" />
                <span className="absolute top-3 left-3 tag-pill tag-red z-10">
                  {product.tag}
                </span>
                <button
                  type="button"
                  onClick={() => toggleLike(product.id)}
                  aria-label="Like product"
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-background/80 backdrop-blur-xs flex items-center justify-center text-foreground hover:text-red-600 transition-colors z-10"
                >
                  <Heart size={15} fill={likedItems[product.id] ? '#dc2626' : 'none'} className={likedItems[product.id] ? 'text-red-600' : ''} />
                </button>
              </div>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="font-mono-ui text-[0.65rem] uppercase tracking-wider text-muted-foreground">{product.fabric}</p>
                  <h3 className="serif text-xl font-bold mt-1 group-hover:text-primary transition-colors leading-tight">{product.name}</h3>
                  <p className="text-xs text-primary font-medium mt-0.5">{product.subtitle}</p>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{product.description}</p>
                </div>

                <div className="pt-4 mt-4 border-t border-border flex items-center justify-between">
                  <span className="font-mono-ui text-xs font-bold text-foreground">{product.priceEstimate}</span>
                  <a
                    href={getWaUrl(`Hello Sohagi Fashion, I want to inquire about "${product.name}" (${product.subtitle}) priced ${product.priceEstimate}. Please share available colors & sizes.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[0.65rem] font-bold uppercase tracking-wider text-primary hover:underline"
                  >
                    <MessageCircle size={13} /> Order
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. FABRIC & CRAFT SPOTLIGHT */}
      <section className="ink-panel section-space">
        <div className="page-wrap">
          <div className="editorial-grid items-center mb-12">
            <div className="col-span-12 lg:col-span-6 space-y-4">
              <span className="eyebrow !text-accent">Textile Heritage</span>
              <h2 className="display-md text-white font-bold leading-tight">
                Pure Weaves, Breathable Comfort.
              </h2>
              <p className="text-lg text-accent">
                The Perfect Harmonization of Bengal's Authentic Weaves and Modern Ease
              </p>
              <p className="text-sm text-neutral-300 leading-relaxed max-w-lg">
                Bengal’s humid coastal air calls for fabrics that breathe effortlessly. Every roll of fabric and saree at Sohagi Fashion is hand-checked for texture, skin comfort, color fastness, and drape grace.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-6 lg:pl-6">
              <div className="p-6 sm:p-8 border border-white/20 bg-white/5 backdrop-blur-xs">
                <p className="serif text-2xl text-white italic">
                  “When a saree touches your skin, you should feel calm, confident, and celebrated.”
                </p>
                <p className="mt-4 font-mono-ui text-xs uppercase tracking-widest text-accent">
                  — The Sohagi Quality Promise
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fabricsGuide.map((f, i) => (
              <div key={f.name} className="p-6 border border-white/15 bg-white/5 space-y-3">
                <span className="font-mono-ui text-accent text-sm font-bold">0{i + 1}</span>
                <h3 className="serif text-2xl font-bold text-white leading-tight">{f.name}</h3>
                <p className="text-xs font-mono-ui uppercase tracking-wider text-neutral-400">{f.origin} · {f.season}</p>
                <p className="text-xs text-neutral-300 leading-relaxed">{f.feel}</p>
                <div className="pt-2 border-t border-white/10 text-[0.68rem] text-accent">
                  Care: {f.care}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SAREE DRAPING MASTERCLASS */}
      <section className="page-wrap">
        <SareeDrapeGuide />
      </section>

      {/* 8. CELEBRATION & WEDDING TROUSSEAU SPOTLIGHT */}
      <section className="page-wrap section-space border-t border-border">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-6 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="image-frame aspect-[0.78] border border-border">
                <img src={asset('look-09.jpg')} alt="Festive Wedding Brocade" className="w-full h-full object-cover" />
              </div>
              <div className="image-frame aspect-[0.78] border border-border mt-8">
                <img src={asset('look-03.jpg')} alt="Ethnic Celebration Ensemble" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:pl-8 space-y-6 order-1 lg:order-2">
            <span className="tag-pill tag-red">Celebration Specials</span>
            <h2 className="display-md font-bold leading-tight">
              Durga Puja & Wedding Trousseau Edit
            </h2>
            <p className="text-xl text-primary font-semibold">
              Special Festive Curation for Weddings & Puja Celebrations
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Planning for Ashtami Pushpanjali, Nabami evening celebrations, or an upcoming family wedding? Our special festive curation brings together auspicious crimson reds, glowing haldi yellows, majestic peacock blues, and modern pastel golds.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-foreground font-medium">
                  <strong>Bridal Trousseau Packages:</strong> Bulk family wedding discounts with complimentary saree packing.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-foreground font-medium">
                  <strong>Color-Coordinated Family Looks:</strong> Matching shades for mother, daughter, and bridesmaids.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                <p className="text-xs text-foreground font-medium">
                  <strong>Custom Fitting & Alterations:</strong> Quick in-store adjustments so your outfit is celebration-ready.
                </p>
              </div>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link href="/festive-wedding" className="button-red">
                Explore Wedding Edit <ArrowRight size={15} />
              </Link>
              <a
                href={getWaUrl("Hello Sohagi Fashion, I'm planning for wedding/festival shopping. Please connect me with your bridal trousseau stylist.")}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                <MessageCircle size={15} /> Book Wedding Consult
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 9. VIP COUPON SCRATCHER */}
      <section className="page-wrap">
        <CouponScratcher />
      </section>

      {/* 10. IN-STORE EXPERIENCE & CONTAI LOCATION */}
      <section className="page-wrap section-space border-t border-border">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <span className="eyebrow">In Contai Town</span>
            <h2 className="display-md font-bold leading-tight">
              A Warm Welcome, Every Single Day.
            </h2>
            <p className="text-lg text-primary font-semibold">
              Located Right Beside Contai Central Bus Stand
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Step into an unhurried, beautifully lit boutique where you can touch the fabrics, try on multiple fits in our spacious trial rooms, and receive candid styling suggestions from our team.
            </p>

            <div className="p-5 bg-card border border-border space-y-3">
              <div className="flex items-center gap-3">
                <MapPin className="text-primary" size={20} />
                <div>
                  <p className="text-xs font-bold text-foreground">Ward No. 20, Jalalkhanbarh, Contai</p>
                  <p className="text-[0.7rem] text-muted-foreground">Beside Hotel P.K. Palace, Near Central Bus Stand, WB 721401</p>
                </div>
              </div>
              <div className="flex items-center gap-3 pt-2 border-t border-border">
                <Phone className="text-primary" size={18} />
                <div>
                  <p className="text-xs font-bold text-foreground">{phoneDisplay}</p>
                  <p className="text-[0.7rem] text-muted-foreground">Open Daily: 9:30 AM — 9:30 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="button-red text-xs">
                <MapPin size={15} /> Open in Google Maps
              </a>
              <Link href="/visit-store" className="button-outline text-xs">
                Directions & Parking Info <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="image-frame aspect-[0.9] border border-border shadow-md">
              <img src={asset('look-11.webp')} alt="Sohagi Fashion entrance in Contai" className="w-full h-full object-cover" />
            </div>
            <div className="image-frame aspect-[0.9] border border-border shadow-md mt-6">
              <img src={asset('look-10.webp')} alt="Sohagi Fashion evening storefront" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 11. CUSTOMER LOVE & REVIEWS */}
      <section className="page-wrap section-space border-t border-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="tag-pill tag-gold">5.0 Star Rated on Google</span>
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} size={14} fill="currentColor" />
                ))}
              </div>
            </div>
            <h2 className="display-md mt-2 font-bold">Loved by Women Across Bengal</h2>
            <p className="text-sm text-muted-foreground mt-1">
              Words from our beloved shoppers in Contai, Digha, Midnapore, and Kolkata.
            </p>
          </div>
          <Link href="/reviews" className="button-outline text-xs">
            Read All Reviews <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {customerReviews.slice(0, 3).map((r) => (
            <article key={r.id} className="p-6 sm:p-8 border border-border bg-card lift flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex text-amber-500 gap-1">
                  {[1, 2, 3, 4, 5].map(s => (
                    <Star key={s} size={13} fill="currentColor" />
                  ))}
                </div>
                <p className="serif text-xl sm:text-2xl font-medium leading-snug">
                  “{r.review}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border">
                <p className="text-xs font-bold uppercase tracking-wider">{r.name}</p>
                <p className="text-[0.68rem] text-muted-foreground font-mono-ui">{r.location} · {r.itemBought}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 12. REMOTE SHOPPING & VIDEO CALL BANNER */}
      <section className="red-panel py-12 sm:py-16 border-y border-primary/30">
        <div className="page-wrap editorial-grid items-center">
          <div className="col-span-12 lg:col-span-8 space-y-4">
            <span className="tag-pill bg-white/20 text-white border border-white/30">
              <Truck size={12} /> Distance is No Problem
            </span>
            <h2 className="serif text-3xl sm:text-5xl font-bold leading-tight">
              Can't Visit Contai Today? Video Call Shop with Our Stylist!
            </h2>
            <p className="text-lg font-semibold text-white/90">
              See the exact saree colors, zari pallu, and blouse pieces live on WhatsApp video call — fast home delivery available.
            </p>
            <p className="text-xs sm:text-sm text-white/80 max-w-xl leading-relaxed">
              We send HD photos and hop on quick live WhatsApp video tours to show you the fall, border zari, and pleats. Safe packaging and delivery directly to your door anywhere in Bengal.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-4 flex flex-col gap-3">
            <a
              href={getWaUrl("Hello Sohagi Fashion! I would like to book a WhatsApp Video Call shopping session to see your sarees and kurtis.")}
              target="_blank"
              rel="noopener noreferrer"
              className="button-outline !bg-white !text-primary !border-white text-center justify-center font-bold text-xs"
            >
              <MessageCircle size={16} /> Book WhatsApp Video Tour
            </a>
            <a href={`tel:${phone}`} className="button-outline text-white border-white/40 text-center justify-center text-xs">
              <Phone size={15} /> Call Stylist: {phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
