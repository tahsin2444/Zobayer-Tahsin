
import { Category, Product, Review } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'অর্গানিক সুন্দরবনের মধু',
    category: Category.HONEY,
    price: 450,
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80&w=800',
    description: 'সুন্দরবনের বুনো মৌচাক থেকে সংগৃহীত ১০০% খাঁটি প্রাকৃতিক মধু। কোনো রাসায়নিক মুক্ত এবং প্রক্রিয়াজাত না করা।',
    stock: 25,
    variations: [
      { label: '২৫০ গ্রাম', price: 450 },
      { label: '৫০০ গ্রাম', price: 850 },
      { label: '১ কেজি', price: 1600 }
    ]
  },
  {
    id: '2',
    name: 'প্রিমিয়াম কালিজিরা চাল',
    category: Category.RICE,
    price: 180,
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=800',
    description: 'বাংলাদেশের উর্বর মাটিতে জৈব পদ্ধতিতে চাষ করা সুগন্ধি কালিজিরা চাল। পোলাও বা বিরিয়ানির জন্য সেরা।',
    stock: 100,
    variations: [
      { label: '১ কেজি', price: 180 },
      { label: '৫ কেজি', price: 850 },
      { label: '১০ কেজি', price: 1650 }
    ]
  },
  {
    id: '3',
    name: 'তাজা অর্গানিক আম',
    category: Category.FRUITS,
    price: 220,
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80&w=800',
    description: 'কার্বাইড মুক্ত, প্রাকৃতিকভাবে পাকানো রাজশাহীর সুস্বাদু আম। মিষ্টি, রসালো এবং পুষ্টিগুণে ভরপুর।',
    stock: 15,
    variations: [
      { label: '১ কেজি', price: 220 },
      { label: '৫ কেজি', price: 1000 }
    ]
  },
  {
    id: '4',
    name: 'প্রাকৃতিক হলুদের গুঁড়া',
    category: Category.SPICES,
    price: 120,
    image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800',
    description: 'বাড়িতে তৈরি খাঁটি হলুদের গুঁড়া। কোনো কৃত্রিম রং নেই এবং কারকিউমিন সমৃদ্ধ।',
    stock: 50,
    variations: [
      { label: '১০০ গ্রাম', price: 65 },
      { label: '২০০ গ্রাম', price: 120 },
      { label: '৫০০ গ্রাম', price: 280 }
    ]
  },
  {
    id: '5',
    name: 'অর্গানিক কাঁচা মরিচ',
    category: Category.VEGETABLES,
    price: 30,
    image: 'https://images.unsplash.com/photo-1590779033100-9f60705a013d?auto=format&fit=crop&q=80&w=800',
    description: 'কীটনাশক মুক্ত আমাদের নিজস্ব খামার থেকে সরাসরি সংগৃহীত তাজা কাঁচা মরিচ।',
    stock: 40,
    variations: [
      { label: '২৫০ গ্রাম', price: 30 },
      { label: '৫০০ গ্রাম', price: 55 },
      { label: '১ কেজি', price: 100 }
    ]
  },
  {
    id: '6',
    name: 'খাঁটি দেশি ঘি',
    category: Category.DAIRY,
    price: 650,
    image: 'https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&q=80&w=800',
    description: 'অর্গানিক গরুর দুধ থেকে তৈরি ঐতিহ্যবাহী গাওয়া ঘি। দারুণ সুগন্ধ এবং আসল স্বাদ।',
    stock: 12,
    variations: [
      { label: '২৫০ গ্রাম', price: 650 },
      { label: '৫০০ গ্রাম', price: 1250 },
      { label: '১ কেজি', price: 2400 }
    ]
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    userName: 'আহমেদ হোসেন',
    rating: 5,
    comment: 'মধুটি একেবারে খাঁটি। অবশেষে ঢাকায় অর্গানিক খাবারের একটি নির্ভরযোগ্য উৎস খুঁজে পেলাম।',
    date: '১২ অক্টোবর, ২০২৩'
  },
  {
    id: 'r2',
    userName: 'সুমাইয়া আক্তার',
    rating: 4,
    comment: 'চাল এবং মসলার মান খুব ভালো। প্যাকেজিংটিও পরিবেশবান্ধব ছিল। অবশ্যই সুপারিশ করছি!',
    date: '০৫ নভেম্বর, ২০২৩'
  },
  {
    id: 'r3',
    userName: 'করিম উল্লাহ',
    rating: 5,
    comment: 'একদম তাজা সবজি সময়মতো ডেলিভারি পেয়েছি। কোনো রাসায়নিক নেই, স্বাদেও পার্থক্য বোঝা যায়।',
    date: '০১ ডিসেম্বর, ২০২৩'
  }
];
