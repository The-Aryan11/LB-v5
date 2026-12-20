import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronRight,
  Clock3,
  Heart,
  Instagram,
  MapPin,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  IMAGES,
  PRODUCTS,
  formatPrice,
  type CartItem,
  type Product,
} from './data/products';

interface ProductCardProps {
  product: Product;
  index: number;
  onAdd: (product: Product) => void;
}

function ProductCard({ product, index, onAdd }: ProductCardProps) {
  return (
    <article
      className="product-card"
      style={{ animationDelay: `${Math.min(index, 8) * 50}ms` }}
    >
      <div className="product-image-wrap">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div className="image-wash" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <button
          className="quick-add"
          onClick={() => onAdd(product)}
          aria-label={`Add ${product.name} to bag`}
        >
          <Plus size={18} />
        </button>
      </div>
      <div className="product-info">
        <div>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
        </div>
        <div className="product-meta">
          <span>{product.priceLabel}</span>
          <button onClick={() => onAdd(product)}>
            Add to bag <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    'Full bakery collection'
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const visibleProducts = useMemo(
    () =>
      selectedCategory === 'Full bakery collection'
        ? PRODUCTS
        : PRODUCTS.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  );

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const knownTotal = cart.reduce(
    (sum, item) => sum + (item.price ?? 0) * item.quantity,
    0
  );
  const hasTbaItems = cart.some((item) => item.price === undefined);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  const scrollToCollection = () => {
    document
      .getElementById('collection')
      ?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const addToCart = (product: Product) => {
    setCart((prev) =>
      prev.find((item) => item.id === product.id)
        ? prev.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...prev, { ...product, quantity: 1 }]
    );
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev.flatMap((item) => {
        if (item.id !== id) return [item];
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? [{ ...item, quantity: nextQty }] : [];
      })
    );
  };

  const whatsappUrl = useMemo(() => {
    const lines = cart.map(
      (item) =>
        `${item.quantity} × ${item.name} — ${
          item.price ? formatPrice(item.price * item.quantity) : 'TBA'
        }`
    );
    const totalLine = hasTbaItems
      ? `Total payable: ${formatPrice(knownTotal)} + TBA items (please confirm)`
      : `Total payable: ${formatPrice(knownTotal)}`;
    const message = `Hello Lavenshine Blossom!%0A%0AI would like to place this order:%0A${lines
      .map((line) => `• ${line}`)
      .join('%0A')}%0A%0A${totalLine}%0A%0APlease confirm availability and delivery details.`;
    return `https://wa.me/916203267450?text=${message}`;
  }, [cart, hasTbaItems, knownTotal]);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#fbf8f0] text-[#4a1628]">
      <div className="announcement-bar">
        <span className="announcement-dot" />
        <span>A Bloom of Sweet Indulgence</span>
        <span className="announcement-divider" />
        <span>100% Pure Veg</span>
        <Sparkles size={13} strokeWidth={1.5} />
      </div>

      <header className="site-header">
        <button
          className="brand-lockup"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <span className="brand-script">L</span>
          <span className="brand-name">
            Lavenshine <em>Blossom</em>
          </span>
        </button>

        <nav className={`main-nav ${isMenuOpen ? 'is-open' : ''}`}>
          <button onClick={scrollToCollection}>The collection</button>
          <button
            onClick={() => {
              setSelectedCategory('LB Special');
              scrollToCollection();
            }}
          >
            LB specials
          </button>
          <button
            onClick={() => {
              setSelectedCategory('Tiramisu');
              scrollToCollection();
            }}
          >
            Tiramisu bar
          </button>
          <button
            onClick={() => {
              document
                .getElementById('story')
                ?.scrollIntoView({ behavior: 'smooth' });
              setIsMenuOpen(false);
            }}
          >
            Our story
          </button>
        </nav>

        <div className="header-actions">
          <button
            className="bag-button"
            onClick={() => setIsCartOpen(true)}
            aria-label={`Open cart with ${itemCount} items`}
          >
            <ShoppingBag size={18} strokeWidth={1.7} />
            <span className="bag-label">Your bag</span>
            <span className="bag-count">
              {itemCount.toString().padStart(2, '0')}
            </span>
          </button>
          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label="Toggle navigation"
          >
            {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero-section">
          <div className="hero-orbit hero-orbit-one" />
          <div className="hero-orbit hero-orbit-two" />

          <div className="hero-copy reveal-up">
            <p className="eyebrow">
              <span /> Patisserie · Bakeshop · Pure veg <span />
            </p>
            <h1>
              Where every
              <br />
              <i>crumb</i> blooms.
            </h1>
            <p className="hero-description">
              Hand-finished cakes, delicate pastries and little celebrations,
              made to turn an ordinary moment into something worth remembering.
            </p>
            <button className="primary-button" onClick={scrollToCollection}>
              Explore the collection <ArrowRight size={16} />
            </button>
          </div>

          <div className="hero-art reveal-up delay-one">
            <div className="hero-image-frame">
              <img
                src={IMAGES.chocolate}
                alt="Chocolate celebration cake"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hero-sticker">
              <span>Made with</span>
              <strong>♥</strong>
              <span>in India</span>
            </div>
            <div className="hero-caption">
              <span>01</span>
              <span>Signature chocolate · from the kitchen</span>
            </div>
          </div>

          <div className="hero-scroll">
            <ArrowDown size={15} />
            <span>Scroll to savour</span>
          </div>
        </section>

        <section className="marquee-band" aria-label="Bakery highlights">
          <div className="marquee-track">
            <span>Handcrafted with heart</span>
            <i>✦</i>
            <span>Freshly baked joy</span>
            <i>✦</i>
            <span>Pure vegetarian bakery</span>
            <i>✦</i>
            <span>Handcrafted with heart</span>
            <i>✦</i>
            <span>Freshly baked joy</span>
            <i>✦</i>
            <span>Pure vegetarian bakery</span>
            <i>✦</i>
          </div>
        </section>

        <section className="collection-section" id="collection">
          <div className="section-intro">
            <div>
              <p className="eyebrow eyebrow-left">
                The good things <span />
              </p>
              <h2>
                Made to be
                <br />
                <i>remembered.</i>
              </h2>
            </div>
            <p className="intro-note">
              A little something for every kind of sweet tooth. From signature
              cakes to coffee-hour companions, find your next favourite here.
            </p>
          </div>

          <div
            className="category-row"
            role="tablist"
            aria-label="Product categories"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                className={selectedCategory === category ? 'active' : ''}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
                <span>
                  {category === 'Full bakery collection'
                    ? PRODUCTS.length
                    : PRODUCTS.filter((item) => item.category === category)
                        .length}
                </span>
              </button>
            ))}
          </div>

          <div className="product-grid">
            {visibleProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                onAdd={addToCart}
              />
            ))}
          </div>
        </section>

        <section className="story-section" id="story">
          <div className="story-image">
            <img
              src={IMAGES.pastries}
              alt="Fresh pastries arranged on a bakery counter"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="story-content">
            <p className="eyebrow eyebrow-left">
              The Lavenshine way <span />
            </p>
            <h2>
              A little <i>magic,</i>
              <br />
              made daily.
            </h2>
            <p>
              At Lavenshine Blossom, baking is our love language. Every layer is
              mixed, baked and finished by hand, with the kind of care you can
              taste in the first bite.
            </p>
            <div className="story-values">
              <div>
                <strong>01</strong>
                <span>
                  Small-batch
                  <br />
                  baking
                </span>
              </div>
              <div>
                <strong>02</strong>
                <span>
                  Pure veg,
                  <br />
                  always
                </span>
              </div>
              <div>
                <strong>03</strong>
                <span>
                  Made for
                  <br />
                  moments
                </span>
              </div>
            </div>
            <button className="text-button" onClick={scrollToCollection}>
              Discover the full collection <ArrowRight size={16} />
            </button>
          </div>
        </section>

        <section className="closing-section">
          <div className="closing-flower">✦</div>
          <p className="eyebrow">Your next sweet memory</p>
          <h2>
            Save room for
            <br />
            <i>something lovely.</i>
          </h2>
          <p>
            Browse the collection, choose your favourites and let us take care
            of the delicious part.
          </p>
          <button
            className="primary-button light-button"
            onClick={scrollToCollection}
          >
            Shop the bakes <ArrowRight size={16} />
          </button>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <img
            src="/photo_2026-12-21_01-04-17.jpg"
            alt="Lavenshine Blossom bakery logo"
            referrerPolicy="no-referrer"
          />
          <div>
            <span>Lavenshine Blossom</span>
            <small>A bloom of sweet indulgence</small>
          </div>
        </div>
        <div className="footer-links">
          <span>
            <MapPin size={14} /> Made with love in India
          </span>
          <span>
            <Clock3 size={14} /> Freshly baked, always
          </span>
          <span>
            <Instagram size={14} /> Follow our bakes
          </span>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Lavenshine Blossom Bakery</span>
          <span>Pure veg · Made to order</span>
        </div>
      </footer>

      {isCartOpen && (
        <div
          className="cart-backdrop"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      <aside
        className={`cart-drawer ${isCartOpen ? 'is-open' : ''}`}
        aria-label="Your shopping bag"
      >
        <div className="cart-header">
          <div>
            <p className="eyebrow eyebrow-left">
              Your sweet order <span />
            </p>
            <h2>
              Your bag{' '}
              <small>{itemCount.toString().padStart(2, '0')}</small>
            </h2>
          </div>
          <button
            className="close-button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close cart"
          >
            <X size={21} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-icon">
              <Heart size={24} />
            </div>
            <h3>Your bag is waiting.</h3>
            <p>
              Choose something lovely from the collection and it will appear
              here.
            </p>
            <button
              className="text-button"
              onClick={() => {
                setIsCartOpen(false);
                scrollToCollection();
              }}
            >
              Browse the bakes <ArrowRight size={16} />
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                  />
                  <div className="cart-item-details">
                    <div>
                      <h3>{item.name}</h3>
                      <span>{item.priceLabel}</span>
                    </div>
                    <div className="quantity-control">
                      <button
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Remove one ${item.name}`}
                      >
                        <Minus size={13} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Add one ${item.name}`}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div>
                <span>Known total</span>
                <strong>{formatPrice(knownTotal)}</strong>
              </div>
              {hasTbaItems && (
                <p>
                  Some selected pieces are TBA. We’ll confirm their prices on
                  WhatsApp before finalising your order.
                </p>
              )}
              <a
                className="whatsapp-button"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Checkout on WhatsApp</span>
                <ArrowRight size={17} />
              </a>
              <span className="secure-note">
                <Check size={13} /> Order summary will be pre-filled for you
              </span>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
