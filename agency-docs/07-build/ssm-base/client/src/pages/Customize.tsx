import { useState, Suspense, lazy, useMemo } from 'react';
import { Link } from 'wouter';
import SEOHead from '@/components/SEOHead';

// Lazy load the 3D canvas component for performance
const JacketCanvas = lazy(() => import('../components/JacketCanvas'));

// Design system colors
const COLORS = {
  dark: '#1F1F1F',
  card: '#2A2A2A',
  accent: '#2D1B1F',
  secondary: '#8B7355',
  light: '#F5F3F0',
  white: '#FFFFFF',
  text: '#1A1A1A',
  textSecondary: '#5A5A5A',
};

// Available leather colors
const LEATHER_COLORS = [
  { name: 'Black', hex: '#1a1a1a', displayName: 'Classic Black' },
  { name: 'Dark Brown', hex: '#4a3728', displayName: 'Dark Brown' },
  { name: 'Cognac', hex: '#8b6f47', displayName: 'Cognac' },
  { name: 'Deep Burgundy', hex: '#5c2e3a', displayName: 'Deep Burgundy' },
  { name: 'Tan', hex: '#c9a765', displayName: 'Tan' },
  { name: 'Oxblood Red', hex: '#8b3a3a', displayName: 'Oxblood Red' },
  { name: 'Navy', hex: '#1a2a3a', displayName: 'Navy Blue' },
];

// Material options with pricing
const MATERIALS = [
  {
    id: 'full-grain',
    name: 'Full-Grain Cowhide',
    description: 'Premium durability. Ages beautifully. Most durable choice.',
    price: 0,
    displayPrice: '£0',
  },
  {
    id: 'top-grain',
    name: 'Top-Grain Leather',
    description: 'Softer feel, easier to break in. Slightly less durable but more pliable.',
    price: 30,
    displayPrice: '+£30',
  },
  {
    id: 'suede',
    name: 'Suede',
    description: 'Luxurious matte finish. Premium hand-selected suede. Requires careful maintenance.',
    price: 50,
    displayPrice: '+£50',
  },
  {
    id: 'nubuck',
    name: 'Nubuck',
    description: 'Velvety soft surface. Premium handfeeling. Distinctive aesthetic.',
    price: 40,
    displayPrice: '+£40',
  },
];

// Size options
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL', '5XL', '6XL', '7XL', '8XL'];

// Hardware colors
const HARDWARE_COLORS = ['Silver', 'Gold', 'Black', 'Copper'];

// FAQ Data
const FAQ_ITEMS = [
  {
    question: 'How long does my custom order take to ship?',
    answer: 'Most custom orders ship within 5–7 business days from order confirmation. Some special materials (hair-on leather, custom embroidery) may take up to 2 weeks. You\'ll receive an estimated ship date at checkout and tracking info via email.',
  },
  {
    question: 'What if I change my mind after ordering?',
    answer: 'You have a 24-hour cancellation window after ordering. After that, your jacket enters production. Once production starts, we can\'t cancel, but you\'ll have a 30-day return window if you\'re not satisfied.',
  },
  {
    question: 'Can I request a completely custom design?',
    answer: 'Yes. If you want something beyond our standard customization options, email our design team: support@motogripgear.com. We offer custom commissions starting at £500.',
  },
  {
    question: 'What materials are available?',
    answer: 'Full-Grain Cowhide (standard), Top-Grain Leather, Suede, and Nubuck. All are premium materials sourced from Sialkot tanneries.',
  },
  {
    question: 'Do you use real leather?',
    answer: 'Yes, 100%. All MotoGrip jackets are genuine leather from Pakistani cowhide tanneries. No synthetic or vegan leather at this time.',
  },
  {
    question: 'What\'s your return policy?',
    answer: '30-day satisfaction guarantee. If your custom jacket doesn\'t fit or doesn\'t meet expectations, ship it back for a full refund. Returns are free in the UK/EU.',
  },
];

