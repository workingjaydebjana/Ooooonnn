export const phone = '+919883211039';
export const phoneDisplay = '+91 98832 11039';
export const mapUrl = 'https://www.google.com/maps/search/?api=1&query=Sohagi+Fashion+Contai+West+Bengal';
export const waBaseUrl = `https://wa.me/${phone.replace('+', '')}`;
export const getWaUrl = (text: string) => `${waBaseUrl}?text=${encodeURIComponent(text)}`;
export const defaultWaUrl = getWaUrl("Hello Sohagi Fashion, I'd like to know about your latest collections and store timings in Contai.");

export const asset = (name: string) => `/assets/${name}`;

export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  category: 'sarees' | 'kurtis' | 'western' | 'festive' | 'daily' | 'new-in';
  priceEstimate: string;
  tag: string;
  fabric: string;
  color: string;
  description: string;
  image: string;
  occasion: string[];
}

export const allProducts: ProductItem[] = [
  {
    id: 'saree-01',
    name: 'Zari Border Rich Jamdani Weave',
    subtitle: 'Classic Crimson & Antique Gold Jamdani',
    category: 'sarees',
    priceEstimate: '₹1,850 – ₹3,400',
    tag: 'Bestseller',
    fabric: 'Fine Cotton Silk with Zari Pallu',
    color: 'Crimson & Antique Gold',
    description: 'Lightweight festive drape with timeless floral motif work, perfect for puja evenings & celebrations.',
    image: 'look-12.webp',
    occasion: ['Festive', 'Puja', 'Wedding Guest', 'Party']
  },
  {
    id: 'saree-02',
    name: 'Pure Tussar Silk Pastel Floral',
    subtitle: 'Hand-block Printed Tussar Silk',
    category: 'sarees',
    priceEstimate: '₹2,200 – ₹4,500',
    tag: 'Handcrafted',
    fabric: 'Matka Tussar Silk',
    color: 'Ivory & Peach Rose',
    description: 'Sophisticated texture with delicate hand-block floral motifs, suitable for morning ceremonies & gifting.',
    image: 'look-01.jpg',
    occasion: ['Morning Event', 'Festive', 'Gifting']
  },
  {
    id: 'saree-03',
    name: 'Royal Kanjivaram Finish Brocade',
    subtitle: 'Deep Wine Brocade with Golden Zari',
    category: 'sarees',
    priceEstimate: '₹3,500 – ₹7,200',
    tag: 'Bridal Edit',
    fabric: 'Art Silk Brocade',
    color: 'Deep Wine Red & Gold',
    description: 'Grand embossed zari border and lustrous body for weddings, sangeet, and reception parties.',
    image: 'look-09.jpg',
    occasion: ['Wedding Guest', 'Reception', 'Bridal Trousseau']
  },
  {
    id: 'saree-04',
    name: 'Summer Linen Cotton Breathable Drape',
    subtitle: 'Lightweight Everyday Linen Saree',
    category: 'sarees',
    priceEstimate: '₹1,200 – ₹2,100',
    tag: 'Daily Luxury',
    fabric: 'Organic Linen Blend',
    color: 'Mustard & Sage Leaf',
    description: 'Ultra-soft, sweat-wicking everyday elegance for office, school teachers, and casual outings.',
    image: 'look-05.jpg',
    occasion: ['Daily Wear', 'Office', 'Casual']
  },
  {
    id: 'kurti-01',
    name: 'Alia Cut Anarkali Embroidered Kurta Set',
    subtitle: 'Flared Kurti with Pant & Dupatta',
    category: 'kurtis',
    priceEstimate: '₹1,450 – ₹2,800',
    tag: 'Trending Now',
    fabric: 'Mulmul Cotton with Zari Yoke',
    color: 'Teal Peacock & Coral',
    description: 'Flattering high-waist flared cut with pants and digital organza dupatta.',
    image: 'look-06.jpg',
    occasion: ['Festive', 'Family Dinner', 'Puja']
  },
  {
    id: 'kurti-02',
    name: 'Nayra Cut Side Slit Floral Co-ord',
    subtitle: 'Side Slit Tunic & Palazzo Set',
    category: 'kurtis',
    priceEstimate: '₹1,250 – ₹2,400',
    tag: 'Fast Selling',
    fabric: 'Rayon Flex Twill',
    color: 'Dusty Rose & Wine',
    description: 'Contemporary side slit with mirror accent and comfortable wide-leg bottoms.',
    image: 'look-07.jpg',
    occasion: ['College', 'Festive', 'Outing']
  },
  {
    id: 'kurti-03',
    name: 'Straight Office Wear Cotton Tunic',
    subtitle: 'Pocketed Everyday Work Tunic',
    category: 'kurtis',
    priceEstimate: '₹650 – ₹1,200',
    tag: 'Everyday Essential',
    fabric: '100% Breathable Khadi Cotton',
    color: 'Indigo Blue & White',
    description: 'Minimalist pocketed silhouette with button placket, durable for everyday wash.',
    image: 'look-02.jpg',
    occasion: ['Daily Wear', 'Office', 'College']
  },
  {
    id: 'kurti-04',
    name: 'Festive Velvet Yoke Long Kurti',
    subtitle: 'Embroidered Velvet Neckline Kurti',
    category: 'kurtis',
    priceEstimate: '₹1,800 – ₹3,200',
    tag: 'Winter & Festive',
    fabric: 'Silk Chanderi with Velvet Accent',
    color: 'Midnight Navy & Gold',
    description: 'Intricate zardozi collar for cool evenings, family engagements and gatherings.',
    image: 'look-03.jpg',
    occasion: ['Festive', 'Evening Party']
  },
  {
    id: 'western-01',
    name: 'Tiered Floral Chiffon Maxi Dress',
    subtitle: 'Romantic Longline Summer Maxi',
    category: 'western',
    priceEstimate: '₹1,350 – ₹2,600',
    tag: 'Vacation & Brunch',
    fabric: 'Georgette Chiffon with Lining',
    color: 'Lavender Bloom',
    description: 'Flowing romantic silhouette with cinched waist, ideal for cafe outings, beach trips & birthdays.',
    image: 'look-08.webp',
    occasion: ['Party', 'Casual', 'Vacation']
  },
  {
    id: 'western-02',
    name: 'Satin Wrap Collar Midi Dress',
    subtitle: 'Cocktail Satin Wrap Dress',
    category: 'western',
    priceEstimate: '₹1,600 – ₹2,900',
    tag: 'Glamour Edit',
    fabric: 'Heavy Crepe Satin',
    color: 'Emerald Green',
    description: 'Sleek draped bodice with adjustable belt for evening events and cocktail parties.',
    image: 'look-10.webp',
    occasion: ['Evening Party', 'Date Night']
  },
  {
    id: 'western-03',
    name: 'Chic Button-Down Tunic & Trousers Set',
    subtitle: 'Minimalist Smart Casual Co-ord',
    category: 'western',
    priceEstimate: '₹1,400 – ₹2,300',
    tag: 'Smart Casual',
    fabric: 'Textured Linen Blend',
    color: 'Sand Beige',
    description: 'Sharp minimalist tailoring designed for modern women on the move.',
    image: 'look-04.jpg',
    occasion: ['Office', 'Casual Outing']
  },
  {
    id: 'festive-01',
    name: 'Haldi & Mehendi Special Sunny Anarkali',
    subtitle: 'Gota Patti Festive Anarkali Gown',
    category: 'festive',
    priceEstimate: '₹2,400 – ₹4,800',
    tag: 'Wedding Season',
    fabric: 'Georgette with Gota Patti',
    color: 'Marigold Yellow',
    description: 'Bright celebratory drape with heavy border dupatta for pre-wedding rituals.',
    image: 'look-05.jpg',
    occasion: ['Haldi', 'Mehendi', 'Wedding Guest']
  },
  {
    id: 'festive-02',
    name: 'Organza Mirror Work Party Gown Saree',
    subtitle: 'Blush Shimmer Mirror Work Organza',
    category: 'festive',
    priceEstimate: '₹2,800 – ₹5,500',
    tag: 'Showstopper',
    fabric: 'Glass Organza with Hand Mirror Work',
    color: 'Blush Pink & Silver',
    description: 'Glistening light-catching embroidery that turns heads at every reception.',
    image: 'look-11.webp',
    occasion: ['Sangeet', 'Reception', 'Puja Nights']
  }
];

