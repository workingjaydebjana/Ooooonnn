import { useState } from 'react';
import { Gift, Copy, Check, Sparkles, MessageCircle } from 'lucide-react';
import { getWaUrl } from '@/data/fashionData';

export function CouponScratcher() {
  const [name, setName] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [generatedCode, setGeneratedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      const code = `SOHAGI-VIP-${Math.floor(1000 + Math.random() * 9000)}`;
      setGeneratedCode(code);
    }
  };

  const handleCopy = () => {
    if (generatedCode) {
      navigator.clipboard?.writeText(generatedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  return (
    <div className="red-panel p-6 sm:p-12 my-12 border border-primary/40 relative overflow-hidden">
      <div className="editorial-grid items-center relative z-10">
        <div className="col-span-12 lg:col-span-6 space-y-4">
          <span className="tag-pill bg-white/20 text-white border border-white/30">
            <Gift size={12} /> Exclusive In-Store & WhatsApp Voucher
          </span>
          <h3 className="serif text-3xl sm:text-5xl font-bold leading-tight">
            Claim Your ₹200 Welcome Gift Voucher
          </h3>
          <p className="text-base font-semibold text-white/95">
            Sohagi Fashion VIP Club: Receive an instant discount voucher for your next order!
          </p>
          <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-lg">
            Valid on any purchase of Saree, Kurti set or Western Wear at our Contai boutique or on WhatsApp home delivery orders across West Bengal.
          </p>
        </div>

        <div className="col-span-12 lg:col-span-5 lg:col-start-8 bg-background text-foreground p-6 sm:p-8 border border-border shadow-xl">
          {!generatedCode ? (
            <form onSubmit={handleGenerate} className="space-y-4">
              <h4 className="serif text-2xl font-bold">Generate Your VIP Code</h4>
              <p className="text-xs text-muted-foreground">
                Enter your details to instantly unlock your discount code.
              </p>
              <div>
                <label className="eyebrow block mb-1" htmlFor="vip-name">Your Name</label>
                <input
                  id="vip-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priyadarshini Jana"
                  className="form-field text-sm"
                />
              </div>
              <div>
                <label className="eyebrow block mb-1" htmlFor="vip-phone">WhatsApp Number (Optional)</label>
                <input
                  id="vip-phone"
                  type="tel"
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value)}
                  placeholder="e.g. 9883211039"
                  className="form-field text-sm"
                />
              </div>
              <button type="submit" className="button-red w-full justify-center">
                <Sparkles size={15} /> Unlock ₹200 Voucher Code
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-2">
              <span className="tag-pill tag-gold mx-auto">Voucher Active</span>
              <p className="serif text-3xl font-bold text-primary tracking-wider border-2 border-dashed border-primary/40 py-3 bg-primary/5">
                {generatedCode}
              </p>
              <p className="text-xs text-muted-foreground">
                Congratulations, <strong>{name}</strong>! Show this code at our Contai store billing counter or send via WhatsApp for ₹200 instant off on orders above ₹1,499.
              </p>
              <div className="flex flex-col sm:flex-row gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="button-outline flex-1 justify-center text-xs"
                >
                  {copied ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                  {copied ? 'Copied!' : 'Copy Code'}
                </button>
                <a
                  href={getWaUrl(`Hello Sohagi Fashion! My name is ${name} and I have claimed VIP voucher code "${generatedCode}". Please show me your new arrivals!`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-red flex-1 justify-center text-xs"
                >
                  <MessageCircle size={14} /> Redeem on WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
