import { useState } from 'react';
import { ChevronDown, ChevronUp, Search, MessageCircle, HelpCircle, ArrowRight } from 'lucide-react';
import { storeFaqs, getWaUrl } from '@/data/fashionData';
import { CouponScratcher } from '@/components/CouponScratcher';

export function FaqPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', 'Store & Timings', 'Shopping & Delivery', 'Sizing & Quality', 'Offers & Discounts', 'Payment & Exchange'];

  const filtered = storeFaqs.filter(faq => {
    const matchesCat = activeCategory === 'All' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <main className="overflow-hidden">
      {/* 1. HERO */}
      <section className="page-wrap pt-8 sm:pt-16 pb-10">
        <div className="max-w-4xl space-y-5">
          <span className="eyebrow">Help & Store Guidance</span>
          <h1 className="display-lg font-bold leading-tight">Frequently Asked Questions</h1>
          <p className="text-xl text-primary font-semibold">
            Store Essentials, Delivery Policies & Fitting Guidance
          </p>
          <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
            Everything you need to know about visiting our Contai store, WhatsApp video orders, home delivery across West Bengal, sizing, and exchanges.
          </p>

          {/* Search bar */}
          <div className="relative max-w-lg pt-2">
            <Search className="absolute left-3.5 top-5 text-muted-foreground" size={18} />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search questions (e.g., delivery, timing, sarees)..."
              className="form-field !pl-10 text-sm"
            />
          </div>
        </div>
      </section>

      {/* 2. CATEGORY PILLS */}
      <section className="page-wrap pb-6 border-b border-border">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full border transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-foreground text-background border-foreground'
                  : 'bg-card text-muted-foreground border-border hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. ACCORDION LIST */}
      <section className="page-wrap section-space !pt-8">
        <div className="max-w-3xl space-y-4">
          {filtered.length === 0 ? (
            <div className="p-8 text-center border border-border bg-card">
              <HelpCircle size={32} className="mx-auto text-muted-foreground mb-2" />
              <p className="serif text-2xl font-bold">No exact question found</p>
              <p className="text-xs text-muted-foreground mt-1">
                You can ask our store manager directly on WhatsApp anytime!
              </p>
              <a
                href={getWaUrl(`Hello Sohagi Fashion, I have a question about: "${searchTerm}"`)}
                target="_blank"
                rel="noopener noreferrer"
                className="button-red text-xs mt-4"
              >
                <MessageCircle size={14} /> Ask on WhatsApp
              </a>
            </div>
          ) : (
            filtered.map((faq, i) => {
              const isOpen = openIndex === i;
              return (
                <div key={faq.question} className="border border-border bg-card overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer hover:bg-muted/30 transition-colors"
                  >
                    <div>
                      <span className="text-[0.65rem] font-mono-ui uppercase tracking-wider text-primary block mb-1">
                        {faq.category}
                      </span>
                      <h3 className="serif text-xl sm:text-2xl font-bold leading-snug">{faq.question}</h3>
                    </div>
                    <div className="shrink-0 pt-1 text-primary">
                      {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-border/60 text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* 4. COUPON SCRATCHER */}
      <section className="page-wrap">
        <CouponScratcher />
      </section>

      {/* 5. STILL HAVE QUESTIONS BANNER */}
      <section className="red-panel section-space">
        <div className="page-wrap editorial-grid items-center">
          <div className="col-span-12 lg:col-span-8 space-y-3">
            <span className="tag-pill bg-white/20 text-white border border-white/30">
              <MessageCircle size={12} /> Instant Help
            </span>
            <h2 className="serif text-3xl sm:text-5xl font-bold text-white leading-tight">
              Have a Specific Styling or Size Question?
            </h2>
            <p className="text-sm text-white/80 max-w-lg leading-relaxed">
              Our Contai store team replies quickly on WhatsApp. Share a photo of the dress or ask about measurements anytime.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-4 flex justify-start lg:justify-end">
            <a
              href={getWaUrl("Hello Sohagi Fashion, I have a quick question about sizing and available saree colors.")}
              target="_blank"
              rel="noopener noreferrer"
              className="button-outline !bg-white !text-primary !border-white font-bold text-xs"
            >
              <MessageCircle size={15} /> Chat with Store on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
