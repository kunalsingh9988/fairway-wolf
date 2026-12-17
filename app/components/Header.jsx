"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { products, productOrder } from "@/lib/products";
import { MenuIcon, CartIcon, CloseIcon, LogoGlyph, ArrowIcon } from "./Icons";
import ProductBox from "./ProductBox";

const TICKER = [
  "FOR GOLF DAYS AND DAYS OFF",
  "JOIN THE PACK FOR PRODUCT UPDATES",
  "REAL GOLF. REAL LIFE.",
  "POCKET-SIZED SUPPLEMENTS",
  "EXPLORE THE FAIRWAY WOLF LINEUP",
  "FOR GOLF DAYS AND DAYS OFF",
  "JOIN THE PACK FOR PRODUCT UPDATES",
  "REAL GOLF. REAL LIFE.",
  "POCKET-SIZED SUPPLEMENTS",
  "EXPLORE THE FAIRWAY WOLF LINEUP",
];

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [cart, setCart] = useState(false);
  const [items, setItems] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [paused, setPaused] = useState(false);
  const pathname = usePathname();
  const overHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > (overHero ? window.innerHeight - 160 : 20));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overHero]);

  const solid = scrolled || !overHero;

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const add = (e) => {
      setItems((cur) => {
        const i = cur.findIndex((x) => x.slug === e.detail.slug);
        if (i > -1) {
          const next = [...cur];
          next[i] = { ...next[i], qty: next[i].qty + 1 };
          return next;
        }
        return [...cur, { slug: e.detail.slug, qty: 1 }];
      });
      setCart(true);
    };
    window.addEventListener("fw:add", add);
    return () => window.removeEventListener("fw:add", add);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu || cart ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [menu, cart]);

  const total = items.reduce((s, i) => s + i.qty * 74.97, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <div className={`topzone ${scrolled ? "scrolled" : ""}`}>
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track" style={paused ? { animationPlayState: "paused" } : undefined}>
            {[0, 1].map((k) => (
              <div className="marquee__set" key={k}>
                {TICKER.map((t, i) => (
                  <span key={i}>
                    {t} <i>✦</i>
                  </span>
                ))}
              </div>
            ))}
          </div>
          <button className="marquee__pause" aria-label={paused ? "Play announcements" : "Pause announcements"} onClick={() => setPaused(!paused)}>
            {paused ? (
              <svg viewBox="0 0 12 12" fill="currentColor"><path d="M2 1l9 5-9 5z" /></svg>
            ) : (
              <svg viewBox="0 0 12 12" fill="currentColor"><rect x="1" y="1" width="3.6" height="10" rx="1" /><rect x="7.4" y="1" width="3.6" height="10" rx="1" /></svg>
            )}
          </button>
        </div>

        <header className={`header ${solid ? "header--solid" : ""}`}>
        <div className="header__side">
          <button className="header__btn" aria-label="Open menu" onClick={() => setMenu(true)}>
            <MenuIcon />
          </button>
          <nav className="header__links">
            <Link href="/">Home</Link>
            <Link href="/shop">Catalog</Link>
            <a href="mailto:hello@fairwaywolf.co">Contact</a>
          </nav>
        </div>
        <Link href="/" className="header__logo" aria-label="Fairway Wolf home">
          <LogoGlyph />
          <span>FAIRWAY WOLF<span className="reg">®</span></span>
        </Link>
        <div className="header__side">
          <Link href="/account" className="header__btn" aria-label="Account" style={{ padding: "0 6px" }}>
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1.4-4 4.2-6 7.5-6s6.1 2 7.5 6" /></svg>
          </Link>
          <button className="header__btn" aria-label="Open cart" onClick={() => setCart(true)} style={{ position: "relative" }}>
            <CartIcon />
            {count > 0 && (
            <span
              style={{
                position: "absolute", top: 12, right: 8, background: "var(--mint)", color: "var(--ink)",
                fontSize: 10, fontWeight: 900, borderRadius: 999, minWidth: 17, height: 17,
                display: "grid", placeItems: "center", border: "1.5px solid var(--ink)",
              }}
            >
              {count}
            </span>
          )}
          </button>
        </div>
      </header>
      </div>

      {/* MENU DRAWER */}
      <div className={`drawer ${menu ? "open" : ""}`} aria-hidden={!menu}>
        <div className="drawer__scrim" onClick={() => setMenu(false)} />
        <div className="drawer__panel" role="dialog" aria-label="Menu">
          <div className="drawer__head">
            <button className="header__btn" aria-label="Close menu" onClick={() => setMenu(false)}>
              <CloseIcon />
            </button>
            <Link href="/" className="header__logo" style={{ color: "var(--white)" }}>
              <LogoGlyph color="#6EE7B7" />
              <span>FAIRWAY WOLF<span className="reg">®</span></span>
            </Link>
            <button className="header__btn" aria-label="Open cart" onClick={() => { setMenu(false); setCart(true); }}>
              <CartIcon />
            </button>
          </div>
          <nav className="menu-prods">
            {productOrder.map((slug) => {
              const p = products[slug];
              return (
                <Link key={slug} href={`/products/${slug}`} className="menu-prod">
                  <span>
                    <span className="menu-prod__name">
                      {p.name}
                      <br />
                      IN A STRIP®
                    </span>
                    <span className="menu-prod__tag" style={{ display: "block" }}>{p.menuTag}</span>
                  </span>
                  <span className="menu-prod__art">
                    <ProductBox product={p} shadow={false} />
                  </span>
                </Link>
              );
            })}
          </nav>
          <nav className="menu-links">
            <Link href="/reviews" className="menu-link"><b>Reviews</b><span>★★★★★ 10,000+</span></Link>
            <Link href="/science" className="menu-link"><b>Science</b><span>Patented Tech</span></Link>
            <Link href="/account" className="menu-link"><b>Account</b><span>Login / Manage</span></Link>
          </nav>
          <div className="menu-foot">
            <div className="menu-foot__row">
              <Link href="/store-locator">STORE LOCATOR</Link>
              <span>·</span>
              <a href="mailto:hello@fairwaywolf.co">CONTACT</a>
            </div>
            <Link href="/shop" className="btn btn--block" onClick={() => setMenu(false)}>
              GET 50% OFF FIRST BOX <ArrowIcon />
            </Link>
          </div>
        </div>
      </div>

      {/* CART DRAWER */}
      <div className={`drawer drawer--right ${cart ? "open" : ""}`} aria-hidden={!cart}>
        <div className="drawer__scrim" onClick={() => setCart(false)} />
        <div className="drawer__panel" role="dialog" aria-label="Cart">
          <div className="drawer__head">
            <button className="header__btn" aria-label="Close cart" onClick={() => setCart(false)}>
              <CloseIcon />
            </button>
            <span className="header__logo" style={{ color: "var(--ink)" }}>
              Your Bag {count > 0 && `(${count})`}
            </span>
            <span />
          </div>
          <div className="cart__body">
            {items.length === 0 ? (
              <div className="cart__empty">
                <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22, color: "var(--ink)" }}>
                  Your bag is empty.
                </p>
                <p style={{ marginTop: 8 }}>Time to stock up for the round.</p>
                <Link href="/shop" className="btn btn--sm" style={{ marginTop: 22 }} onClick={() => setCart(false)}>
                  SHOP FAIRWAY WOLF
                </Link>
              </div>
            ) : (
              items.map((it) => {
                const p = products[it.slug];
                return (
                  <div className="cart-item" key={it.slug}>
                    <div style={{ background: p.cardBg, borderRadius: 10, padding: 4 }}>
                      <ProductBox product={p} shadow={false} />
                    </div>
                    <div>
                      <div className="cart-item__name">{p.name} IN A STRIP®</div>
                      <div className="cart-item__meta">
                        3-Pack · 90-day supply · Qty {it.qty}
                      </div>
                      <button
                        style={{ fontSize: 12, color: "var(--grey)", textDecoration: "underline", marginTop: 4 }}
                        onClick={() => setItems((c) => c.filter((x) => x.slug !== it.slug))}
                      >
                        Remove
                      </button>
                    </div>
                    <div className="cart-item__price">${(74.97 * it.qty).toFixed(2)}</div>
                  </div>
                );
              })
            )}
          </div>
          {items.length > 0 && (
            <div className="cart__foot">
              <div className="cart__total">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="btn btn--block">CHECKOUT <ArrowIcon /></button>
              <p className="cart__note">Free shipping · 60-day money-back guarantee</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
