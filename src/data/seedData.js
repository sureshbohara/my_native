// src/data/seedData.js

export const banner = [
  {
    id: 1,
    image: "https://static.vecteezy.com/system/resources/previews/004/591/189/non_2x/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-free-vector.jpg",
  },
  {
    id: 2,
    image: "https://static.vecteezy.com/system/resources/previews/006/633/040/non_2x/online-shopping-spring-on-phone-flower-pink-big-sale-banner-marketing-poster-fashion-vector.jpg",
  },
];

export const categories = [
  { name: "Milk, Curd & Paneer", image: "https://res.cloudinary.com/dponzgerb/image/upload/v1723444869/category/cq7m7yxuttemyb4tkidp.png" },
  { name: "Pharma & Wellness", image: "https://res.cloudinary.com/dponzgerb/image/upload/v1723444870/category/n438dcddfgrhyq9mck3z.png" },
  { name: "Vegetables & Fruits", image: "https://res.cloudinary.com/dponzgerb/image/upload/v1723444869/category/uic8gcnbzknosdvva13o.png" },
  { name: "Munchies", image: "https://res.cloudinary.com/dponzgerb/image/upload/v1723444869/category/vyakccm3axdyt8yei8wc.png" },
  { name: "Home & Office", image: "https://res.cloudinary.com/dponzgerb/image/upload/v1723444869/category/diucqrlsuqympqtwdkip.png" },
  { name: "Baby Care", image: "https://res.cloudinary.com/dponzgerb/image/upload/v1723444870/category/f6er254kgnmymlbguddd.png" },
  { name: "Beverages", image: "https://img.lazcdn.com/us/domino/9d3cc184-7315-4a7e-af9c-4cfc0ec92c35_NP-150-150.png_200x200q80.png_.webp" },
  { name: "Snacks & Foods", image: "https://img.lazcdn.com/us/domino/121d7769-3f46-45e1-96ff-44681f722c35_NP-150-150.png_200x200q80.png_.webp" },
];

export const products = [
  { id: 1, name: "Amul Gold Cream Milk", image: "https://m.media-amazon.com/images/I/812816L+HkL._AC_UL640_QL65_.jpg", price: 34, old_price: 38, quantity: "500 ml", category: "Milk, Curd & Paneer", rating: 4.5, reviews: 120 },
  { id: 2, name: "BranO Plus Brown Bread", image: "https://m.media-amazon.com/images/I/71dpKUWhfmL._AC_UL640_QL65_.jpg", price: 35, old_price: 38, quantity: "300 g", category: "Milk, Curd & Paneer", rating: 4.2, reviews: 80 },
  { id: 3, name: "Nestle Milkmaid", image: "https://m.media-amazon.com/images/I/71tikpIQnbL._AC_UL640_QL65_.jpg", price: 380, old_price: 400, quantity: "348 g", category: "Milk, Curd & Paneer", rating: 4.7, reviews: 150 },
  { id: 4, name: "Lay's India's Magic Masala Potato Chips", image: "https://m.media-amazon.com/images/I/71+bz5i4SDL._AC_UL640_QL65_.jpg", price: 16, old_price: 20, quantity: "48 g", category: "Munchies", rating: 4.1, reviews: 200 },
  { id: 5, name: "Fresh Tomatoes", image: "https://m.media-amazon.com/images/I/91zO47S4cJL._AC_UL640_QL65_.jpg", price: 50, old_price: 60, quantity: "1 kg", category: "Vegetables & Fruits", rating: 4.6, reviews: 95 },
  { id: 6, name: "Durex Condoms", image: "https://m.media-amazon.com/images/I/71X8N3S6HSL._AC_UL640_QL65_.jpg", price: 200, old_price: 220, quantity: "10 units", category: "Pharma & Wellness", rating: 4.3, reviews: 60 },
];

export const offerProducts = [
  { id: 1, name: "Amul Gold Cream Milk", image: "https://m.media-amazon.com/images/I/812816L+HkL._AC_UL640_QL65_.jpg", price: 34, old_price: 38, quantity: "500 ml", category: "Milk, Curd & Paneer", rating: 4.5, reviews: 120 },
  { id: 2, name: "Lay's India's Magic Masala Potato Chips", image: "https://m.media-amazon.com/images/I/71+bz5i4SDL._AC_UL640_QL65_.jpg", price: 16, old_price: 20, quantity: "48 g", category: "Munchies", rating: 4.1, reviews: 200 },
  { id: 3, name: "Fresh Tomatoes", image: "https://m.media-amazon.com/images/I/91zO47S4cJL._AC_UL640_QL65_.jpg", price: 50, old_price: 60, quantity: "1 kg", category: "Vegetables & Fruits", rating: 4.6, reviews: 95 },
  { id: 4, name: "BranO Plus Brown Bread", image: "https://m.media-amazon.com/images/I/71dpKUWhfmL._AC_UL640_QL65_.jpg", price: 35, old_price: 38, quantity: "300 g", category: "Milk, Curd & Paneer", rating: 4.2, reviews: 80 },
  { id: 5, name: "Durex Condoms", image: "https://m.media-amazon.com/images/I/71X8N3S6HSL._AC_UL640_QL65_.jpg", price: 200, old_price: 220, quantity: "10 units", category: "Pharma & Wellness", rating: 4.3, reviews: 60 },
  { id: 6, name: "Lay's India's Magic Masala Potato Chips", image: "https://m.media-amazon.com/images/I/71+bz5i4SDL._AC_UL640_QL65_.jpg", price: 16, old_price: 20, quantity: "48 g", category: "Munchies", rating: 4.1, reviews: 200 },
];

export const services = [
  { id: '1', icon: 'truck-fast', title: 'Fast Delivery', description: 'Next-day delivery for orders before 5 PM.' },
  { id: '2', icon: 'cash', title: 'Cash on Delivery', description: 'Pay at your doorstep with easy COD.' },
  { id: '3', icon: 'headset', title: 'Online Support', description: '24/7 customer support for all inquiries.' },
  { id: '4', icon: 'clock-check-outline', title: 'Same-Day Delivery', description: 'Same-day delivery for orders before noon.' },
];
