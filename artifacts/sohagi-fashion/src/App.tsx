import { type FormEvent, type ReactNode, useEffect, useState } from 'react';
import { Facebook, Instagram, MapPin, Menu, MessageCircle, Phone, Send, X, CircleCheck, Sparkles, Clock, Heart } from 'lucide-react';
import { Link, Route, Switch, useLocation } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { phone, phoneDisplay, mapUrl, getWaUrl, asset } from '@/data/fashionData';

import { HomePage } from '@/pages/HomePage';
import { CollectionPage } from '@/pages/CollectionPage';
import { AboutPage } from '@/pages/AboutPage';
import { GalleryPage } from '@/pages/GalleryPage';
import { OffersPage } from '@/pages/OffersPage';
import { ReviewsPage } from '@/pages/ReviewsPage';
import { ContactPage } from '@/pages/ContactPage';
import { FaqPage } from '@/pages/FaqPage';
import { WelcomeModal } from '@/components/WelcomeModal';

const queryClient = new QueryClient();

function SiteHeader() {
  const [location] = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <>
      <div className="announcement-bar text-[10.5px] sm:text-[11px] font-mono-ui uppercase tracking-wider overflow-hidden" aria-label="Store Announcement">
        <div className="announcement-track">
          {[1, 2].map((groupKey) => (
            <div key={groupKey} className="flex items-center shrink-0">
              <span className="inline-flex items-center gap-1.5 px-4">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                <span>Contai's Ladies Fashion Destination</span>
              </span>
              <span className="text-primary-foreground/40 text-xs">·</span>
              <span className="inline-flex items-center gap-1.5 px-4 text-amber-300 font-semibold">
                <span>Open Daily: 9:30 AM – 9:30 PM</span>
              </span>
              <span className="text-primary-foreground/40 text-xs">·</span>
              <span className="inline-flex items-center gap-1.5 px-4">
                <span>Near Contai Central Bus Stand (Beside Hotel P.K. Palace)</span>
              </span>
              <span className="text-primary-foreground/40 text-xs">·</span>
              <span className="inline-flex items-center gap-1.5 px-4 text-emerald-300 font-medium">
                <span>WhatsApp Home Delivery Across West Bengal</span>
              </span>
              <span className="text-primary-foreground/40 text-xs">·</span>
              <span className="inline-flex items-center gap-1.5 px-4">
                <span>Exclusive Sarees, Kurtis & Indo-Western Sets</span>
              </span>
              <span className="text-primary-foreground/40 text-xs">·</span>
            </div>
          ))}
        </div>
      </div>

      <header className="topbar sticky top-0 z-30 shadow-xs">
        <div className="page-wrap flex min-h-[76px] items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" data-testid="link-brand-home">
            <img src={asset('logo.jpg')} width="46" height="46" alt="Sohagi Fashion logo" className="brand-mark" />
            <span className="leading-[.92]">
              <span className="block font-display text-[1.5rem] font-bold tracking-[.08em]">SOHAGI</span>
              <span className="block pl-0.5 text-[.58rem] font-bold tracking-[.34em] text-primary">FASHION</span>
            </span>
          </Link>

          <nav className="desktop-nav hidden items-center gap-6 xl:gap-8 lg:flex" aria-label="Main navigation">
            <Link href="/sarees" className={`nav-link text-[.72rem] font-bold uppercase tracking-[.13em] ${location === '/sarees' ? 'active' : ''}`} data-testid="link-nav-sarees">
              Sarees
            </Link>
            <Link href="/kurti-ethnic-wear" className={`nav-link text-[.72rem] font-bold uppercase tracking-[.13em] ${location === '/kurti-ethnic-wear' ? 'active' : ''}`} data-testid="link-nav-kurtis">
              Kurtis & Suits
            </Link>
            <Link href="/western-wear" className={`nav-link text-[.72rem] font-bold uppercase tracking-[.13em] ${location === '/western-wear' ? 'active' : ''}`} data-testid="link-nav-western">
              Western Wear
            </Link>
            <Link href="/festive-wedding" className={`nav-link text-[.72rem] font-bold uppercase tracking-[.13em] ${location === '/festive-wedding' ? 'active' : ''}`} data-testid="link-nav-festive">
              Festive & Bridal
            </Link>
            <Link href="/new-arrivals" className={`nav-link text-[.72rem] font-bold uppercase tracking-[.13em] ${location === '/new-arrivals' ? 'active' : ''}`} data-testid="link-nav-new-arrivals">
              New Drops
            </Link>
            <Link href="/offers" className={`nav-link text-[.72rem] font-bold uppercase tracking-[.13em] ${location === '/offers' ? 'active' : ''}`} data-testid="link-nav-offers">
              Offers
            </Link>
            <Link href="/gallery" className={`nav-link text-[.72rem] font-bold uppercase tracking-[.13em] ${location === '/gallery' ? 'active' : ''}`} data-testid="link-nav-gallery">
              Gallery
            </Link>
            <Link href="/about" className={`nav-link text-[.72rem] font-bold uppercase tracking-[.13em] ${location === '/about' ? 'active' : ''}`} data-testid="link-nav-about">
              Our Story
            </Link>
          </nav>

          <div className="hidden items-center gap-2.5 md:flex">
            <a href={`tel:${phone}`} className="button-outline !min-h-[38px] !px-3 !text-[.64rem]" data-testid="link-header-phone">
              <Phone size={13} /> {phoneDisplay}
            </a>
            <a href={getWaUrl("Hello Sohagi Fashion, I'd like to inquire about your collection.")} target="_blank" rel="noopener noreferrer" className="button-red !min-h-[38px] !px-3.5 !text-[.64rem]" data-testid="link-header-whatsapp">
              <MessageCircle size={14} /> WhatsApp
            </a>
          </div>

          <button type="button" className="mobile-only grid h-11 w-11 place-items-center border border-border" onClick={() => setOpen(true)} aria-label="Open menu" data-testid="button-open-menu">
            <Menu size={21} />
          </button>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <div className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="flex min-h-[76px] items-center justify-between border-b border-border px-5">
          <div className="flex items-center gap-2">
            <img src={asset('logo.jpg')} width="36" height="36" alt="Sohagi logo" className="brand-mark" />
            <span className="font-display font-bold text-xl">SOHAGI FASHION</span>
          </div>
          <button type="button" className="grid h-11 w-11 place-items-center border border-border cursor-pointer" onClick={() => setOpen(false)} aria-label="Close menu" data-testid="button-close-menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col px-5 pb-8 overflow-y-auto max-h-[calc(100vh-80px)]" aria-label="Mobile navigation">
          {[
            ['/', 'Home'],
            ['/sarees', 'Sarees Gallery'],
            ['/kurti-ethnic-wear', 'Kurtis & Suits'],
            ['/western-wear', 'Western Wear'],
            ['/festive-wedding', 'Festive & Wedding'],
            ['/new-arrivals', 'New Arrivals'],
            ['/ladies-collection', 'Complete Ladies Catalog'],
            ['/offers', 'Offers & Deals'],
            ['/gallery', 'Lookbook & Gallery'],
            ['/reviews', 'Customer Reviews'],
            ['/about', 'Our Story & Quality'],
            ['/visit-store', 'Visit Store & Directions'],
            ['/contact', 'Contact Us'],
            ['/faq', 'FAQ & Help']
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={`py-3.5 font-display text-xl border-b border-border flex items-center justify-between ${
                location === href ? 'text-primary font-bold' : ''
              }`}
            >
              <span>{label}</span>
              <span className="text-xs text-muted-foreground font-mono-ui">→</span>
            </Link>
          ))}

          <div className="mt-6 flex flex-col gap-2">
            <a href={`tel:${phone}`} className="button-outline w-full justify-center">
              <Phone size={15} /> Call {phoneDisplay}
            </a>
            <a href={getWaUrl("Hello Sohagi Fashion, I am browsing your website on mobile.")} target="_blank" rel="noopener noreferrer" className="button-red w-full justify-center">
              <MessageCircle size={15} /> WhatsApp Stylist
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

