import { useState } from 'react';
import { Gift, Sparkles, MessageCircle, Clock, Percent, ShieldCheck, ArrowRight, Check } from 'lucide-react';
import { getWaUrl, asset, phoneDisplay } from '@/data/fashionData';
import { CouponScratcher } from '@/components/CouponScratcher';

export function OffersPage() {
  const offers = [
    {
      id: 'off-1',
      title: 'Festive Saree Trousseau Combo',
      subtitle: 'Flat ₹500 OFF on purchases of 3 or more Silk/Jamdani Sarees',
      badge: 'Bestselling Offer',
      code: 'FESTIVE500',
      validity: 'Valid throughout the wedding & festive season',
      details: 'Ideal for wedding gifts, trousseau preparation, and family celebrations.',
      image: 'look-12.webp'
    },
    {
      id: 'off-2',
      title: 'Kurti & Co-ord Mix & Match',
      subtitle: 'Buy Any 2 Kurtis / Co-ords & Get 15% OFF on the 2nd Piece',
      badge: 'Wardrobe Refresh',
      code: 'KURTI15',
      validity: 'Available on all trending Alia & Nayra cuts in store',
      details: 'Upgrade your daily office, college, and festive wardrobe with soft breathable fabrics.',
      image: 'look-06.jpg'
    },
    {
      id: 'off-3',
      title: 'VIP First-Timer Welcome Discount',
      subtitle: 'Instant ₹200 OFF on your first purchase above ₹1,499',
      badge: 'New Customers',
      code: 'WELCOME200',
      validity: 'Applicable in-store at Contai or on WhatsApp home delivery',
      details: 'Show code at the billing counter or mention in your WhatsApp chat.',
      image: 'look-08.webp'
    },
    {
      id: 'off-4',
      title: 'Bridal & Bulk Wedding Package',
      subtitle: 'Special 10%–18% Tier Discount + Free Luxury Gift Packaging',
      badge: 'Wedding Special',
      code: 'BRIDALVIP',
      validity: 'For family shopping orders above ₹15,000',
      details: 'Includes personalized styling assistance and color coordination for the entire family.',
      image: 'look-09.jpg'
    }
  ];

  return (
    <main className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="page-wrap pt-8 sm:pt-16 pb-10">
        <div className="max-w-3xl space-y-4">
          <span className="eyebrow">Exclusive Deals & Packages</span>
          <h1 className="display-lg font-bold leading-tight">Offers & Festive Perks</h1>
          <p className="text-xl text-primary font-semibold">
            Special Value for Every Celebration
          </p>
          <p className="text-base text-muted-foreground leading-relaxed">
            Enjoy exclusive bundle savings, seasonal perks, and VIP vouchers for your shopping at our Contai boutique or through WhatsApp ordering.
          </p>
        </div>
      </section>

      {/* 2. OFFERS GRID */}
      <section className="page-wrap section-space !pt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="border border-border bg-card p-6 sm:p-8 flex flex-col justify-between lift relative overflow-hidden"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="tag-pill tag-red">{offer.badge}</span>
                  <span className="font-mono-ui text-xs font-bold px-3 py-1 bg-muted border border-border">
                    CODE: {offer.code}
                  </span>
                </div>

                <div className="image-frame aspect-[1.4] border border-border">
                  <img src={asset(offer.image)} alt={offer.title} className="w-full h-full object-cover" />
                </div>

                <div>
                  <h3 className="serif text-2xl sm:text-3xl font-bold leading-snug">{offer.title}</h3>
                  <p className="text-sm font-semibold text-primary mt-1">{offer.subtitle}</p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{offer.details}</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[0.7rem] text-muted-foreground font-mono-ui flex items-center gap-1">
                  <Clock size={12} /> {offer.validity}
                </span>
                <a
                  href={getWaUrl(`Hello Sohagi Fashion, I want to claim the offer "${offer.title}" (Code: ${offer.code}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-red text-xs justify-center"
                >
                  <MessageCircle size={14} /> Claim Offer on WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. COUPON SCRATCHER */}
      <section className="page-wrap">
        <CouponScratcher />
      </section>

      {/* 4. SOCIAL MEDIA EXCLUSIVE OFFER */}
      <section className="red-panel section-space">
        <div className="page-wrap editorial-grid items-center">
          <div className="col-span-12 lg:col-span-8 space-y-3">
            <span className="tag-pill bg-white/20 text-white border border-white/30">
              <Sparkles size={12} /> Social Follower Reward
            </span>
            <h2 className="serif text-3xl sm:text-5xl font-bold leading-tight">
              Follow Us on Instagram & Get ₹100 In-Store Credit
            </h2>
            <p className="text-sm text-white/90 leading-relaxed max-w-lg">
              Follow <strong>@sohagifashion4</strong> on Instagram and show your profile at our Contai checkout counter to enjoy an extra ₹100 off on your purchase today.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <a
              href="https://www.instagram.com/sohagifashion4/"
              target="_blank"
              rel="noopener noreferrer"
              className="button-outline !bg-white !text-primary !border-white text-center justify-center font-bold text-xs"
            >
              Follow @sohagifashion4
            </a>
            <a
              href={getWaUrl("Hello Sohagi Fashion, I followed your Instagram page and want to know current festive store deals!")}
              target="_blank"
              rel="noopener noreferrer"
              className="button-outline text-white border-white/40 text-center justify-center text-xs"
            >
              <MessageCircle size={14} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
