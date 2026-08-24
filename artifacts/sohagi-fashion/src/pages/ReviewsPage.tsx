import { useState, type FormEvent } from 'react';
import { Star, MessageCircle, Heart, CheckCircle2, ShieldCheck, UserCheck, Send } from 'lucide-react';
import { customerReviews, getWaUrl, asset } from '@/data/fashionData';
import { CouponScratcher } from '@/components/CouponScratcher';

export function ReviewsPage() {
  const [reviews, setReviews] = useState(customerReviews);
  const [form, setForm] = useState({ name: '', location: '', item: '', stars: 5, review: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (form.name && form.review) {
      setReviews([
        {
          id: `user-${Date.now()}`,
          name: form.name,
          location: form.location || 'Contai',
          stars: form.stars,
          date: 'Just Now',
          itemBought: form.item || 'Saree / Kurti',
          review: form.review
        },
        ...reviews
      ]);
      setSubmitted(true);
      setForm({ name: '', location: '', item: '', stars: 5, review: '' });
    }
  };

  return (
    <main className="overflow-hidden">
      {/* 1. HERO */}
      <section className="page-wrap pt-8 sm:pt-16 pb-10">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <span className="tag-pill tag-gold">Verified Customer Reviews</span>
              <div className="flex text-amber-500">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={15} fill="currentColor" />)}
              </div>
            </div>
            <h1 className="display-lg font-bold leading-tight">Stories from Our Shoppers</h1>
            <p className="text-xl text-primary font-semibold">
              Real Experiences from Our Beloved Shoppers in Contai & Across Bengal
            </p>
            <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
              From wedding trousseau curations to everyday office cotton kurtis, read what women and families say about their shopping experience with Sohagi Fashion.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="#submit-review" className="button-red">
                Share Your Experience
              </a>
              <a
                href={getWaUrl("Hello Sohagi Fashion, I bought a saree from you recently and wanted to share my feedback!")}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                <MessageCircle size={15} /> Send WhatsApp Feedback
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pl-6">
            <div className="p-8 bg-card border border-border space-y-4 text-center shadow-lg">
              <p className="font-mono-ui text-xs uppercase tracking-widest text-primary">Google Rating</p>
              <p className="serif text-6xl font-bold text-foreground">5.0 / 5</p>
              <div className="flex justify-center text-amber-500 gap-1">
                {[1, 2, 3, 4, 5].map(s => <Star key={s} size={20} fill="currentColor" />)}
              </div>
              <p className="text-xs text-muted-foreground">
                Based on in-store customer feedback and social mentions across Purba Medinipur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. REVIEWS GRID */}
      <section className="page-wrap section-space !pt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <article
              key={r.id}
              className="p-6 sm:p-8 border border-border bg-card lift flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-500 gap-0.5">
                    {Array.from({ length: r.stars }).map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-[0.65rem] font-mono-ui uppercase text-muted-foreground">
                    {r.date}
                  </span>
                </div>

                <p className="serif text-xl font-medium leading-snug text-foreground">
                  “{r.review}”
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-foreground">{r.name}</p>
                  <p className="text-[0.68rem] text-muted-foreground font-mono-ui">{r.location}</p>
                </div>
                <span className="text-[0.65rem] font-mono-ui text-primary px-2.5 py-1 bg-primary/5 border border-primary/20">
                  {r.itemBought}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. SUBMIT REVIEW FORM */}
      <section id="submit-review" className="page-wrap section-space border-t border-border">
        <div className="editorial-grid items-start">
          <div className="col-span-12 lg:col-span-5 space-y-4">
            <span className="eyebrow">Your Voice Matters</span>
            <h2 className="display-md font-bold leading-tight">Write a Review for Sohagi Fashion</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Did you recently shop with us or receive a WhatsApp parcel? Your feedback helps us continue bringing the best fabrics and warm service to Contai.
            </p>
          </div>

          <div className="col-span-12 lg:col-span-7 bg-card p-6 sm:p-8 border border-border">
            {submitted ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 size={44} className="text-green-600 mx-auto" />
                <h3 className="serif text-3xl font-bold">Thank You for Your Review!</h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                  Your kind words mean the world to our boutique team. We look forward to dressing you again soon!
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="button-outline text-xs mt-4"
                >
                  Write Another Review
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="eyebrow block mb-1" htmlFor="rev-name">Your Name</label>
                    <input
                      id="rev-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Moumita Adhikary"
                      className="form-field text-sm"
                    />
                  </div>
                  <div>
                    <label className="eyebrow block mb-1" htmlFor="rev-location">Location / Town</label>
                    <input
                      id="rev-location"
                      type="text"
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g. Contai, Digha, Midnapore"
                      className="form-field text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="eyebrow block mb-1" htmlFor="rev-item">Outfit / Saree Purchased</label>
                    <input
                      id="rev-item"
                      type="text"
                      value={form.item}
                      onChange={(e) => setForm({ ...form, item: e.target.value })}
                      placeholder="e.g. Crimson Jamdani Saree"
                      className="form-field text-sm"
                    />
                  </div>
                  <div>
                    <label className="eyebrow block mb-1" htmlFor="rev-rating">Rating (Stars)</label>
                    <select
                      id="rev-rating"
                      value={form.stars}
                      onChange={(e) => setForm({ ...form, stars: Number(e.target.value) })}
                      className="form-field text-sm bg-card"
                    >
                      <option value={5}>★★★★★ 5 Stars (Exceptional)</option>
                      <option value={4}>★★★★☆ 4 Stars (Very Good)</option>
                      <option value={3}>★★★☆☆ 3 Stars (Average)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="eyebrow block mb-1" htmlFor="rev-text">Your Review & Feedback</label>
                  <textarea
                    id="rev-text"
                    required
                    rows={4}
                    value={form.review}
                    onChange={(e) => setForm({ ...form, review: e.target.value })}
                    placeholder="Share your experience regarding fabric quality, fit, and boutique staff assistance..."
                    className="form-field text-sm resize-y"
                  />
                </div>

                <button type="submit" className="button-red w-full justify-center">
                  <Send size={15} /> Publish My Review
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 4. COUPON SCRATCHER */}
      <section className="page-wrap">
        <CouponScratcher />
      </section>
    </main>
  );
}
