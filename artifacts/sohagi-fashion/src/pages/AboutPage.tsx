import { MessageCircle, MapPin, Heart, Sparkles, Star, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'wouter';
import { getWaUrl, asset, phoneDisplay, mapUrl } from '@/data/fashionData';
import { CouponScratcher } from '@/components/CouponScratcher';

export function AboutPage() {
  return (
    <main className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="page-wrap pt-8 sm:pt-16 pb-12">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <span className="eyebrow">The Story of Sohagi</span>
            <h1 className="display-lg font-bold leading-tight">
              A Little More Heart in What You Wear.
            </h1>
            <p className="text-xl text-primary font-semibold">
              Sohagi Fashion · Contai's Trusted Boutique for Women's Fashion & Heritage Drapes
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Sohagi Fashion was born in Contai from a very simple, honest dream: that every woman deserves to walk into a boutique, be treated with warm genuine hospitality, and discover clothing that honors both her heritage and her personal rhythm.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/visit-store" className="button-red">
                <MapPin size={15} /> Visit Our Contai Boutique
              </Link>
              <a
                href={getWaUrl("Hello Sohagi Fashion, I loved reading your story and would like to explore your collection!")}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                <MessageCircle size={15} /> Say Hello on WhatsApp
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:pl-8">
            <div className="image-frame aspect-[0.9] border border-border shadow-xl">
              <img src={asset('look-10.webp')} alt="Sohagi Fashion Storefront in Contai" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS & METRICS */}
      <div className="border-y border-border bg-card py-10">
        <div className="page-wrap grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <p className="stat-number">5.0 ★</p>
            <p className="text-xs font-mono-ui uppercase tracking-wider text-muted-foreground mt-1">Google Rating</p>
          </div>
          <div>
            <p className="stat-number">6,400+</p>
            <p className="text-xs font-mono-ui uppercase tracking-wider text-muted-foreground mt-1">Social Followers</p>
          </div>
          <div>
            <p className="stat-number">100%</p>
            <p className="text-xs font-mono-ui uppercase tracking-wider text-muted-foreground mt-1">Authentic Weaves</p>
          </div>
          <div>
            <p className="stat-number">Daily</p>
            <p className="text-xs font-mono-ui uppercase tracking-wider text-muted-foreground mt-1">Open 9:30 AM – 9:30 PM</p>
          </div>
        </div>
      </div>

      {/* 3. FOUR CORE VALUES */}
      <section className="page-wrap section-space">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="eyebrow">The Sohagi Standard</span>
          <h2 className="serif text-3xl sm:text-5xl font-bold">What Makes Shopping With Us Different</h2>
          <p className="text-base text-primary">Our Four Core Commitments to Every Customer</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 border border-border bg-card space-y-3">
            <span className="font-mono-ui text-primary text-sm font-bold">01 · A Curated Eye</span>
            <h3 className="serif text-2xl font-bold leading-tight">No Generic Racks</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              We hand-select every piece from master weavers and modern designers across India. Every print and fabric has a reason to be in our store.
            </p>
          </div>

          <div className="p-6 border border-border bg-card space-y-3">
            <span className="font-mono-ui text-primary text-sm font-bold">02 · A Kind Mirror</span>
            <h3 className="serif text-2xl font-bold leading-tight">Honest Suggestions</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              No pushy sales. We give you honest second opinions, suggest colors that complement your skin tone, and give you space to take your time.
            </p>
          </div>

          <div className="p-6 border border-border bg-card space-y-3">
            <span className="font-mono-ui text-primary text-sm font-bold">03 · Fair & Transparent</span>
            <h3 className="serif text-2xl font-bold leading-tight">Accessible Luxury</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Luxury fabrics shouldn't be out of reach. We maintain honest, direct-from-weaver pricing so you always get maximum value.
            </p>
          </div>

          <div className="p-6 border border-border bg-card space-y-3">
            <span className="font-mono-ui text-primary text-sm font-bold">04 · Personal Service</span>
            <h3 className="serif text-2xl font-bold leading-tight">Contai Hospitality</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Whether you are shopping for a simple cotton kurti or your entire bridal trousseau, you are received like a dear guest in our home.
            </p>
          </div>
        </div>
      </section>

      {/* 4. FOUNDER'S LETTER / PHILOSOPHY PANEL */}
      <section className="ink-panel section-space">
        <div className="page-wrap editorial-grid items-center">
          <div className="col-span-12 lg:col-span-5">
            <div className="image-frame aspect-[0.85] border border-white/20">
              <img src={asset('look-02.jpg')} alt="Sohagi Fashion Team in Contai" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 lg:pl-8 space-y-6">
            <span className="eyebrow !text-accent">A Note from Our Founders</span>
            <h2 className="display-md text-white font-bold leading-tight">
              “Clothes Should Make You Feel Beautiful and Confident.”
            </h2>
            <p className="text-lg text-accent italic">
              “A saree or a beautiful outfit is never just fabric — it is an expression of your confidence, culture, and joy.”
            </p>
            <p className="text-sm text-neutral-300 leading-relaxed">
              When we opened our doors in Jalalkhanbarh beside Hotel P.K. Palace, Contai didn't just need another clothing shop — it needed a sanctuary where women of all ages could celebrate themselves without feeling rushed or pressured.
            </p>
            <p className="text-sm text-neutral-300 leading-relaxed">
              Over the years, we have had the honor of dressing brides for their big day, young girls going to their first college fest, teachers seeking crisp breathable linen sarees, and families shopping together for Durga Puja. That trust is our greatest pride.
            </p>
            <div className="pt-2 border-t border-white/15">
              <p className="serif text-xl text-white font-bold">— The Sohagi Fashion Family</p>
              <p className="text-xs text-neutral-400 font-mono-ui">Contai, Purba Medinipur</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COUPON SCRATCHER */}
      <section className="page-wrap">
        <CouponScratcher />
      </section>

      {/* 6. LOCATION & STORE INFO */}
      <section className="page-wrap section-space border-t border-border">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-6 space-y-6">
            <span className="eyebrow">Visit in Person</span>
            <h2 className="display-md font-bold">Come, Spend an Hour With Us</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              We are located just 2 minutes from Contai Central Bus Stand in Ward No. 20, Jalalkhanbarh, beside Hotel P.K. Palace. Easy parking and toto access available.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="button-red">
                <MapPin size={15} /> Open Navigation in Google Maps
              </a>
              <a href={`tel:${phoneDisplay}`} className="button-outline">
                Call Store: {phoneDisplay}
              </a>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <div className="image-frame aspect-[1.1] border border-border shadow-md">
              <img src={asset('look-11.webp')} alt="Sohagi Fashion Storefront" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
