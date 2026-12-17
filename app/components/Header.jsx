"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { products, productOrder } from "@/lib/products";
import { MenuIcon, CartIcon, CloseIcon, LogoGlyph, ArrowIcon } from "./Icons";
import ProductBox from "./ProductBox";

const TICKER = [
  "FREE SHIPPING ON ALL ORDERS",
  "5X FASTER ABSORPTION",
  "DISSOLVES IN 30 SECONDS",
  "OVER 2M STRIPS SOLD",
  "FREE SHIPPING ON ALL ORDERS",
  "5X FASTER ABSORPTION",
  "DISSOLVES IN 30 SECONDS",
  "OVER 2M STRIPS SOLD",
];

export default function Header() {
  const [menu, setMenu] = useState(false);
  const [cart, setCart] = useState(false);
  const [items, setItems] = useState([]);
  const [scrolled, setScrolled] = useState(false);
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
          <div className="marquee__track">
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
        </div>

        <header className={`header ${solid ? "header--solid" : ""}`}>
        <button className="header__btn" aria-label="Open menu" onClick={() => setMenu(true)}>
          <MenuIcon />
        </button>
        <Link href="/" className="header__logo" aria-label="Fairy Wolf home">
          <LogoGlyph />
          FairyWolf<span className="reg">®</span>
        </Link>
        <button className="header__btn" aria-label="Open cart" onClick={() => setCart(true)} style={{ position: "relative" }}>
          <CartIcon />
          {count > 0 && (
            <span
              style={{
                position: "absolute", top: 12, right: 8, background: "var(--gold)", color: "var(--ink)",
                fontSize: 10, fontWeight: 900, borderRadius: 999, minWidth: 17, height: 17,
                display: "grid", placeItems: "center", border: "1.5px solid var(--ink)",
              }}
            >
              {count}
            </span>
          )}
        </button>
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
              <LogoGlyph color="#a875ff" />
              FairyWolf<span className="reg">®</span>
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
              <a href="mailto:hello@fairywolf.co">CONTACT</a>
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
              Your Den {count > 0 && `(${count})`}
            </span>
            <span />
          </div>
          <div className="cart__body">
            {items.length === 0 ? (
              <div className="cart__empty">
                <p style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 22, color: "var(--ink)" }}>
                  Your den is empty.
                </p>
                <p style={{ marginTop: 8 }}>Time to stock up on magic.</p>
                <Link href="/shop" className="btn btn--sm" style={{ marginTop: 22 }} onClick={() => setCart(false)}>
                  SHOP FAIRY WOLF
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