function Footer() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (email.trim()) {
      setSent(true);
      setEmail('');
    }
  };

  return (
    <footer className="footer-dark mt-20 border-t border-[#4a3932]">
      <div className="page-wrap section-space !pb-12">
        <div className="editorial-grid">
          <div className="col-span-12 lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img src={asset('logo.jpg')} width="44" height="44" alt="Sohagi Fashion" className="brand-mark" />
              <div>
                <span className="block font-display text-2xl font-bold tracking-wider text-white">SOHAGI FASHION</span>
                <span className="block text-[0.62rem] font-mono-ui uppercase tracking-widest text-accent">Contai, West Bengal</span>
              </div>
            </div>

            <p className="text-sm text-[#d5c9bd] leading-relaxed">
              Sohagi Fashion · Contai's premier boutique destination for curated sarees, designer kurtis, coordinates, and modern dresses.
            </p>

            <p className="text-xs text-[#b9aca0] leading-relaxed">
              Ward No. 20, Jalalkhanbarh, Beside Hotel P.K. Palace, Near Contai Central Bus Stand, Purba Medinipur, WB 721401
            </p>

            <div className="flex gap-3 pt-2">
              <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center border border-[#75675e] text-white hover:border-accent hover:text-accent transition-colors" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="https://www.instagram.com/sohagifashion4/" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center border border-[#75675e] text-white hover:border-accent hover:text-accent transition-colors" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href={getWaUrl("Hello Sohagi Fashion, I'm contacting from website footer.")} target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center border border-[#75675e] text-white hover:border-accent hover:text-accent transition-colors" aria-label="WhatsApp">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div className="col-span-6 sm:col-span-3 lg:col-span-2 space-y-3">
            <p className="eyebrow !text-accent">Collections</p>
            <div className="flex flex-col gap-2 text-xs">
              <Link href="/sarees" className="footer-link">Sarees</Link>
              <Link href="/kurti-ethnic-wear" className="footer-link">Kurtis & Sets</Link>
              <Link href="/western-wear" className="footer-link">Western Wear</Link>
              <Link href="/festive-wedding" className="footer-link">Festive & Bridal</Link>
              <Link href="/new-arrivals" className="footer-link">New Drops</Link>
              <Link href="/ladies-collection" className="footer-link">Complete Catalog</Link>
            </div>
          </div>

          <div className="col-span-6 sm:col-span-3 lg:col-span-2 space-y-3">
            <p className="eyebrow !text-accent">Store & Service</p>
            <div className="flex flex-col gap-2 text-xs">
              <Link href="/about" className="footer-link">Our Story</Link>
              <Link href="/gallery" className="footer-link">Visual Lookbook</Link>
              <Link href="/offers" className="footer-link">Offers & Deals</Link>
              <Link href="/reviews" className="footer-link">Customer Reviews</Link>
              <Link href="/visit-store" className="footer-link">Visit & Directions</Link>
              <Link href="/faq" className="footer-link">FAQ & Help</Link>
              <Link href="/contact" className="footer-link">Contact Us</Link>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-4">
            <p className="eyebrow !text-accent">VIP Broadcast & Stock Alerts</p>
            <p className="text-xs text-[#d5c9bd] leading-relaxed">
              Subscribe for first announcements on new Jamdani shipments, festival flash discounts, and Sunday specials.
            </p>

            <form onSubmit={submit} className="flex border-b border-[#75675e]" aria-label="Newsletter signup">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or phone"
                className="min-w-0 flex-1 bg-transparent py-2.5 text-xs text-[#f9f6ee] outline-none placeholder:text-[#a99c91]"
              />
              <button type="submit" className="p-2.5 text-accent hover:text-white transition-colors cursor-pointer" aria-label="Subscribe">
                <Send size={15} />
              </button>
            </form>
            {sent && (
              <p className="flex items-center gap-1.5 text-xs text-accent">
                <CircleCheck size={14} /> You're on the VIP list. Welcome!
              </p>
            )}

            <div className="pt-2 text-[0.7rem] text-[#b9aca0] space-y-1 font-mono-ui">
              <p>📍 Central Bus Stand, Contai, Purba Medinipur</p>
              <p>📞 Phone: {phoneDisplay} · Open Daily 9:30 AM – 9:30 PM</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#75675e] text-xs text-[#b9aca0] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Sohagi Fashion. All rights reserved. Contai, West Bengal.</p>
          <p className="text-[0.7rem] font-mono-ui">Personal Styling · Authentic Bengal Weaves · Fast Home Delivery</p>
        </div>
      </div>
    </footer>
  );
}