export default function Customize() {
  // Customization state
  const [selectedColor, setSelectedColor] = useState('Black');
  const [selectedMaterial, setSelectedMaterial] = useState('full-grain');
  const [selectedSize, setSelectedSize] = useState('L');
  const [selectedZipperColor, setSelectedZipperColor] = useState('Silver');
  const [selectedButtonColor, setSelectedButtonColor] = useState('Silver');
  const [quantity, setQuantity] = useState(1);

  // UI state
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Calculate price in real-time
  const basePrice = 150;
  const materialPrice = MATERIALS.find(m => m.id === selectedMaterial)?.price || 0;
  const subtotal = (basePrice + materialPrice) * quantity;
  const estimatedShipping = 20;
  const totalPrice = subtotal + estimatedShipping;

  // Get material object for display
  const material = MATERIALS.find(m => m.id === selectedMaterial);

  const handleAddToCart = () => {
    // TODO: Implement add to cart with WooCommerce integration
    console.log('Add to cart:', {
      color: selectedColor,
      material: selectedMaterial,
      size: selectedSize,
      zipperColor: selectedZipperColor,
      buttonColor: selectedButtonColor,
      quantity,
      price: totalPrice,
    });
    alert(`Added ${quantity} jacket(s) to cart - Total: £${totalPrice}`);
  };

  return (
    <div style={{ background: COLORS.dark, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <SEOHead
        title="3D Motorcycle Jacket Designer | MotoGrip Gear Customizer"
        description="Design your custom leather jacket in 3D. Choose colors, materials, patches, and hardware. Real-time price updates. See your design before you buy. Start now."
        keywords="custom motorcycle jacket, 3D jacket designer, customize leather apparel, motorcycle gear designer, personalized biker jacket, 3D product customizer"
        canonical="/customize/"
        ogImage="https://motogripgear.com/images/og/customize-og.webp"
        ogType="website"
        faq={FAQ_ITEMS}
        breadcrumbs={[
          { name: "Home", item: "/" },
          { name: "Shop", item: "/shop/" },
          { name: "Customize", item: "/customize/" }
        ]}
      />

      {/* Breadcrumb */}
      <nav
        style={{
          padding: '16px 24px',
          borderBottom: `1px solid rgba(255,255,255,0.08)`,
          background: COLORS.dark,
        }}
      >
        <span style={{ fontSize: '14px', color: COLORS.textSecondary }}>
          <Link href="/" style={{ color: COLORS.accent, textDecoration: 'none' }}>Home</Link>
          {' > '}
          <Link href="/shop" style={{ color: COLORS.accent, textDecoration: 'none' }}>Shop</Link>
          {' > '}
          <Link href="/shop/jackets" style={{ color: COLORS.accent, textDecoration: 'none' }}>Jackets</Link>
          {' > '}
          <span style={{ color: COLORS.light }}>Customize</span>
        </span>
      </nav>

      {/* Main Content */}
      <div
        style={{
          flex: 1,
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
          gap: '24px',
          padding: '24px',
          maxWidth: '1400px',
          margin: '0 auto',
          width: '100%',
        }}
      >
        {/* Canvas Section */}
        <div
          style={{
            background: COLORS.card,
            borderRadius: '12px',
            overflow: 'hidden',
            position: 'relative',
            minHeight: '600px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Suspense
            fallback={
              <div style={{ textAlign: 'center', color: COLORS.light }}>
                <div style={{ fontSize: '32px', marginBottom: '16px' }}>Loading 3D Preview...</div>
              </div>
            }
          >
            <JacketCanvas selectedColor={selectedColor} selectedMaterial={selectedMaterial} />
          </Suspense>
        </div>

        {/* Control Panel - Sticky Scroll */}
        <div
          style={{
            background: COLORS.card,
            borderRadius: '12px',
            padding: '24px',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            maxHeight: 'calc(100vh - 200px)',
            overflowY: 'auto',
          }}
        >
          {/* Product Name */}
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 700, color: COLORS.light, margin: 0 }}>
              Classic Biker Jacket
            </h2>
            <p style={{ fontSize: '14px', color: COLORS.textSecondary, margin: '8px 0 0 0' }}>
              Design Your Perfect Leather Jacket
            </p>
          </div>

          {/* Color Picker */}
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: COLORS.light, margin: '0 0 12px 0' }}>
              Leather Color
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
              {LEATHER_COLORS.map(color => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  title={color.displayName}
                  style={{
                    width: '100%',
                    aspectRatio: '1',
                    borderRadius: '8px',
                    background: color.hex,
                    border:
                      selectedColor === color.name
                        ? `3px solid ${COLORS.white}`
                        : '2px solid transparent',
                    boxShadow:
                      selectedColor === color.name
                        ? `0 0 0 2px ${COLORS.accent}`
                        : 'none',
                    cursor: 'pointer',
                    transition: 'all 200ms ease-out',
                    position: 'relative',
                  }}
                >
                  {selectedColor === color.name && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        color: COLORS.light,
                        fontSize: '16px',
                      }}
                    >
                      ✓
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Material Selector */}
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: COLORS.light, margin: '0 0 12px 0' }}>
              Leather Type
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {MATERIALS.map(mat => (
                <label
                  key={mat.id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '6px',
                    background: selectedMaterial === mat.id ? `rgba(45, 27, 31, 0.3)` : 'transparent',
                    cursor: 'pointer',
                    transition: 'background 200ms ease-out',
                  }}
                >
                  <input
                    type="radio"
                    name="material"
                    value={mat.id}
                    checked={selectedMaterial === mat.id}
                    onChange={e => setSelectedMaterial(e.target.value)}
                    style={{
                      marginTop: '4px',
                      cursor: 'pointer',
                      accentColor: COLORS.accent,
                      width: '20px',
                      height: '20px',
                    }}
                  />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: COLORS.light }}>
                      {mat.name}
                      <span style={{ marginLeft: '8px', color: COLORS.accent, fontSize: '12px' }}>
                        {mat.displayPrice}
                      </span>
                    </div>
                    <p style={{ fontSize: '12px', color: COLORS.textSecondary, margin: '4px 0 0 0' }}>
                      {mat.description}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Hardware Options */}
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: COLORS.light, margin: '0 0 12px 0' }}>
              Customize Your Details
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', color: COLORS.textSecondary, marginBottom: '8px' }}>
                  Zipper Color
                </label>
                <select
                  value={selectedZipperColor}
                  onChange={e => setSelectedZipperColor(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    background: COLORS.dark,
                    border: `1px solid rgba(255,255,255,0.1)`,
                    color: COLORS.light,
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  {HARDWARE_COLORS.map(color => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', color: COLORS.textSecondary, marginBottom: '8px' }}>
                  Button Color
                </label>
                <select
                  value={selectedButtonColor}
                  onChange={e => setSelectedButtonColor(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '6px',
                    background: COLORS.dark,
                    border: `1px solid rgba(255,255,255,0.1)`,
                    color: COLORS.light,
                    cursor: 'pointer',
                    fontSize: '14px',
                  }}
                >
                  {HARDWARE_COLORS.map(color => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: COLORS.light, margin: '0 0 12px 0' }}>
              Your Size
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', marginBottom: '8px' }}>
              {SIZES.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  style={{
                    padding: '10px 12px',
                    borderRadius: '6px',
                    background: selectedSize === size ? COLORS.accent : COLORS.dark,
                    color: selectedSize === size ? COLORS.white : COLORS.light,
                    border: `1px solid ${selectedSize === size ? COLORS.accent : 'rgba(255,255,255,0.1)'}`,
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 600,
                    transition: 'all 200ms ease-out',
                  }}
                >
                  {size}
                </button>
              ))}
            </div>
            <a
              href="/sizing-guide"
              style={{
                fontSize: '12px',
                color: COLORS.accent,
                textDecoration: 'none',
              }}
            >
              View Size Guide
            </a>
          </div>

          {/* Quantity */}
          <div>
            <h3 style={{ fontSize: '14px', fontWeight: 600, color: COLORS.light, margin: '0 0 12px 0' }}>
              Quantity
            </h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity === 1}
                style={{
                  width: '44px',
                  height: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: COLORS.dark,
                  border: `1px solid rgba(255,255,255,0.1)`,
                  borderRadius: '6px 0 0 6px',
                  color: COLORS.light,
                  cursor: quantity === 1 ? 'not-allowed' : 'pointer',
                  opacity: quantity === 1 ? 0.5 : 1,
                  fontSize: '16px',
                }}
              >
                −
              </button>
              <input
                type="number"
                value={quantity}
                onChange={e => setQuantity(Math.max(1, Math.min(99, parseInt(e.target.value) || 1)))}
                style={{
                  flex: 1,
                  height: '44px',
                  textAlign: 'center',
                  background: COLORS.dark,
                  border: `1px solid rgba(255,255,255,0.1)`,
                  borderLeft: 'none',
                  borderRight: 'none',
                  color: COLORS.light,
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              />
              <button
                onClick={() => setQuantity(Math.min(99, quantity + 1))}
                disabled={quantity === 99}
                style={{
                  width: '44px',
                  height: '44px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: COLORS.dark,
                  border: `1px solid rgba(255,255,255,0.1)`,
                  borderRadius: '0 6px 6px 0',
                  color: COLORS.light,
                  cursor: quantity === 99 ? 'not-allowed' : 'pointer',
                  opacity: quantity === 99 ? 0.5 : 1,
                  fontSize: '16px',
                }}
              >
                +
              </button>
            </div>
          </div>

          {/* Price Summary (Sticky-like) */}
          <div
            style={{
              borderTop: `1px solid rgba(255,255,255,0.1)`,
              paddingTop: '16px',
              marginTop: 'auto',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '14px' }}>
              <span style={{ color: COLORS.textSecondary }}>Leather Jacket</span>
              <span style={{ color: COLORS.light }}>£{basePrice}</span>
            </div>
            {materialPrice > 0 && (
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '12px' }}>
                <span style={{ color: COLORS.textSecondary }}>{material?.name}</span>
                <span style={{ color: COLORS.accent }}>+£{materialPrice}</span>
              </div>
            )}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                borderTop: `1px solid rgba(255,255,255,0.1)`,
                paddingTop: '12px',
                marginBottom: '8px',
                fontSize: '14px',
              }}
            >
              <span style={{ color: COLORS.textSecondary }}>Subtotal</span>
              <span style={{ color: COLORS.light, fontWeight: 600 }}>£{subtotal}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '12px' }}>
              <span style={{ color: COLORS.textSecondary }}>Est. Shipping (UK)</span>
              <span style={{ color: COLORS.light }}>£{estimatedShipping}</span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                borderTop: `2px solid ${COLORS.accent}`,
                paddingTop: '12px',
                marginBottom: '16px',
              }}
            >
              <span style={{ fontSize: '18px', fontWeight: 700, color: COLORS.light }}>Total</span>
              <span style={{ fontSize: '24px', fontWeight: 700, color: COLORS.white }}>£{totalPrice}</span>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              style={{
                width: '100%',
                padding: '14px 20px',
                borderRadius: '8px',
                background: COLORS.accent,
                color: COLORS.white,
                fontSize: '16px',
                fontWeight: 700,
                border: 'none',
                cursor: 'pointer',
                transition: 'all 200ms ease-out',
                marginBottom: '12px',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Add to Cart
            </button>

            {/* Secondary CTAs */}
            <div style={{ display: 'flex', gap: '12px', fontSize: '12px' }}>
              <a
                href="#"
                style={{
                  flex: 1,
                  textAlign: 'center',
                  color: COLORS.accent,
                  textDecoration: 'none',
                  padding: '8px',
                }}
              >
                Save for Later
              </a>
              <a
                href="#"
                style={{
                  flex: 1,
                  textAlign: 'center',
                  color: COLORS.accent,
                  textDecoration: 'none',
                  padding: '8px',
                }}
              >
                Share Design
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <section
        style={{
          padding: '48px 24px',
          background: COLORS.card,
          borderTop: `1px solid rgba(255,255,255,0.08)`,
        }}
      >
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: COLORS.light, marginBottom: '32px' }}>
            Customization FAQs
          </h2>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {FAQ_ITEMS.map((item, idx) => (
              <div key={idx} style={{ borderRadius: '8px', overflow: 'hidden' }}>
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  style={{
                    width: '100%',
                    padding: '16px',
                    background: COLORS.dark,
                    border: `1px solid rgba(255,255,255,0.1)`,
                    color: COLORS.light,
                    fontSize: '14px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textAlign: 'left',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    transition: 'all 200ms ease-out',
                  }}
                >
                  {item.question}
                  <span
                    style={{
                      transform: expandedFaq === idx ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 200ms ease-out',
                      fontSize: '16px',
                    }}
                  >
                    ▼
                  </span>
                </button>
                {expandedFaq === idx && (
                  <div
                    style={{
                      padding: '16px',
                      background: `rgba(45, 27, 31, 0.1)`,
                      color: COLORS.textSecondary,
                      fontSize: '14px',
                      lineHeight: '1.6',
                    }}
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section
        style={{
          padding: '48px 24px',
          background: COLORS.dark,
          textAlign: 'center',
          borderTop: `1px solid rgba(255,255,255,0.08)`,
        }}
      >
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 700, color: COLORS.light, marginBottom: '24px' }}>
            Why Customize?
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
            <div>
              <div style={{ fontSize: '20px', marginBottom: '8px' }}>3D Preview</div>
              <p style={{ fontSize: '13px', color: COLORS.textSecondary }}>
                See exactly what your jacket will look like before you buy
              </p>
            </div>
            <div>
              <div style={{ fontSize: '20px', marginBottom: '8px' }}>Complete Control</div>
              <p style={{ fontSize: '13px', color: COLORS.textSecondary }}>
                Choose your color, material, hardware, and more
              </p>
            </div>
            <div>
              <div style={{ fontSize: '20px', marginBottom: '8px' }}>Premium Quality</div>
              <p style={{ fontSize: '13px', color: COLORS.textSecondary }}>
                Hand-stitched in Sialkot using full-grain leather
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
