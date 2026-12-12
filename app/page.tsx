"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";

const products = [
  {
    id: 1,
    name: "Sunset Orange",
    category: "ORANGE",
    description: "A bold citrus-inspired burst of sunshine.",
    price: 149,
    image: "/images/orange.png",
    background: "orange",
    note: "BRIGHT. BOLD. CITRUS.",
  },
  {
    id: 2,
    name: "Berry Blast",
    category: "BERRY",
    description: "A playful berry-inspired flavour made to stand out.",
    price: 149,
    image: "/images/Berry.png",
    background: "berry",
    note: "JUICY. PLAYFUL. VIBRANT.",
  },
  {
    id: 3,
    name: "Lime Riot",
    category: "LIME",
    description: "A crisp lime-inspired kick of fresh energy.",
    price: 149,
    image: "/images/Lime.png",
    background: "lime",
    note: "CRISP. FRESH. FEARLESS.",
  },
];

type Product = (typeof products)[number];

type CartItem = {
  product: Product;
  quantity: number;
};

export default function Home() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState("ALL");
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [flavour, setFlavour] = useState(products[0].name);
  const [quantity, setQuantity] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = checkoutOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [checkoutOpen]);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "ALL") return products;

    return products.filter((product) => product.category === activeFilter);
  }, [activeFilter]);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  function addToCart(product: Product) {
    setCart((current) => {
      const existing = current.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { product, quantity: 1 }];
    });

    setCartOpen(true);
  }

  function changeQuantity(id: number, amount: number) {
    setCart((current) =>
      current
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function startCheckout() {
    if (cart.length === 0) return;

    setFlavour(cart[0].product.name);
    setQuantity(cart.reduce((total, item) => total + item.quantity, 0));
    setCartOpen(false);
    setCheckoutOpen(true);
    setError("");
    setSuccess("");
  }

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitting(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName,
          phone,
          flavour,
          quantity,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(result.message || "We couldn't save your order.");
        return;
      }

      setSuccess(
        `Thank you, ${customerName}. Your order has been received!`
      );

      setCart([]);
      setCustomerName("");
      setPhone("");
      setQuantity(1);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="fizzora">
      {/* NAVBAR */}
      <header className={`site-nav ${scrolled ? "is-scrolled" : ""}`}>
        <a className="brand-logo" href="#home">
          FIZZORA
          <i />
        </a>

        <nav className={`nav-menu ${menuOpen ? "nav-menu-open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          <a href="#collection" onClick={() => setMenuOpen(false)}>Collection</a>
          <a href="#flavours" onClick={() => setMenuOpen(false)}>Flavours</a>
        </nav>

        <div className="nav-right">
          <button
            className="bag-button"
            onClick={() => setCartOpen((value) => !value)}
          >
            BAG <span>{cartCount}</span>
          </button>

          <a href="#collection" className="nav-cta">
            DISCOVER FIZZORA <span>↗</span>
          </a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "×" : "☰"}
        </button>
      </header>

      {/* CART DRAWER */}
      {cartOpen && (
        <div
          className="cart-backdrop"
          onClick={() => setCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cart-title">
              <div>
                <span className="micro-label">YOUR FIZZORA PICKS</span>
                <h2>Your bag<span>.</span></h2>
              </div>

              <button
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                ×
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <span>✳</span>
                <h3>Your bag is feeling empty.</h3>
                <p>Find a flavour that feels like you.</p>
                <button onClick={() => setCartOpen(false)}>
                  Explore flavours ↗
                </button>
              </div>
            ) : (
              <>
                <div className="cart-list">
                  {cart.map((item) => (
                    <article
                      className="cart-product"
                      key={item.product.id}
                    >
                      <div className={`cart-thumb ${item.product.background}`}>
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                        />
                      </div>

                      <div className="cart-product-info">
                        <span>{item.product.category}</span>
                        <h3>{item.product.name}</h3>
                        <strong>₹{item.product.price}</strong>

                        <div className="quantity-control">
                          <button
                            onClick={() =>
                              changeQuantity(item.product.id, -1)
                            }
                            aria-label="Decrease quantity"
                          >
                            −
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              changeQuantity(item.product.id, 1)
                            }
                            aria-label="Increase quantity"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        className="remove-item"
                        onClick={() =>
                          changeQuantity(
                            item.product.id,
                            -item.quantity
                          )
                        }
                        aria-label={`Remove ${item.product.name}`}
                      >
                        ×
                      </button>
                    </article>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>₹{cartTotal}</strong>
                  </div>

                  <small>
                    Delivery charges, if any, will be confirmed separately.
                  </small>

                  <button onClick={startCheckout}>
                    CONTINUE TO ORDER <span>↗</span>
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-glow hero-glow-one" />
        <div className="hero-glow hero-glow-two" />
        <div className="hero-grain" />

        <div className="hero-content">
          <div className="hero-tag">
            <span />
            THE ART OF FEELING FRESH
          </div>

          <h1>
            GOOD
            <br />
            MOOD.
            <br />
            GREAT <em>FIZZ.</em>
          </h1>

          <p className="hero-description">
            A little colour. A little sparkle.
            <br />
            A whole lot of personality in every flavour.
          </p>

          <div className="hero-buttons">
            <a href="#collection" className="primary-button">
              EXPLORE THE COLLECTION <span>↗</span>
            </a>

            <a href="#story" className="text-button">
              THE FIZZORA STORY ↘
            </a>
          </div>

          {/* <div className="hero-bottom-note">
            <span>01 / 03</span>
            <span>POP YOUR MOOD. SIP THE VIBE.</span>
          </div> */}
        </div>

        {/* ONLY ONE HERO IMAGE */}
        <div className="hero-visual">
          <div className="hero-image-glow" />
          <div className="hero-image-ring hero-ring-one" />
          <div className="hero-image-ring hero-ring-two" />

          <img
            className="hero-main-image"
            src="/images/hero.png"
            alt="FIZZORA Sunset Orange sparkling soda with orange fruit and ice"
          />
          {/*
          <div className="hero-image-label">
            <span className="label-dot" />
            THE ORIGINAL FIZZORA
          </div>

          <div className="hero-image-sticker">
            <span>F.</span>
            <small>FEEL THE<br />FRESHNESS</small>
          </div>
          */}
        </div>

        {/* <div className="hero-vertical">
          A NEW KIND OF REFRESHMENT — 2026
        </div> */}

        <a href="#collection" className="hero-scroll">
          SCROLL TO EXPLORE <span>↓</span>
        </a>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-track">
          {Array.from({ length: 6 }).map((_, index) => (
            <span key={index}>
              FIND YOUR FIZZ <b>✳</b> GOOD VIBES ONLY <b>✳</b> MAKE IT POP <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      {/* COLLECTION */}
      <section className="collection section-wrap" id="collection">
        {/*
        <div className="section-topline">
          <span className="micro-label">01 — THE COLLECTION</span>
          <span className="section-side-note">
            THREE FLAVOURS. THREE PERSONALITIES.
          </span>
        </div>
        */}

        <div className="collection-heading">
          <h2>
            Meet the
            <br />
            <em>good stuff.</em>
          </h2>

          <p>
            Every mood has a flavour.
            <br />
            Which one are you today?
          </p>
        </div>

        <div className="filter-row">
          <span>SHOP BY FLAVOUR</span>

          <div>
            {["ALL", "ORANGE", "BERRY", "LIME"].map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? "active" : ""}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <article
              className={`product-tile ${product.background}`}
              key={product.id}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="tile-top">
                <span>FIZZORA / 0{product.id}</span>
                <span>✳</span>
              </div>

              <div className="tile-art">
                <div className="tile-halo" />
                <img src={product.image} alt={product.name} />
                <span className="tile-number">0{product.id}</span>
              </div>

              <div className="tile-info">
                <span className="tile-note">{product.note}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>

                <div className="tile-bottom">
                  <strong>
                    ₹{product.price}
                    <small> / CAN</small>
                  </strong>

                  <button onClick={() => addToCart(product)}>
                    ADD TO BAG <span>＋</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BRAND STORY */}
      <section className="story" id="story">
        <div className="story-image">
          <img
            src="/images/hero.png"
            alt="FIZZORA Sunset Orange brand visual"
          />

          <div className="story-image-caption">
            <span>FIZZORA ORIGINALS</span>
            <span>EST. 2026</span>
          </div>
        </div>

        <div className="story-copy">
          <span className="micro-label">02 — A LITTLE ABOUT US</span>

          <h2>
            Not just a drink.
            <br />
            A whole <em>feeling.</em>
          </h2>

          <p>
            We believe the little moments deserve a little more colour.
            FIZZORA is an original beverage brand concept built around
            vibrant flavour identities, playful energy and everyday
            celebrations.
          </p>

          <a href="#flavours" className="story-link">
            GET TO KNOW OUR FLAVOURS <span>↗</span>
          </a>

          <div className="story-signature">F.</div>
        </div>
      </section>

      {/* FLAVOUR EDITORIAL */}
      <section className="flavour-editorial" id="flavours">
        <div className="section-wrap">
          <div className="section-topline">
            <span className="micro-label">03 — THE FLAVOUR EDIT</span>
            <span className="section-side-note">
              PICK YOUR PERSONALITY
            </span>
          </div>

          <h2 className="editorial-title">
            What's your
            <br />
            <em>kind of vibe?</em>
          </h2>

          <div className="flavour-row flavour-orange">
            <div className="flavour-photo">
              <img src="/images/orange.png" alt="Sunset Orange soda" />
              <span className="photo-index">01</span>
            </div>

            <div className="flavour-text">
              <span>THE SUNSHINE ONE / ORANGE</span>
              <h3>
                Meet your
                <br />
                <em>bright side.</em>
              </h3>
              <p>
                A sunny citrus-inspired personality for golden hours
                and spontaneous plans.
              </p>
              <button onClick={() => addToCart(products[0])}>
                ADD SUNSET ORANGE ↗
              </button>
            </div>
          </div>

          <div className="flavour-row flavour-berry">
            <div className="flavour-photo">
              <img src="/images/Berry.png" alt="Berry Blast soda" />
              <span className="photo-index">02</span>
            </div>

            <div className="flavour-text">
              <span>THE PLAYFUL ONE / BERRY</span>
              <h3>
                A little
                <br />
                <em>extra colour.</em>
              </h3>
              <p>
                A vibrant berry-inspired mood for the moments that
                refuse to be ordinary.
              </p>
              <button onClick={() => addToCart(products[1])}>
                ADD BERRY BLAST ↗
              </button>
            </div>
          </div>

          <div className="flavour-row flavour-lime">
            <div className="flavour-photo">
              <img src="/images/Lime.png" alt="Lime Riot soda" />
              <span className="photo-index">03</span>
            </div>

            <div className="flavour-text">
              <span>THE BOLD ONE / LIME</span>
              <h3>
                Fresh energy.
                <br />
                <em>Full volume.</em>
              </h3>
              <p>
                A crisp lime-inspired attitude for people who like
                to keep things lively.
              </p>
              <button onClick={() => addToCart(products[2])}>
                ADD LIME RIOT ↗
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta">
        <div className="cta-spark cta-spark-one">✳</div>
        <div className="cta-spark cta-spark-two">✦</div>

        <span className="micro-label">YOUR MOMENT. YOUR FLAVOUR.</span>

        <h2>
          POP YOUR MOOD.
          <br />
          <em>SIP THE VIBE.</em>
        </h2>

        <a href="#collection">
          FIND YOUR FIZZ <span>↗</span>
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="brand-logo">
              FIZZORA<i />
            </a>

            <p>
              POP YOUR MOOD.
              <br />
              SIP THE VIBE.
            </p>
          </div>

          <div className="footer-column">
            <span>EXPLORE</span>
            <a href="#home">Home</a>
            <a href="#story">Our story</a>
            <a href="#collection">Collection</a>
            <a href="#flavours">Flavours</a>
          </div>

          <div className="footer-column">
            <span>THE COLLECTION</span>
            <a href="#flavours">Sunset Orange</a>
            <a href="#flavours">Berry Blast</a>
            <a href="#flavours">Lime Riot</a>
          </div>

          <div className="footer-column">
            <span>MORE</span>
            <a href="/admin/login">Admin login ↗</a>
            <a href="mailto:hello@fizzora.example">Contact</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 FIZZORA — ORIGINAL BRAND CONCEPT</span>
          <span>MADE FOR GOOD MOMENTS.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

      {/* CHECKOUT MODAL */}
      {checkoutOpen && (
        <div
          className="checkout-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setCheckoutOpen(false);
            }
          }}
        >
          <section
            className="checkout-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="checkout-heading"
          >
            <button
              className="checkout-x"
              onClick={() => setCheckoutOpen(false)}
              aria-label="Close checkout"
            >
              ×
            </button>

            {success ? (
              <div className="checkout-success">
                <span>✓</span>
                <small>ORDER RECEIVED</small>

                <h2>
                  You're in
                  <br />
                  <em>the vibe.</em>
                </h2>

                <p>{success}</p>

                <button
                  onClick={() => {
                    setCheckoutOpen(false);
                    setSuccess("");
                  }}
                >
                  BACK TO FIZZORA ↗
                </button>
              </div>
            ) : (
              <>
                <span className="micro-label">
                  LET'S MAKE IT OFFICIAL
                </span>

                <h2 id="checkout-heading">
                  Your next
                  <br />
                  <em>good moment.</em>
                </h2>

                <p className="checkout-description">
                  Fill in your details to submit your order request.
                </p>

                <form onSubmit={submitOrder}>
                  <label htmlFor="name">YOUR NAME</label>
                  <input
                    id="name"
                    value={customerName}
                    onChange={(event) =>
                      setCustomerName(event.target.value)
                    }
                    placeholder="Your full name"
                    minLength={2}
                    maxLength={60}
                    required
                  />

                  <label htmlFor="phone">PHONE NUMBER</label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    value={phone}
                    onChange={(event) =>
                      setPhone(
                        event.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                    placeholder="10-digit mobile number"
                    pattern="[6-9][0-9]{9}"
                    required
                  />

                  <label htmlFor="flavour">CHOOSE YOUR FLAVOUR</label>
                  <select
                    id="flavour"
                    value={flavour}
                    onChange={(event) => setFlavour(event.target.value)}
                  >
                    {products.map((product) => (
                      <option key={product.id} value={product.name}>
                        {product.name}
                      </option>
                    ))}
                  </select>

                  <label htmlFor="quantity">QUANTITY</label>
                  <input
                    id="quantity"
                    type="number"
                    min="1"
                    max="20"
                    value={quantity}
                    onChange={(event) =>
                      setQuantity(
                        Math.max(
                          1,
                          Math.min(20, Number(event.target.value))
                        )
                      )
                    }
                    required
                  />

                  <div className="checkout-total">
                    <span>ESTIMATED TOTAL</span>
                    <strong>
                      ₹
                      {(products.find((item) => item.name === flavour)
                        ?.price || 149) * quantity}
                    </strong>
                  </div>

                  {error && (
                    <p className="checkout-error" role="alert">
                      {error}
                    </p>
                  )}

                  <button
                    className="submit-order"
                    type="submit"
                    disabled={submitting}
                  >
                    {submitting ? "SUBMITTING..." : "PLACE ORDER"}
                    <span>↗</span>
                  </button>

                  <small className="checkout-footnote">
                    Demo order request only. No online payment is collected.
                  </small>
                </form>
              </>
            )}
          </section>
        </div>
      )}
    </main>
  );
}