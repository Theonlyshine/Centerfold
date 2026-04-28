import { useState, useEffect, useRef } from "react";

// ── GLOBAL STYLES ─────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Jost:wght@200;300;400;500;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --black: #0a0a0a;
      --white: #f5f4f0;
      --gray-light: #e8e7e3;
      --gray-mid: #c2c0bb;
      --gray-dark: #6b6963;
      --accent: #1a1a1a;
      --serif: 'Playfair Display', serif;
      --sans: 'Jost', sans-serif;
      --italic: 'Cormorant Garamond', serif;
    }

    html { scroll-behavior: smooth; }

    body {
      font-family: var(--sans);
      background: var(--white);
      color: var(--black);
      overflow-x: hidden;
    }

    ::selection { background: var(--black); color: var(--white); }

    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: var(--white); }
    ::-webkit-scrollbar-thumb { background: var(--black); }

    button { cursor: pointer; border: none; background: none; font-family: var(--sans); }
    a { text-decoration: none; color: inherit; }
    input, textarea, select {
      font-family: var(--sans);
      outline: none;
      border: none;
    }

    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes slideLeft {
      from { transform: translateX(100%); }
      to   { transform: translateX(0); }
    }
    @keyframes marquee {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }
    @keyframes spin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }

    .fade-up { animation: fadeUp 0.7s ease forwards; }
    .fade-in { animation: fadeIn 0.5s ease forwards; }

    .page-enter { animation: fadeUp 0.5s ease forwards; }
  `}</style>
);

// ── MOCK DATA ──────────────────────────────────────────────────────────────────
const PRODUCTS = [
  { id: 1, name: "The Sovereign Wig", category: "wigs", price: 85000, originalPrice: null, tag: "Bestseller", description: "Full lace, 26 inches, 180% density. Pre-bleached knots, baby hairs laid. This is the one they ask about.", colors: ["Jet Black", "Dark Brown", "Ombré"], image: "wig", featured: true },
  { id: 2, name: "Silk Press Bundle", category: "extensions", price: 42000, originalPrice: 52000, tag: "Sale", description: "3-bundle set, 20-24-26 inch. Double drawn, single donor. Silky straight, no shedding.", colors: ["Natural Black", "Off Black"], image: "bundle", featured: true },
  { id: 3, name: "Crown Scalp Serum", category: "haircare", price: 8500, originalPrice: null, tag: "New", description: "Biotin + rosemary + peppermint oil. Daily use. Stimulates growth, reduces thinning.", colors: null, image: "serum", featured: true },
  { id: 4, name: "Glueless Lace Front", category: "wigs", price: 65000, originalPrice: null, tag: null, description: "5×5 closure wig, body wave, 22 inches. Glueless grip band included. Beginner-friendly.", colors: ["Jet Black", "1B Off Black"], image: "wig2", featured: false },
  { id: 5, name: "Deep Wave Closure", category: "extensions", price: 28000, originalPrice: 34000, tag: "Sale", description: "4×4 HD lace, deep wave pattern. Matches all Centerfold bundles seamlessly.", colors: ["Natural Black"], image: "closure", featured: false },
  { id: 6, name: "Moisture Repair Mask", category: "haircare", price: 6500, originalPrice: null, tag: null, description: "Shea + keratin weekly treatment. Restores elasticity, eliminates frizz, adds shine.", colors: null, image: "mask", featured: false },
  { id: 7, name: "The Kinky Coily Unit", category: "wigs", price: 72000, originalPrice: null, tag: "New", description: "4C textured wig, 18 inches, natural-looking. Perfect for protective styling lovers.", colors: ["Natural Black", "Dark Chocolate"], image: "wig3", featured: false },
  { id: 8, name: "Edge Control Gel", category: "haircare", price: 3500, originalPrice: null, tag: null, description: "24-hour hold, no flaking, no residue. Your edges will behave.", colors: null, image: "gel", featured: false },
];

const TESTIMONIALS = [
  { name: "Amara O.", text: "The Sovereign wig changed my whole look. The knots are literally invisible. I've had people ask if it's my real hair.", rating: 5 },
  { name: "Temi A.", text: "Fast delivery, beautiful packaging, and the hair quality? Unmatched. Centerfold is the only brand I trust now.", rating: 5 },
  { name: "Chisom E.", text: "I was skeptical ordering online but the scalp serum actually works. My edges filled in within 6 weeks.", rating: 5 },
];

// ── HELPERS ───────────────────────────────────────────────────────────────────
const formatPrice = (n) => `₦${n.toLocaleString("en-NG")}`;

const ProductImage = ({ type, size = 240 }) => {
  const shapes = {
    wig: (
      <svg width={size} height={size} viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#111"/>
        <ellipse cx="120" cy="170" rx="65" ry="30" fill="#1a1a1a"/>
        <path d="M55 120 Q60 50 120 45 Q180 50 185 120 Q185 160 120 175 Q55 160 55 120Z" fill="#2a2a2a"/>
        <path d="M60 100 Q55 70 80 55" stroke="#444" strokeWidth="2" fill="none"/>
        <path d="M180 100 Q185 70 160 55" stroke="#444" strokeWidth="2" fill="none"/>
        <text x="120" y="200" textAnchor="middle" fill="#666" fontSize="10" fontFamily="Jost">CENTERFOLD</text>
      </svg>
    ),
    bundle: (
      <svg width={size} height={size} viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#0d0d0d"/>
        <rect x="70" y="40" width="30" height="160" rx="15" fill="#2a2a2a"/>
        <rect x="105" y="30" width="30" height="170" rx="15" fill="#333"/>
        <rect x="140" y="40" width="30" height="160" rx="15" fill="#2a2a2a"/>
        <text x="120" y="220" textAnchor="middle" fill="#666" fontSize="10" fontFamily="Jost">CENTERFOLD</text>
      </svg>
    ),
    serum: (
      <svg width={size} height={size} viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#111"/>
        <rect x="95" y="60" width="50" height="130" rx="8" fill="#1e1e1e" stroke="#333" strokeWidth="1"/>
        <rect x="108" y="45" width="24" height="20" rx="4" fill="#2a2a2a"/>
        <rect x="113" y="38" width="14" height="12" rx="3" fill="#333"/>
        <rect x="97" y="90" width="46" height="1" fill="#444"/>
        <text x="120" y="130" textAnchor="middle" fill="#666" fontSize="8" fontFamily="Jost">CROWN</text>
        <text x="120" y="142" textAnchor="middle" fill="#555" fontSize="7" fontFamily="Jost">SCALP SERUM</text>
        <text x="120" y="210" textAnchor="middle" fill="#666" fontSize="10" fontFamily="Jost">CENTERFOLD</text>
      </svg>
    ),
    wig2: (
      <svg width={size} height={size} viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#0f0f0f"/>
        <ellipse cx="120" cy="175" rx="60" ry="25" fill="#1a1a1a"/>
        <path d="M60 115 Q63 48 120 44 Q177 48 180 115 Q178 158 120 172 Q62 158 60 115Z" fill="#252525"/>
        <path d="M65 90 Q62 65 75 52 M175 90 Q178 65 165 52" stroke="#3a3a3a" strokeWidth="2" fill="none"/>
        <text x="120" y="210" textAnchor="middle" fill="#666" fontSize="10" fontFamily="Jost">CENTERFOLD</text>
      </svg>
    ),
    closure: (
      <svg width={size} height={size} viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#111"/>
        <rect x="75" y="60" width="90" height="110" rx="6" fill="#1e1e1e"/>
        <path d="M80 70 Q120 65 160 70 Q155 100 120 170 Q85 100 80 70Z" fill="#2a2a2a"/>
        <text x="120" y="210" textAnchor="middle" fill="#666" fontSize="10" fontFamily="Jost">CENTERFOLD</text>
      </svg>
    ),
    mask: (
      <svg width={size} height={size} viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#0d0d0d"/>
        <rect x="80" y="55" width="80" height="110" rx="12" fill="#1e1e1e" stroke="#333" strokeWidth="1"/>
        <ellipse cx="120" cy="55" rx="28" ry="8" fill="#2a2a2a"/>
        <rect x="82" y="85" width="76" height="1" fill="#333"/>
        <text x="120" y="118" textAnchor="middle" fill="#666" fontSize="8" fontFamily="Jost">MOISTURE</text>
        <text x="120" y="130" textAnchor="middle" fill="#555" fontSize="7" fontFamily="Jost">REPAIR MASK</text>
        <text x="120" y="210" textAnchor="middle" fill="#666" fontSize="10" fontFamily="Jost">CENTERFOLD</text>
      </svg>
    ),
    wig3: (
      <svg width={size} height={size} viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#111"/>
        <ellipse cx="120" cy="172" rx="58" ry="24" fill="#1a1a1a"/>
        <path d="M62 118 Q65 52 120 47 Q175 52 178 118 Q176 160 120 172 Q64 160 62 118Z" fill="#222"/>
        <path d="M65 100 Q60 75 72 58 M175 100 Q180 75 168 58" stroke="#3a3a3a" strokeWidth="2.5" fill="none"/>
        <path d="M75 130 Q72 115 68 100 M165 130 Q168 115 172 100" stroke="#333" strokeWidth="1.5" fill="none"/>
        <text x="120" y="210" textAnchor="middle" fill="#666" fontSize="10" fontFamily="Jost">CENTERFOLD</text>
      </svg>
    ),
    gel: (
      <svg width={size} height={size} viewBox="0 0 240 240">
        <rect width="240" height="240" fill="#0f0f0f"/>
        <rect x="85" y="80" width="70" height="80" rx="35" fill="#1e1e1e" stroke="#333" strokeWidth="1"/>
        <ellipse cx="120" cy="80" rx="35" ry="10" fill="#2a2a2a"/>
        <ellipse cx="120" cy="78" rx="20" ry="6" fill="#333"/>
        <text x="120" y="124" textAnchor="middle" fill="#666" fontSize="7" fontFamily="Jost">EDGE CONTROL</text>
        <text x="120" y="210" textAnchor="middle" fill="#666" fontSize="10" fontFamily="Jost">CENTERFOLD</text>
      </svg>
    ),
  };
  return shapes[type] || shapes.wig;
};

// ── COMPONENTS ────────────────────────────────────────────────────────────────

const Marquee = () => (
  <div style={{ background: "#0a0a0a", overflow: "hidden", borderTop: "1px solid #222", borderBottom: "1px solid #222", padding: "10px 0" }}>
    <div style={{ display: "flex", animation: "marquee 18s linear infinite", width: "max-content" }}>
      {[...Array(6)].map((_, i) => (
        <span key={i} style={{ color: "#f5f4f0", fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", marginRight: "60px", opacity: 0.7 }}>
          Free delivery on orders over ₦30,000 &nbsp;·&nbsp; Authentic human hair &nbsp;·&nbsp; 7-day returns &nbsp;·&nbsp; Centerfold Lagos
        </span>
      ))}
    </div>
  </div>
);

const Navbar = ({ page, setPage, cartCount, setCartOpen, menuOpen, setMenuOpen }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 100,
      background: scrolled ? "rgba(245,244,240,0.97)" : "#f5f4f0",
      backdropFilter: "blur(8px)",
      borderBottom: "1px solid #e0dfdb",
      transition: "all 0.3s ease",
    }}>
      <nav style={{ maxWidth: 1280, margin: "0 auto", padding: "0 32px", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Left */}
        <div style={{ display: "flex", gap: 32, flex: 1 }}>
          {["Shop", "Wigs", "Hair Care"].map(label => (
            <button key={label} onClick={() => setPage(label.toLowerCase().replace(" ", "-"))}
              style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2.5px", textTransform: "uppercase", color: "#0a0a0a", fontWeight: 400, opacity: 0.75, transition: "opacity 0.2s" }}
              onMouseEnter={e => e.target.style.opacity = 1}
              onMouseLeave={e => e.target.style.opacity = 0.75}
            >{label}</button>
          ))}
        </div>

        {/* Logo */}
        <button onClick={() => setPage("home")} style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", letterSpacing: "6px", textTransform: "uppercase", color: "#0a0a0a", fontWeight: 700 }}>
          Centerfold
        </button>

        {/* Right */}
        <div style={{ display: "flex", gap: 24, flex: 1, justifyContent: "flex-end", alignItems: "center" }}>
          <button onClick={() => setPage("about")} style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2.5px", textTransform: "uppercase", opacity: 0.75 }}>About</button>
          <button onClick={() => setPage("contact")} style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2.5px", textTransform: "uppercase", opacity: 0.75 }}>Contact</button>
          <button onClick={() => setCartOpen(true)} style={{ position: "relative", display: "flex", alignItems: "center", gap: 6, fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: -6, right: -8, background: "#0a0a0a", color: "#f5f4f0", width: 16, height: 16, borderRadius: "50%", fontSize: "9px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600 }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};

// Cart Drawer
const CartDrawer = ({ open, onClose, cart, removeFromCart, updateQty }) => {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      {open && <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 200, animation: "fadeIn 0.3s ease" }} />}
      <div style={{
        position: "fixed", top: 0, right: 0, bottom: 0, width: 420, background: "#f5f4f0",
        zIndex: 201, transform: open ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
        display: "flex", flexDirection: "column",
        borderLeft: "1px solid #e0dfdb",
      }}>
        {/* Header */}
        <div style={{ padding: "28px 32px", borderBottom: "1px solid #e0dfdb", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", letterSpacing: "2px" }}>Your Bag</span>
          <button onClick={onClose} style={{ fontSize: "20px", opacity: 0.5, fontFamily: "'Jost', sans-serif" }}>✕</button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px 32px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", paddingTop: 80, opacity: 0.4 }}>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontStyle: "italic" }}>Your bag is empty.</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id + item.color} style={{ display: "flex", gap: 16, marginBottom: 24, paddingBottom: 24, borderBottom: "1px solid #e8e7e3" }}>
                <div style={{ width: 70, height: 70, background: "#111", borderRadius: 4, overflow: "hidden", flexShrink: 0 }}>
                  <ProductImage type={item.image} size={70} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 500, marginBottom: 4 }}>{item.name}</p>
                  {item.color && <p style={{ fontSize: "11px", opacity: 0.5, marginBottom: 8 }}>{item.color}</p>}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, border: "1px solid #ddd", padding: "4px 12px" }}>
                      <button onClick={() => updateQty(item.id, item.color, item.qty - 1)} style={{ fontSize: "14px", opacity: 0.6 }}>−</button>
                      <span style={{ fontSize: "12px", fontFamily: "'Jost', sans-serif" }}>{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.color, item.qty + 1)} style={{ fontSize: "14px", opacity: 0.6 }}>+</button>
                    </div>
                    <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 500 }}>{formatPrice(item.price * item.qty)}</p>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id, item.color)} style={{ opacity: 0.3, fontSize: "12px", alignSelf: "flex-start" }}>✕</button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div style={{ padding: "24px 32px", borderTop: "1px solid #e0dfdb" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", letterSpacing: "2px", textTransform: "uppercase", opacity: 0.6 }}>Subtotal</span>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px" }}>{formatPrice(total)}</span>
            </div>
            <button style={{
              width: "100%", padding: "16px", background: "#0a0a0a", color: "#f5f4f0",
              fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase",
              transition: "opacity 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = 0.85}
              onMouseLeave={e => e.currentTarget.style.opacity = 1}
            >
              Checkout with Paystack
            </button>
            <p style={{ textAlign: "center", marginTop: 12, fontSize: "11px", opacity: 0.4, fontFamily: "'Jost', sans-serif" }}>Secure payment via Paystack</p>
          </div>
        )}
      </div>
    </>
  );
};

// Product Card
const ProductCard = ({ product, onAdd, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: "pointer", animation: "fadeUp 0.6s ease forwards", animationDelay: `${product.id * 0.08}s`, opacity: 0 }}
    >
      {/* Image */}
      <div onClick={() => onClick(product)} style={{
        background: "#111", overflow: "hidden", position: "relative",
        aspectRatio: "3/4", marginBottom: 16,
        transform: hovered ? "scale(1.01)" : "scale(1)",
        transition: "transform 0.5s ease",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
          <ProductImage type={product.image} size={200} />
        </div>
        {product.tag && (
          <span style={{
            position: "absolute", top: 14, left: 14,
            background: product.tag === "Sale" ? "#0a0a0a" : "#f5f4f0",
            color: product.tag === "Sale" ? "#f5f4f0" : "#0a0a0a",
            fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "2px",
            textTransform: "uppercase", padding: "4px 10px",
          }}>{product.tag}</span>
        )}

        {/* Quick add */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          background: "rgba(10,10,10,0.92)",
          transform: hovered ? "translateY(0)" : "translateY(100%)",
          transition: "transform 0.35s ease",
          padding: "14px",
        }}>
          <button
            onClick={(e) => { e.stopPropagation(); onAdd(product); }}
            style={{ width: "100%", color: "#f5f4f0", fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "2.5px", textTransform: "uppercase" }}
          >+ Quick Add</button>
        </div>
      </div>

      {/* Info */}
      <div onClick={() => onClick(product)}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "17px", marginBottom: 4 }}>{product.name}</p>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 500 }}>{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", textDecoration: "line-through", opacity: 0.4 }}>{formatPrice(product.originalPrice)}</span>
          )}
        </div>
      </div>
    </div>
  );
};

// ── PAGES ─────────────────────────────────────────────────────────────────────

const HomePage = ({ setPage, onAdd, onProductClick }) => {
  const featured = PRODUCTS.filter(p => p.featured);

  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "92vh", background: "#0a0a0a", display: "flex", alignItems: "center",
        position: "relative", overflow: "hidden",
      }}>
        {/* Background texture */}
        <div style={{
          position: "absolute", inset: 0, opacity: 0.04,
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 40px, #f5f4f0 40px, #f5f4f0 41px), repeating-linear-gradient(90deg, transparent, transparent 40px, #f5f4f0 40px, #f5f4f0 41px)",
        }} />

        <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80, alignItems: "center", width: "100%" }}>
          <div style={{ animation: "fadeUp 0.9s ease forwards" }}>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", color: "#888", marginBottom: 28 }}>Lagos · Est. 2024</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(52px, 6vw, 84px)", lineHeight: 1.05, color: "#f5f4f0", fontWeight: 400, marginBottom: 32 }}>
              Hair that<br />
              <em style={{ fontStyle: "italic", fontWeight: 300 }}>speaks</em> before<br />
              you do.
            </h1>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", color: "#999", lineHeight: 1.7, maxWidth: 380, marginBottom: 48 }}>
              Premium human hair, curated for the woman who knows exactly who she is.
            </p>
            <div style={{ display: "flex", gap: 16 }}>
              <button onClick={() => setPage("shop")} style={{
                padding: "16px 40px", background: "#f5f4f0", color: "#0a0a0a",
                fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase",
                transition: "all 0.2s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.background = "#e0dfdb"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#f5f4f0"; }}
              >
                Shop Now
              </button>
              <button onClick={() => setPage("about")} style={{
                padding: "16px 40px", border: "1px solid #444", color: "#f5f4f0",
                fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase",
                transition: "border-color 0.2s",
              }}>
                Our Story
              </button>
            </div>
          </div>

          {/* Hero visual */}
          <div style={{ display: "flex", justifyContent: "center", animation: "fadeUp 1.1s ease forwards" }}>
            <div style={{ position: "relative" }}>
              <div style={{ width: 340, height: 440, background: "#1a1a1a", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ProductImage type="wig" size={300} />
              </div>
              <div style={{ position: "absolute", bottom: -20, right: -20, background: "#f5f4f0", padding: "20px 24px" }}>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase", color: "#888", marginBottom: 4 }}>Featured</p>
                <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", color: "#0a0a0a" }}>The Sovereign Wig</p>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "#0a0a0a", marginTop: 4 }}>₦85,000</p>
              </div>
              <div style={{ position: "absolute", top: -12, left: -12, width: 70, height: 70, border: "1px solid #333", background: "transparent" }} />
            </div>
          </div>
        </div>
      </section>

      <Marquee />

      {/* Featured Products */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60 }}>
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", opacity: 0.5, marginBottom: 12 }}>Curated Selection</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 400 }}>The Essentials</h2>
          </div>
          <button onClick={() => setPage("shop")} style={{
            fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase",
            borderBottom: "1px solid #0a0a0a", paddingBottom: 2,
          }}>View All</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {featured.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} onClick={onProductClick} />)}
        </div>
      </section>

      {/* Brand Strip */}
      <section style={{ background: "#0a0a0a", padding: "80px 32px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(24px, 3vw, 38px)", color: "#f5f4f0", lineHeight: 1.6, fontStyle: "italic" }}>
            "We don't sell hair. We sell the version of yourself that walks into a room and owns it."
          </p>
          <div style={{ width: 40, height: 1, background: "#444", margin: "32px auto" }} />
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "3px", color: "#666", textTransform: "uppercase" }}>— Centerfold</p>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ maxWidth: 1280, margin: "0 auto", padding: "100px 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", opacity: 0.5, marginBottom: 12 }}>What They're Saying</p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 400 }}>The Reviews</h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ padding: "40px 36px", border: "1px solid #e8e7e3", animation: "fadeUp 0.7s ease forwards", animationDelay: `${i * 0.1}s`, opacity: 0 }}>
              <div style={{ display: "flex", gap: 3, marginBottom: 24 }}>
                {[...Array(t.rating)].map((_, j) => <span key={j} style={{ fontSize: "12px" }}>★</span>)}
              </div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "17px", lineHeight: 1.7, marginBottom: 24, fontStyle: "italic" }}>"{t.text}"</p>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", opacity: 0.5 }}>— {t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section style={{ background: "#111", padding: "80px 32px" }}>
        <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "34px", color: "#f5f4f0", fontWeight: 400, marginBottom: 16 }}>Be First to Know</h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "17px", color: "#888", marginBottom: 36 }}>New drops, restocks, and exclusive offers. No spam.</p>
          <div style={{ display: "flex", gap: 0 }}>
            <input type="email" placeholder="Your email address"
              style={{ flex: 1, padding: "14px 20px", background: "#1a1a1a", color: "#f5f4f0", border: "1px solid #333", fontSize: "13px", fontFamily: "'Jost', sans-serif" }} />
            <button style={{ padding: "14px 28px", background: "#f5f4f0", color: "#0a0a0a", fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase" }}>
              Join
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const ShopPage = ({ category, onAdd, onProductClick }) => {
  const [activeFilter, setActiveFilter] = useState(category || "all");
  const [sort, setSort] = useState("default");

  const filters = ["all", "wigs", "extensions", "haircare"];

  let products = activeFilter === "all" ? PRODUCTS : PRODUCTS.filter(p => p.category === activeFilter);
  if (sort === "price-low") products = [...products].sort((a, b) => a.price - b.price);
  if (sort === "price-high") products = [...products].sort((a, b) => b.price - a.price);

  useEffect(() => { if (category) setActiveFilter(category); }, [category]);

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 32px" }}>
      {/* Header */}
      <div style={{ marginBottom: 60 }}>
        <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", opacity: 0.5, marginBottom: 12 }}>The Collection</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "52px", fontWeight: 400 }}>Shop</h1>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48, borderBottom: "1px solid #e8e7e3", paddingBottom: 24 }}>
        <div style={{ display: "flex", gap: 8 }}>
          {filters.map(f => (
            <button key={f} onClick={() => setActiveFilter(f)} style={{
              padding: "8px 20px",
              background: activeFilter === f ? "#0a0a0a" : "transparent",
              color: activeFilter === f ? "#f5f4f0" : "#0a0a0a",
              border: "1px solid #0a0a0a",
              fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase",
              transition: "all 0.2s",
            }}>{f}</button>
          ))}
        </div>
        <select value={sort} onChange={e => setSort(e.target.value)} style={{
          border: "1px solid #e0dfdb", padding: "8px 16px", fontFamily: "'Jost', sans-serif", fontSize: "11px",
          background: "#f5f4f0", cursor: "pointer",
        }}>
          <option value="default">Sort: Featured</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
        </select>
      </div>

      {/* Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28 }}>
        {products.map(p => <ProductCard key={p.id} product={p} onAdd={onAdd} onClick={onProductClick} />)}
      </div>
    </div>
  );
};

const ProductPage = ({ product, onAdd, goBack }) => {
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAdd(product, selectedColor, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "60px 32px", animation: "fadeUp 0.6s ease" }}>
      {/* Breadcrumb */}
      <button onClick={goBack} style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", opacity: 0.5, marginBottom: 48, display: "flex", alignItems: "center", gap: 8 }}>
        ← Back
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 80 }}>
        {/* Images */}
        <div>
          <div style={{ background: "#111", aspectRatio: "3/4", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
            <ProductImage type={product.image} size={320} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
            {[1, 2, 3].map(i => (
              <div key={i} style={{ background: "#111", aspectRatio: "1", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", opacity: i === 1 ? 1 : 0.6 }}>
                <ProductImage type={product.image} size={80} />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          {product.tag && (
            <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase", background: "#0a0a0a", color: "#f5f4f0", padding: "4px 10px", marginBottom: 20, display: "inline-block" }}>
              {product.tag}
            </span>
          )}
          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "42px", fontWeight: 400, marginBottom: 16, lineHeight: 1.1 }}>{product.name}</h1>

          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px" }}>{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "16px", textDecoration: "line-through", opacity: 0.4 }}>{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <div style={{ width: 40, height: 1, background: "#e0dfdb", marginBottom: 32 }} />

          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", lineHeight: 1.75, opacity: 0.8, marginBottom: 40 }}>{product.description}</p>

          {/* Color selector */}
          {product.colors && (
            <div style={{ marginBottom: 36 }}>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", marginBottom: 14, opacity: 0.6 }}>
                Color: <span style={{ opacity: 1, color: "#0a0a0a" }}>{selectedColor}</span>
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                {product.colors.map(c => (
                  <button key={c} onClick={() => setSelectedColor(c)} style={{
                    padding: "8px 16px",
                    border: selectedColor === c ? "1.5px solid #0a0a0a" : "1px solid #d0cfc9",
                    fontFamily: "'Jost', sans-serif", fontSize: "11px",
                    background: "transparent",
                    transition: "border 0.2s",
                  }}>{c}</button>
                ))}
              </div>
            </div>
          )}

          {/* Qty + Add */}
          <div style={{ display: "flex", gap: 12, marginBottom: 32 }}>
            <div style={{ display: "flex", alignItems: "center", border: "1px solid #e0dfdb" }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ padding: "14px 18px", fontSize: "16px", opacity: 0.6 }}>−</button>
              <span style={{ padding: "0 20px", fontFamily: "'Jost', sans-serif", fontSize: "14px" }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{ padding: "14px 18px", fontSize: "16px", opacity: 0.6 }}>+</button>
            </div>
            <button onClick={handleAdd} style={{
              flex: 1, padding: "14px", background: added ? "#333" : "#0a0a0a", color: "#f5f4f0",
              fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase",
              transition: "background 0.3s",
            }}>
              {added ? "✓ Added to Bag" : "Add to Bag"}
            </button>
          </div>

          {/* Trust */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, padding: "24px", background: "#f0efe9", borderRadius: 0 }}>
            {[["🚚", "Free delivery over ₦30,000"], ["↩️", "7-day returns"], ["✓", "Authentic human hair, verified"]].map(([icon, text]) => (
              <div key={text} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: "13px" }}>{icon}</span>
                <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", opacity: 0.7 }}>{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div>
    {/* Hero */}
    <div style={{ background: "#0a0a0a", padding: "120px 32px", textAlign: "center" }}>
      <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "5px", textTransform: "uppercase", color: "#666", marginBottom: 24 }}>Our Story</p>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(48px, 5vw, 72px)", color: "#f5f4f0", fontWeight: 400, maxWidth: 720, margin: "0 auto" }}>
        Built for women who don't need a reason to look good.
      </h1>
    </div>

    <div style={{ maxWidth: 800, margin: "0 auto", padding: "100px 32px" }}>
      {[
        { heading: "Why Centerfold?", body: "We started Centerfold because we were tired of the compromise. Either the quality was there but the price was insulting, or the price was right but the hair told on itself in week two. We said no to both." },
        { heading: "What We Stand For", body: "Every piece in our collection is single-donor human hair, ethically sourced, and curated to last. We don't do cheap bundles and inflated claims. We do quality that speaks for itself and a customer experience that feels like luxury — because it is." },
        { heading: "Who We Dress", body: "The Centerfold woman knows what she wants. She invests in herself without guilt. She wants her hair to keep up with her life — from the boardroom to the wedding to the after-party. That's who we build for." },
      ].map((s, i) => (
        <div key={i} style={{ marginBottom: 64 }}>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 400, marginBottom: 20 }}>{s.heading}</h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", lineHeight: 1.8, opacity: 0.75 }}>{s.body}</p>
        </div>
      ))}
    </div>

    {/* Values */}
    <div style={{ background: "#0a0a0a", padding: "80px 32px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40, textAlign: "center" }}>
        {[["Authenticity", "100% human hair, every time."], ["Quality", "Products that outlast the hype."], ["You", "Everything we do is for the woman wearing it."]].map(([t, d]) => (
          <div key={t}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", color: "#f5f4f0", fontWeight: 400, marginBottom: 12 }}>{t}</h3>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", color: "#888", fontStyle: "italic" }}>{d}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ContactPage = () => {
  const [sent, setSent] = useState(false);

  return (
    <div style={{ maxWidth: 1280, margin: "0 auto", padding: "80px 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 100 }}>
      {/* Left */}
      <div>
        <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", opacity: 0.5, marginBottom: 16 }}>Get in Touch</p>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "52px", fontWeight: 400, marginBottom: 40, lineHeight: 1.1 }}>We're here for you.</h1>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {[["Email", "hello@centerfoldluxury.com"], ["WhatsApp", "+234 xxx xxx xxxx"], ["Instagram", "@centerfoldluxury"], ["Location", "Lagos, Nigeria"]].map(([label, val]) => (
            <div key={label}>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", opacity: 0.5, marginBottom: 6 }}>{label}</p>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px" }}>{val}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Form */}
      <div>
        {sent ? (
          <div style={{ textAlign: "center", paddingTop: 80, animation: "fadeUp 0.5s ease" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", marginBottom: 16 }}>Thank you.</p>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", opacity: 0.7, fontStyle: "italic" }}>We'll be in touch within 24 hours.</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {[["Name", "text", "Your name"], ["Email", "email", "your@email.com"], ["Subject", "text", "How can we help?"]].map(([label, type, ph]) => (
              <div key={label}>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", opacity: 0.5, display: "block", marginBottom: 8 }}>{label}</label>
                <input type={type} placeholder={ph} style={{ width: "100%", borderBottom: "1px solid #e0dfdb", padding: "12px 0", fontSize: "15px", fontFamily: "'Cormorant Garamond', serif", background: "transparent" }} />
              </div>
            ))}
            <div>
              <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", opacity: 0.5, display: "block", marginBottom: 8 }}>Message</label>
              <textarea rows={5} placeholder="Tell us what's on your mind..." style={{ width: "100%", borderBottom: "1px solid #e0dfdb", padding: "12px 0", fontSize: "15px", fontFamily: "'Cormorant Garamond', serif", background: "transparent", resize: "none" }} />
            </div>
            <button onClick={() => setSent(true)} style={{
              marginTop: 16, padding: "16px 40px", background: "#0a0a0a", color: "#f5f4f0",
              fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase",
              alignSelf: "flex-start", transition: "opacity 0.2s",
            }}
              onMouseEnter={e => e.currentTarget.style.opacity = 0.8}
              onMouseLeave={e => e.currentTarget.style.opacity = 1}
            >Send Message</button>
          </div>
        )}
      </div>
    </div>
  );
};

const CheckoutPage = ({ cart, clearCart }) => {
  const [step, setStep] = useState(1);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const handlePaystack = () => {
    alert("In production: Paystack popup would open here.\n\nIntegrate with:\nnpm install react-paystack\n\nYour public key + customer email + amount in kobo.");
    setStep(3);
  };

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "60px 32px" }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "42px", fontWeight: 400, marginBottom: 48 }}>Checkout</h1>

      {/* Steps */}
      <div style={{ display: "flex", gap: 0, marginBottom: 60 }}>
        {[["01", "Delivery"], ["02", "Payment"], ["03", "Confirmation"]].map(([num, label], i) => (
          <div key={num} style={{ display: "flex", alignItems: "center", flex: 1 }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "9px", letterSpacing: "2px", textTransform: "uppercase", opacity: step >= i + 1 ? 1 : 0.3, marginBottom: 4 }}>{num}</span>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", opacity: step >= i + 1 ? 1 : 0.3 }}>{label}</span>
            </div>
            {i < 2 && <div style={{ flex: 1, height: 1, background: "#e0dfdb", margin: "0 24px", marginTop: 4 }} />}
          </div>
        ))}
      </div>

      {step === 3 ? (
        <div style={{ textAlign: "center", padding: "80px 0", animation: "fadeUp 0.6s ease" }}>
          <div style={{ fontSize: "48px", marginBottom: 24 }}>✓</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 400, marginBottom: 16 }}>Order Confirmed.</h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", opacity: 0.7, fontStyle: "italic", marginBottom: 8 }}>You'll receive an email confirmation shortly.</p>
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", opacity: 0.5 }}>Order #CF-{Math.floor(Math.random() * 90000) + 10000}</p>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 60 }}>
          {/* Form */}
          <div>
            {step === 1 && (
              <div style={{ animation: "fadeUp 0.5s ease" }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 400, marginBottom: 32 }}>Delivery Information</h2>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
                  {[["First Name", "text"], ["Last Name", "text"], ["Email Address", "email"], ["Phone Number", "tel"], ["Delivery Address", "text"], ["City", "text"]].map(([label, type]) => (
                    <div key={label} style={{ gridColumn: label.includes("Address") ? "span 2" : "span 1" }}>
                      <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "2px", textTransform: "uppercase", opacity: 0.5, display: "block", marginBottom: 8 }}>{label}</label>
                      <input type={type} style={{ width: "100%", borderBottom: "1px solid #e0dfdb", padding: "12px 0", fontSize: "15px", fontFamily: "'Jost', sans-serif", background: "transparent" }} />
                    </div>
                  ))}
                </div>
                <button onClick={() => setStep(2)} style={{ marginTop: 40, padding: "16px 48px", background: "#0a0a0a", color: "#f5f4f0", fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase" }}>
                  Continue to Payment
                </button>
              </div>
            )}

            {step === 2 && (
              <div style={{ animation: "fadeUp 0.5s ease" }}>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 400, marginBottom: 32 }}>Payment</h2>
                <div style={{ padding: "32px", border: "1px solid #e0dfdb", marginBottom: 24 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 12 }}>
                    <div style={{ width: 40, height: 26, background: "#011B33", borderRadius: 3, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <span style={{ color: "#00C3F7", fontSize: "7px", fontWeight: 700, fontFamily: "Jost" }}>PAY</span>
                    </div>
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px" }}>Pay with Paystack</span>
                  </div>
                  <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "15px", opacity: 0.6 }}>Card, Bank Transfer, USSD, and Mobile Money supported.</p>
                </div>
                <button onClick={handlePaystack} style={{ width: "100%", padding: "18px", background: "#0a0a0a", color: "#f5f4f0", fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "3px", textTransform: "uppercase" }}>
                  Pay {formatPrice(total + 3000)} with Paystack
                </button>
                <p style={{ textAlign: "center", marginTop: 12, fontSize: "11px", opacity: 0.4, fontFamily: "'Jost', sans-serif" }}>+ ₦3,000 delivery · 100% secure</p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div style={{ background: "#f0efe9", padding: "32px" }}>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 400, marginBottom: 24 }}>Order Summary</h3>
            {cart.map(item => (
              <div key={item.id + item.color} style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                <div>
                  <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px" }}>{item.name}</p>
                  {item.color && <p style={{ fontSize: "11px", opacity: 0.5 }}>{item.color} · Qty {item.qty}</p>}
                </div>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px" }}>{formatPrice(item.price * item.qty)}</p>
              </div>
            ))}
            <div style={{ borderTop: "1px solid #e0dfdb", marginTop: 24, paddingTop: 24 }}>
              {[["Subtotal", formatPrice(total)], ["Delivery", "₦3,000"], ["Total", formatPrice(total + 3000)]].map(([label, val]) => (
                <div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontFamily: "'Jost', sans-serif", fontSize: label === "Total" ? "12px" : "11px", letterSpacing: "1px", fontWeight: label === "Total" ? 600 : 400, opacity: label === "Total" ? 1 : 0.6 }}>{label}</span>
                  <span style={{ fontFamily: label === "Total" ? "'Playfair Display', serif" : "'Jost', sans-serif", fontSize: label === "Total" ? "18px" : "13px" }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const Footer = ({ setPage }) => (
  <footer style={{ background: "#0a0a0a", color: "#f5f4f0", padding: "80px 32px 40px" }}>
    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 60, marginBottom: 60 }}>
        {/* Brand */}
        <div>
          <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", letterSpacing: "4px", textTransform: "uppercase", marginBottom: 20, fontWeight: 400 }}>Centerfold</h3>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", color: "#888", lineHeight: 1.7, maxWidth: 280, fontStyle: "italic" }}>
            Premium human hair for the woman who knows her worth. Lagos-based, globally delivered.
          </p>
        </div>

        {[
          ["Shop", ["All Products", "Wigs", "Extensions", "Hair Care", "Sale"]],
          ["Company", ["About Us", "Contact", "Careers", "Press"]],
          ["Help", ["Shipping & Returns", "Care Guide", "FAQ", "Track Order"]],
        ].map(([heading, links]) => (
          <div key={heading}>
            <h4 style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: "#666", marginBottom: 20 }}>{heading}</h4>
            {links.map(link => (
              <button key={link} style={{ display: "block", fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", color: "#888", marginBottom: 10, transition: "color 0.2s" }}
                onMouseEnter={e => e.target.style.color = "#f5f4f0"}
                onMouseLeave={e => e.target.style.color = "#888"}
              >{link}</button>
            ))}
          </div>
        ))}
      </div>

      <div style={{ borderTop: "1px solid #222", paddingTop: 32, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", color: "#666", letterSpacing: "1px" }}>© 2024 Centerfold. All rights reserved.</p>
        <div style={{ display: "flex", gap: 24 }}>
          {["Instagram", "TikTok", "WhatsApp"].map(s => (
            <button key={s} style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "2px", color: "#666", textTransform: "uppercase", transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#f5f4f0"}
              onMouseLeave={e => e.target.style.color = "#666"}
            >{s}</button>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [shopCategory, setShopCategory] = useState(null);

  const handleSetPage = (p) => {
    setSelectedProduct(null);
    if (p === "wigs") { setPage("shop"); setShopCategory("wigs"); }
    else if (p === "hair-care") { setPage("shop"); setShopCategory("haircare"); }
    else { setPage(p); setShopCategory(null); }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product, color = null, qty = 1) => {
    setCart(prev => {
      const key = product.id + (color || "");
      const existing = prev.find(i => i.id === product.id && i.color === color);
      if (existing) return prev.map(i => i.id === product.id && i.color === color ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { ...product, color, qty }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (id, color) => setCart(prev => prev.filter(i => !(i.id === id && i.color === color)));
  const updateQty = (id, color, qty) => qty < 1 ? removeFromCart(id, color) : setCart(prev => prev.map(i => i.id === id && i.color === color ? { ...i, qty } : i));

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setPage("product");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  const renderPage = () => {
    if (page === "product" && selectedProduct) return <ProductPage product={selectedProduct} onAdd={addToCart} goBack={() => { setPage("shop"); setSelectedProduct(null); }} />;
    if (page === "shop") return <ShopPage category={shopCategory} onAdd={addToCart} onProductClick={handleProductClick} />;
    if (page === "about") return <AboutPage />;
    if (page === "contact") return <ContactPage />;
    if (page === "checkout") return <CheckoutPage cart={cart} clearCart={() => setCart([])} />;
    return <HomePage setPage={handleSetPage} onAdd={addToCart} onProductClick={handleProductClick} />;
  };

  return (
    <>
      <GlobalStyle />
      <Navbar page={page} setPage={handleSetPage} cartCount={cartCount} setCartOpen={setCartOpen} />
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} cart={cart} removeFromCart={removeFromCart} updateQty={updateQty} />
      <main>{renderPage()}</main>
      <Footer setPage={handleSetPage} />
    </>
  );
}
