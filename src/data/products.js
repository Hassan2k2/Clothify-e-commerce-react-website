import tee from '../assets/tee-shirt-1.jpg';
import denimJacket from '../assets/jackets-1.jpg';
import hoodies from '../assets/hoodies-1.jpg';
import sneaker from '../assets/sneakers-1.jpg';
import cap from '../assets/cap-1.jpg';
import Cap from '../assets/cap-2.jpg';
import Tee from '../assets/tee-shirt-2.jpg';
import DenimJacket from '../assets/denim-jacket-2.jpg';
import Hoodies from '../assets/hoodies-2.jpg';
import Sneaker from '../assets/sneaker-2.jpg';
import { FeaturedPlayList } from '@mui/icons-material';

const products = [
  {
    id: 1,
    title: 'Classic Tee',
    price: 1200,
    category: 'Tops',
    image: tee,
    shortDesc: 'Soft cotton tee perfect for daily wear.',
    longDesc: 'Classic cotton tee made for daily wear. Soft, breathable fabric that keeps you cool. Straight fit that works alone or under jackets.',
    Feature: [
      '100% cotton (soft on skin)',
      'Regular/straight fit',
      'Durable stitching for long-lasting wear',
      'Machine washable for easy care'
    ]
  },
  {
    id: 2,
    title: 'Denim Jacket',
    price: 3500,
    category: 'Outerwear',
    image: denimJacket,
    shortDesc: 'Stylish denim jacket for casual look.',
    longDesc: 'Durable denim jacket with a clean cut and classic wash. Pairs with tees or shirts for a cool look. Built to last with strong stitching.',
    Feature: [
      '100% cotton denim (mid-weight)',
      'Button front, chest pockets',
      'Slightly tailored fit for layering',
      'Machine washable and fade-resistant'
    ]
  },
  {
    id: 3,
    title: 'Hoodie',
    price: 2800,
    category: 'Outerwear',
    image: hoodies,
    shortDesc: 'Warm and cozy hoodie for winter.',
    longDesc: 'Comfortable hoodie made from soft fleece fabric. Features a roomy hood and front kangaroo pocket. Perfect for layering in colder weather.',
    Feature: [
      'Cotton-poly blend fleece (warm, soft)',
      'Drawstring hood + kangaroo pocket',
      'Ribbed cuffs and hem for snug fit',
      'Machine washable and durable'
    ]
  },
  {
    id: 4,
    title: 'Sneakers',
    price: 4200,
    category: 'Shoes',
    image: sneaker,
    shortDesc: 'Lightweight and comfortable sneakers.',
    longDesc: 'Everyday sneakers with cushioned sole and breathable upper. Designed for comfort, from walking to casual outings. Flexible sole for natural movement.',
    Feature: [
      'Lightweight mesh upper (breathable)',
      'Cushioned insole for all-day comfort',
      'Durable rubber outsole with good grip',
      'Available in multiple colors'
    ]
  },
  {
    id: 5,
    title: 'Cap',
    price: 700,
    category: 'Accessories',
    image: cap,
    shortDesc: 'Classic embroidered cap.',
    longDesc: 'Timeless embroidered cap made from durable cotton twill. Features an adjustable strap for a comfortable fit. Perfect for casual outings and sun protection.',
    Feature: [
      '100% cotton twill (durable)',
      'Adjustable strap for custom fit',
      'Embroidered logo for style',
      'One size fits most'
    ]
  },
  {
    id: 6,
    title: 'Cap',
    price: 700,
    category: 'Accessories',
    image: Cap,
    shortDesc: 'Classic embroidered cap.',
    longDesc: 'Timeless embroidered cap made from durable cotton twill. Features an adjustable strap for a comfortable fit. Perfect for casual outings and sun protection.',
    Feature: [
      '100% cotton twill (durable)',
      'Adjustable strap for custom fit',
      'Embroidered logo for style',
      'One size fits most'
    ]
  },
  {
    id: 7,
    title: 'Classic Tee',
    price: 1200,
    category: 'Tops',
    image: Tee,
    shortDesc: 'Soft cotton tee perfect for daily wear.',
    longDesc: 'Classic cotton tee made for daily wear. Soft, breathable fabric that keeps you cool. Straight fit that works alone or under jackets.',
    Feature: [
      '100% cotton (soft on skin)',
      'Regular/straight fit',
      'Durable stitching for long-lasting wear',
      'Machine washable for easy care'
    ]
  },
  {
    id: 8,
    title: 'Denim Jacket',
    price: 3500,
    category: 'Outerwear',
    image: DenimJacket,
    shortDesc: 'Stylish denim jacket for casual look.',
    longDesc: 'Durable denim jacket with a clean cut and classic wash. Pairs with tees or shirts for a cool look. Built to last with strong stitching.',
    Feature: [
      '100% cotton denim (mid-weight)',
      'Button front, chest pockets',
      'Slightly tailored fit for layering',
      'Machine washable and fade-resistant'
    ]
  },
  {
    id: 9,
    title: 'Hoodie',
    price: 2800,
    category: 'Outerwear',
    image: Hoodies,
    shortDesc: 'Warm and cozy hoodie for winter.',
    longDesc: 'Comfortable hoodie made from soft fleece fabric. Features a roomy hood and front kangaroo pocket. Perfect for layering in colder weather.',
    Feature: [
      'Cotton-poly blend fleece (warm, soft)',
      'Drawstring hood + kangaroo pocket',
      'Ribbed cuffs and hem for snug fit',
      'Machine washable and durable'
    ]
  },
  {
    id: 10,
    title: 'Sneakers',
    price: 4200,
    category: 'Shoes',
    image: Sneaker,
    shortDesc: 'Lightweight and comfortable sneakers.',
    longDesc: 'Everyday sneakers with cushioned sole and breathable upper. Designed for comfort, from walking to casual outings. Flexible sole for natural movement.',
    Feature: [
      'Lightweight mesh upper (breathable)',
      'Cushioned insole for all-day comfort',
      'Durable rubber outsole with good grip',
      'Available in multiple colors'
    ]
  },
    {
    id: 11,
    title: 'Cargo Pants',
    price: 3100,
    category: 'Bottoms',
    image: denimJacket,
    shortDesc: 'Relaxed fit cargo pants for streetwear vibes.',
    longDesc: 'Durable cotton pants with adjustable cuffs and multiple utility pockets. Perfect for streetwear outfits.',
    Feature: [
      '100% cotton twill',
      'Adjustable ankle drawcords',
      'Six-pocket design',
      'Machine washable',
    ],
  },
  {
    id: 12,
    title: 'Graphic Tee',
    price: 1600,
    category: 'Tops',
    image: tee,
    shortDesc: 'Bold printed tee for a street statement.',
    longDesc: 'Soft cotton graphic tee with a relaxed fit. Perfect for everyday use with jeans or joggers.',
    Feature: [
      'Premium cotton fabric',
      'High-quality graphic print',
      'Relaxed fit',
      'Machine washable',
    ],
  },
  {
    id: 13,
    title: 'Leather Jacket',
    price: 6200,
    category: 'Outerwear',
    image: DenimJacket,
    shortDesc: 'Classic leather jacket for edgy look.',
    longDesc: 'Stylish PU leather jacket with smooth zippers and modern cut. Adds an urban touch to any outfit.',
    Feature: [
      'Faux leather finish',
      'Comfortable inner lining',
      'Zippered pockets',
      'Regular fit',
    ],
  },
  {
    id: 14,
    title: 'Joggers',
    price: 2700,
    category: 'Bottoms',
    image: Hoodies,
    shortDesc: 'Soft and cozy cotton joggers.',
    longDesc: 'Comfortable joggers made for lounging or streetwear. Elastic waistband and tapered ankles for a modern look.',
    Feature: [
      'Soft cotton-poly blend',
      'Elastic waistband',
      'Tapered fit',
      'Machine washable',
    ],
  },
  {
    id: 15,
    title: 'Bucket Hat',
    price: 900,
    category: 'Accessories',
    image: Cap,
    shortDesc: 'Trendy bucket hat for sun protection.',
    longDesc: 'Stylish and versatile cotton bucket hat with embroidered logo. Great for festivals and casual outings.',
    Feature: [
      '100% cotton',
      'Breathable design',
      'Unisex fit',
      'Foldable and lightweight',
    ],
  },
  {
    id: 16,
    title: 'Varsity Jacket',
    price: 5200,
    category: 'Outerwear',
    image: denimJacket,
    shortDesc: 'Retro varsity jacket with bold patches.',
    longDesc: 'Classic varsity jacket featuring contrast sleeves and ribbed trims. A perfect mix of vintage and modern fashion.',
    Feature: [
      'Wool-blend body',
      'Leather-look sleeves',
      'Snap button closure',
      'Inner soft lining',
    ],
  },
  {
    id: 17,
    title: 'Slip-On Sneakers',
    price: 3900,
    category: 'Shoes',
    image: sneaker,
    shortDesc: 'Effortless comfort slip-on sneakers.',
    longDesc: 'Easy to wear and lightweight sneakers for daily comfort. Great grip and cushioned sole.',
    Feature: [
      'Slip-on design',
      'Cushioned insole',
      'Durable sole',
      'Flexible fit',
    ],
  },
  {
    id: 18,
    title: 'Oversized Hoodie',
    price: 3200,
    category: 'Outerwear',
    image: hoodies,
    shortDesc: 'Trendy oversized hoodie for comfort.',
    longDesc: 'Unisex oversized fit with premium fleece fabric. Keeps you warm and stylish throughout the season.',
    Feature: [
      'Soft fleece material',
      'Dropped shoulder design',
      'Adjustable hood',
      'Machine washable',
    ],
  },
];


export default products;