export const fabricsGuide = [
  {
    name: 'Mulberry & Tussar Silk',
    origin: 'Handcrafted Heritage',
    season: 'All Seasons / Special Occasions',
    feel: 'Rich natural lustre, structured drape, royal feel',
    care: 'Dry clean recommended, store in cotton saree cover'
  },
  {
    name: 'Bengal Tant & Mulmul Cotton',
    origin: 'Traditional Artisan Weaves',
    season: 'Summer & Daily Wear',
    feel: 'Feather-light, breathable, skin-friendly in coastal humid weather',
    care: 'Mild handwash in cold water, shade dry, steam iron'
  },
  {
    name: 'Fine Glass Organza & Tissue',
    origin: 'Contemporary Weave',
    season: 'Festive & Evening',
    feel: 'Crisp, sheer elegance, modern silhouette, glistening texture',
    care: 'Gentle roll storage, dry clean only'
  },
  {
    name: 'Chanderi & Modal Twill',
    origin: 'Heritage Silk-Cotton Blend',
    season: 'Festive Daywear & Formal',
    feel: 'Silky softness with subtle gold sheen, crease-resistant',
    care: 'Gentle handwash with liquid detergent'
  }
];

export const drapeStyles = [
  {
    id: 'atpoure',
    title: 'Traditional Bengal Atpoure Drape',
    subtitle: 'Classic Heritage & Festive Special',
    desc: 'The iconic Bengal fold with the pallu draped gracefully over both shoulders, creating a commanding and regal silhouette.',
    bestFor: 'Durga Puja Celebrations, Morning Rituals, Family Housewarmings',
    tip: 'Pair with red-bordered Garad, Jamdani, or Gorod Silk with classic traditional earrings.'
  },
  {
    id: 'nivi',
    title: 'Classic Nivi Drape',
    subtitle: 'All-Occasion Universal Grace',
    desc: 'The timeless pleating at the navel with a neat pinned or floating pallu over the left shoulder.',
    bestFor: 'Office meetings, school events, wedding receptions, festive lunches',
    tip: 'Pin the shoulder pleats 2 inches behind the shoulder seam for a clean, streamlined fall.'
  },
  {
    id: 'belted',
    title: 'Modern Belted Fusion Drape',
    subtitle: 'Contemporary Chic for Parties',
    desc: 'A structured Nivi drape cinched at the waist with an embroidered waistbelt or slim metallic accessory.',
    bestFor: 'Cocktail sangeet, farewell parties, evening festive dinners',
    tip: 'Works magic with lighter fabrics like Organza, Georgette, and Tissue silk.'
  },
  {
    id: 'dhoti',
    title: 'Dhoti Pant Saree Style',
    subtitle: 'Youthful & Comfortable Movement',
    desc: 'Pleats tucked between the legs creating chic pleated dhoti legs with a flowing pallu.',
    bestFor: 'Mehendi sangeet dance performances & modern celebration nights',
    tip: 'Pair with an embellished crop top or mirror-work jacket blouse.'
  }
];

