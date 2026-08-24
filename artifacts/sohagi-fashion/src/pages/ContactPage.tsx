import { useState, type FormEvent } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Navigation, CheckCircle2, Send, Bus, Train, Car } from 'lucide-react';
import { phone, phoneDisplay, mapUrl, getWaUrl, asset } from '@/data/fashionData';
import { CouponScratcher } from '@/components/CouponScratcher';

interface ContactPageProps {
  mode?: 'contact' | 'visit';
}

export function ContactPage({ mode = 'contact' }: ContactPageProps) {
  const [form, setForm] = useState({ name: '', phone: '', topic: 'Store Visit & Trials', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  const isVisit = mode === 'visit';

  return (
    <main className="overflow-hidden">
      {/* 1. HERO */}
      <section className="page-wrap pt-8 sm:pt-16 pb-10">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-7 space-y-6">
            <span className="eyebrow">{isVisit ? 'Step-by-Step Directions' : 'Get in Touch'}</span>
            <h1 className="display-lg font-bold leading-tight">
              {isVisit ? 'Visit Sohagi Fashion in Contai' : 'Let’s Connect & Talk Clothes'}
            </h1>
            <p className="text-xl text-primary font-semibold">
              Adjacent to Contai Central Bus Stand · Open Daily 9:30 AM to 9:30 PM
            </p>
            <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
              Located in Ward No. 20, Jalalkhanbarh, beside Hotel P.K. Palace. We are just a 2-minute stroll from Contai Central Bus Stand.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="button-red">
                <Navigation size={15} /> Navigate with Google Maps
              </a>
              <a href={`tel:${phone}`} className="button-outline">
                <Phone size={15} /> Call {phoneDisplay}
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:pl-6">
            <div className="image-frame aspect-[0.9] border border-border shadow-lg">
              <img src={asset('look-11.webp')} alt="Sohagi Fashion Store Front" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. HOW TO REACH - TRAVEL OPTIONS */}
      <section className="page-wrap section-space !pt-4">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="eyebrow">Travel Guide</span>
          <h2 className="serif text-3xl sm:text-4xl font-bold">How to Reach Us</h2>
          <p className="text-xs text-muted-foreground">Easy access from all points in Purba Medinipur</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border border-border bg-card space-y-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <Bus size={20} />
            </div>
            <h3 className="serif text-2xl font-bold">From Contai Bus Stand</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              We are located just <strong>150 meters (2 mins walk)</strong> from the main Central Bus Stand towards Jalalkhanbarh, right beside Hotel P.K. Palace.
            </p>
          </div>

          <div className="p-6 border border-border bg-card space-y-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <Train size={20} />
            </div>
            <h3 className="serif text-2xl font-bold">From Contai Railway Station</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Take any local Toto or Auto from the station exit towards Central Bus Stand / Jalalkhanbarh. Distance is approx <strong>2.5 km (8-10 minutes)</strong>.
            </p>
          </div>

          <div className="p-6 border border-border bg-card space-y-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
              <Car size={20} />
            </div>
            <h3 className="serif text-2xl font-bold">From Digha / Kolkata Highway</h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Turn into Contai town main road towards the Central Bus Terminus. Two-wheeler & car parking space is available near Hotel P.K. Palace.
            </p>
          </div>
        </div>
      </section>

      {/* 3. STORE DETAILS & CONTACT FORM */}
      <section className="page-wrap section-space border-t border-border">
        <div className="editorial-grid items-start">
          <div className="col-span-12 lg:col-span-5 space-y-6">
            <div>
              <span className="eyebrow">Store Summary</span>
              <h2 className="display-md font-bold leading-tight">Key Store Information</h2>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-card border border-border flex items-start gap-3">
                <MapPin size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-foreground">Exact Address:</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Ward No. 20, Jalalkhanbarh, Beside Hotel P.K. Palace, Near Contai Central Bus Stand, Contai, Purba Medinipur, West Bengal 721401
                  </p>
                </div>
              </div>

              <div className="p-4 bg-card border border-border flex items-start gap-3">
                <Clock size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-foreground">Boutique Timings:</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Open Every Day: 9:30 AM — 9:30 PM (No weekly off)
                  </p>
                </div>
              </div>

              <div className="p-4 bg-card border border-border flex items-start gap-3">
                <Phone size={20} className="text-primary shrink-0 mt-1" />
                <div>
                  <p className="text-xs font-bold text-foreground">Phone & WhatsApp:</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Call: <a href={`tel:${phone}`} className="text-primary font-mono-ui font-bold">{phoneDisplay}</a>
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={getWaUrl("Hello Sohagi Fashion! I am planning to visit your store today. Please share current timing and directions.")}
                target="_blank"
                rel="noopener noreferrer"
                className="button-red w-full justify-center"
              >
                <MessageCircle size={15} /> Message Store Manager on WhatsApp
              </a>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7 bg-card p-6 sm:p-8 border border-border">
            {sent ? (
              <div className="text-center py-8 space-y-3">
                <CheckCircle2 size={40} className="text-green-600 mx-auto" />
                <h3 className="serif text-3xl font-bold">Message Received</h3>
                <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                  Thank you, <strong>{form.name}</strong>! Our team will get back to you shortly. For immediate response, feel free to text us on WhatsApp.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="button-outline text-xs mt-4"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="serif text-2xl font-bold">Send an Inquiry or Feedback</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="eyebrow block mb-1" htmlFor="contact-name">Your Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your full name"
                      className="form-field text-sm"
                    />
                  </div>
                  <div>
                    <label className="eyebrow block mb-1" htmlFor="contact-phone">Phone / WhatsApp</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="Your mobile number"
                      className="form-field text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="eyebrow block mb-1" htmlFor="contact-topic">Topic of Inquiry</label>
                  <select
                    id="contact-topic"
                    value={form.topic}
                    onChange={(e) => setForm({ ...form, topic: e.target.value })}
                    className="form-field text-sm bg-card"
                  >
                    <option value="Store Visit & Trials">Store Visit & Trials</option>
                    <option value="Saree Availability & Pricing">Saree Availability & Pricing</option>
                    <option value="WhatsApp Home Delivery Order">WhatsApp Home Delivery Order</option>
                    <option value="Bridal Trousseau & Bulk Shopping">Bridal Trousseau & Bulk Shopping</option>
                    <option value="Exchange or Size Assistance">Exchange or Size Assistance</option>
                  </select>
                </div>

                <div>
                  <label className="eyebrow block mb-1" htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell us what you are looking for, your preferred colors, or when you plan to visit..."
                    className="form-field text-sm resize-y"
                  />
                </div>

                <button type="submit" className="button-red w-full justify-center">
                  <Send size={15} /> Send Message to Sohagi Fashion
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
