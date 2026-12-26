// Shared data + helpers used by index.html and checkout.html

const products = [
  { id: 1, name: "Air Velocity Pro", brand: "Stride", cat: "running", price: 149, main: "#e50914", accent: "#111", bg: "#ffe0e0", badge: "New" },
  { id: 2, name: "Cloud Runner 3", brand: "Nimbus", cat: "running", price: 129, main: "#3b82f6", accent: "#fff", bg: "#dbeafe" },
  { id: 3, name: "Retro Court 86", brand: "Classic", cat: "lifestyle", price: 99, main: "#f5f5f5", accent: "#16a34a", bg: "#dcfce7", badge: "Bestseller" },
  { id: 4, name: "Sky Dunk High", brand: "Hoop", cat: "basketball", price: 179, main: "#111", accent: "#facc15", bg: "#fef9c3" },
  { id: 5, name: "Urban Glide", brand: "Metro", cat: "lifestyle", price: 89, main: "#a855f7", accent: "#fde68a", bg: "#f3e8ff" },
  { id: 6, name: "Rim Breaker X", brand: "Hoop", cat: "basketball", price: 199, main: "#dc2626", accent: "#fff", bg: "#fee2e2", badge: "Limited" },
  { id: 7, name: "Trail Blaze GTX", brand: "Stride", cat: "running", price: 159, main: "#65a30d", accent: "#111", bg: "#ecfccb" },
  { id: 8, name: "Low Key Canvas", brand: "Classic", cat: "lifestyle", price: 69, main: "#0f766e", accent: "#fff", bg: "#ccfbf1" },
];

// Simple inline SVG sneaker so the site needs no image files
function sneaker(main, accent, sole = "#fff") {
  return `<svg viewBox="0 0 200 100" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 76 Q8 92 26 92 L184 92 Q196 92 196 80 L196 72 L8 72 Z" fill="${sole}" stroke="#ddd" stroke-width="1"/>
    <path d="M8 84 L196 84" stroke="#e6e6e6" stroke-width="2"/>
    <path d="M12 74 L16 44 Q18 34 28 37 L58 46 Q74 26 96 25 L110 25 Q118 40 136 49 L172 57 Q194 62 195 74 Z" fill="${main}"/>
    <path d="M34 66 Q100 72 168 52 Q112 60 46 56 Z" fill="${accent}"/>
    <path d="M60 46 L70 38 M68 50 L78 41 M76 53 L86 44 M84 55 L94 47" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="24" cy="50" r="4" fill="${accent}"/>
  </svg>`;
}

const money = (n) => "$" + n.toFixed(2);
const findProduct = (id) => products.find((p) => p.id == id);

const CART_KEY = "kicks-cart";
const loadCart = () => {
  const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
  // drop any ids that no longer exist
  Object.keys(raw).forEach((id) => { if (!findProduct(id) || raw[id] <= 0) delete raw[id]; });
  return raw;
};
const storeCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));