export const customerReviews = [
  {
    id: 'rev-1',
    name: 'Debjani Mukherjee',
    location: 'Contai Main Town',
    stars: 5,
    date: 'Verified Google Review',
    itemBought: 'Zari Jamdani & Anarkali Set',
    review: 'Shopping at Sohagi Fashion was a wonderful experience. The saree collection is stunning and the pricing is very reasonable. The staff hospitality makes you feel right at home.'
  },
  {
    id: 'rev-2',
    name: 'Payel Bhowmik',
    location: 'Jalalkhanbarh, Contai',
    stars: 5,
    date: 'Google 5-Star Review',
    itemBought: 'Alia Cut Kurti Co-ord',
    review: 'The best women’s fashion boutique near Contai Central Bus Stand! They helped me find the perfect outfit for my sister’s haldi ceremony in under 15 minutes.'
  },
  {
    id: 'rev-3',
    name: 'Sarmistha Samanta',
    location: 'Digha / Ramnagar',
    stars: 5,
    date: 'Social Media Customer Love',
    itemBought: 'Pure Tussar Silk Saree',
    review: 'I traveled from Digha just to visit Sohagi Fashion after seeing their collection. The fabric quality and exact color shades are superior to big city malls.'
  },
  {
    id: 'rev-4',
    name: 'Mousumi Das',
    location: 'Egra, Purba Medinipur',
    stars: 5,
    date: 'In-Store Feedback',
    itemBought: 'Office Cotton Kurti Collection',
    review: 'Daily wear cotton kurtis are extremely comfortable for school & office. They did not bleed colour after washing and stayed super soft.'
  },
  {
    id: 'rev-5',
    name: 'Ananya Jana',
    location: 'Tamluk',
    stars: 5,
    date: 'WhatsApp Delivery Customer',
    itemBought: 'Organza Mirror Work Saree',
    review: 'I ordered via WhatsApp from Tamluk. Got doorstep delivery within 2 days with beautiful packaging. A 100% reliable and trustworthy boutique.'
  },
  {
    id: 'rev-6',
    name: 'Priyanka Sen',
    location: 'Contai',
    stars: 5,
    date: 'Local Verified Review',
    itemBought: 'Tiered Western Maxi Dress',
    review: 'Contai needed a modern boutique like this for so long. Great collection of both ethnic sarees and western dresses with zero compromise on quality!'
  }
];