function Shell({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location]);

  return (
    <div className="site-shell">
      <SiteHeader />
      {children}
      <Footer />
      <WelcomeModal />

      {/* Floating WhatsApp Quick Action */}
      <a
        href={getWaUrl("Hello Sohagi Fashion! I am visiting your website and would like to ask about sarees/kurtis in store.")}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3 sm:px-4 sm:py-3 rounded-full shadow-2xl hover:scale-108 transition-all duration-300 group border-2 border-white/40 cursor-pointer"
        aria-label="Chat with Sohagi Fashion on WhatsApp"
        id="floating-whatsapp-btn"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="currentColor"
          className="shrink-0 transition-transform group-hover:scale-110"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span className="text-xs font-bold tracking-wide font-mono-ui uppercase hidden sm:inline">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}

function Router() {
  return (
    <Shell>
      <ErrorBoundary>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/new-arrivals">
            {() => <CollectionPage slug="new-arrivals" />}
          </Route>
          <Route path="/ladies-collection">
            {() => <CollectionPage slug="ladies-collection" />}
          </Route>
          <Route path="/sarees">
            {() => <CollectionPage slug="sarees" />}
          </Route>
          <Route path="/kurti-ethnic-wear">
            {() => <CollectionPage slug="kurti-ethnic-wear" />}
          </Route>
          <Route path="/western-wear">
            {() => <CollectionPage slug="western-wear" />}
          </Route>
          <Route path="/festive-wedding">
            {() => <CollectionPage slug="festive-wedding" />}
          </Route>
          <Route path="/gallery" component={GalleryPage} />
          <Route path="/offers" component={OffersPage} />
          <Route path="/reviews" component={ReviewsPage} />
          <Route path="/contact">
            {() => <ContactPage mode="contact" />}
          </Route>
          <Route path="/visit-store">
            {() => <ContactPage mode="visit" />}
          </Route>
          <Route path="/faq" component={FaqPage} />
          <Route component={NotFound} />
        </Switch>
      </ErrorBoundary>
    </Shell>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router />
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
