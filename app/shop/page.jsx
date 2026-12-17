import Link from "next/link";
import { products, productOrder } from "@/lib/products";
import ProductBox from "../components/ProductBox";
import { Stars, ArrowIcon, KitArt, BIcon } from "../components/Icons";

export const metadata = { title: "Shop Fairy Wolf — Sleep, Energy, Beauty & Essentials Oral Strips" };

export default function Shop() {
  return (
    <main>
      <section className="shophero">
        <p className="eyebrow" style={{ color: "var(--pixie-deep)" }}>YOUR WILD SIDEKICKS</p>
        <h1 className="h-big">BETTER DAYS,<br />ONE STRIP AT A TIME.</h1>
        <span className="serif-i">Four delicious flavors of feeling good.</span>
        <div style={{ marginTop: 26 }}>
          <Link href="#kit" className="btn">GET THEM ALL <ArrowIcon /></Link>
        </div>
        <span className="guarantee">60-DAY MONEY BACK GUARANTEE</span>
      </section>

      <div className="pcards" style={{ borderTop: "2px solid var(--ink)", borderBottom: "2px solid var(--ink)" }}>
        {productOrder.map((slug) => {
          const p = products[slug];
          return (
            <Link key={slug} href={`/products/${slug}`} className="pcard" style={{ background: p.cardBg, color: p.cardInk }}>
              <div className="pcard__art">
                <svg className="swirl" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <circle key={i} cx="100" cy="100" r={96 - i * 14} fill="none" stroke={p.cardInk} strokeWidth="7" opacity=".28" />
                  ))}
                </svg>
                <div className="pcard__box"><ProductBox product={p} /></div>
              </div>
              <div className="pcard__body">
                <div className="pcard__time" style={{ color: p.cardLabel }}>{p.time} · {p.timeUse}</div>
                <h3 className="pcard__head">{p.shopHeadline.join(" ")}</h3>
                <div className="pcard__flavor">{p.flavor.replace(" Flavor", "")}</div>
                <div className="pcard__rate"><Stars /><span>{p.rating} ({p.reviews} reviews)</span></div>
                <p className="pcard__copy">{p.shopDesc}<sup>†</sup></p>
                <div className="pcard__foot">
                  <span className="pcard__price">FROM {p.priceFrom}</span>
                  <span className="pcard__cta">SHOP {p.short} <ArrowIcon width={16} /></span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      <section className="section bundle" id="kit">
        <div className="bundle__grid">
          <div>
            <p className="eyebrow" style={{ color: "var(--pixie-deep)" }}>SIMPLIFY YOUR RITUAL</p>
            <h2 className="h-big h-display" style={{ marginTop: 14 }}>YOUR COMEBACK<br />STARTS NOW.</h2>
            <p className="lede" style={{ marginTop: 14 }}>
              20+ vitamins and supplements. For better sleep, all-day energy, and a healthy mind &amp; body.<sup>†</sup>
            </p>
            <div className="bundle__list">
              <div className="bundle__item"><BIcon.moon /><div><b>30× MOONLIT SLEEP STRIPS</b><p>Fall asleep faster, stay asleep, wake up clear.</p></div></div>
              <div className="bundle__item"><BIcon.bolt /><div><b>30× WILD ENERGY STRIPS</b><p>A clean all-day lift with zero crash.</p></div></div>
              <div className="bundle__item"><BIcon.leaf /><div><b>30× FAE ESSENTIALS STRIPS</b><p>Like a screen protector, but for your mind &amp; body.</p></div></div>
            </div>
            <div className="bundle__price">
              <span className="bundle__now">$59.97</span>
              <span className="bundle__per">/mo first month</span>
              <span className="bundle__was">$119.97</span>
              <span className="bundle__off">50% OFF</span>
            </div>
            <p className="bundle__then">Then $79.98/mo · PLUS Free Membership Gifts each month!</p>
            <Link href="/products/moonlit-sleep-in-a-strip" className="btn">GET THE STACK <ArrowIcon /></Link>
            <div className="bundle__perks"><span>FREE SHIPPING</span><span>60-DAY GUARANTEE</span><span>CANCEL ANYTIME</span></div>
          </div>
          <div className="bundle__art"><KitArt /></div>
        </div>
      </section>
    </main>
  );
}