export const storeFaqs = [
  {
    category: 'Store & Timings',
    question: 'Where in Contai is the boutique located and what are the hours?',
    answer: 'We are located right next to Contai Central Bus Stand, beside Hotel P.K. Palace (Ward No. 20, Jalalkhanbarh, Contai, WB 721401). We are open every day from 9:30 AM to 9:30 PM.'
  },
  {
    category: 'Store & Timings',
    question: 'How do I reach the store from Contai Bus Stand or Railway Station?',
    answer: 'From Contai Central Bus Stand, we are just a 2-minute leisurely walk towards Jalalkhanbarh. From Contai Railway Station, any local auto or Toto takes 7-10 minutes.'
  },
  {
    category: 'Shopping & Delivery',
    question: 'Can I purchase sarees or kurtis online for home delivery?',
    answer: 'Yes! Simply message our WhatsApp number (+91 98832 11039) with the photo or style name. We share high-definition photos or jump on a video call, then ship with Cash-on-Delivery or UPI across Contai, Digha, Midnapore, and West Bengal.'
  },
  {
    category: 'Shopping & Delivery',
    question: 'Can I do Video Call Shopping on WhatsApp?',
    answer: 'Absolutely! Send us a WhatsApp text requesting a video call shopping slot. Our stylist will show you the exact sarees, drape fall, border details, and blouse pieces in real-time.'
  },
  {
    category: 'Sizing & Quality',
    question: 'What sizes are available in kurtis and western wear?',
    answer: 'Our kurtis and western collections carry sizes from XS to 4XL. We have comfortable trial rooms in-store and provide basic fitting alteration support.'
  },
  {
    category: 'Offers & Discounts',
    question: 'Are there special packages for wedding or bulk shopping?',
    answer: 'Yes! For bridal trousseaus, family weddings, and festive group shopping, we offer special tier discounts, complimentary gift packaging, and personal styling support.'
  },
  {
    category: 'Payment & Exchange',
    question: 'What payment modes are accepted and what is the exchange policy?',
    answer: 'We accept Cash, UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, and Net Banking. Unworn items with original tags can be exchanged within 7 days in-store.'
  }
];
