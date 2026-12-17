import Link from "next/link";
import { reviews, products } from "@/lib/products";
import { Stars, Avatar, VerifiedIcon, ArrowIcon } from "../components/Icons";

export const metadata = { title: "Reviews — Fairway Wolf" };

const ALL = [
  ...reviews,
  { name: "Marcus T.", meta: "Verified Buyer", title: "LIVES IN THE BAG", body: "These are unreal. I keep a sleeve in the valuables pouch for every round. Dissolves fast, tastes great, actually works.", product: "fairway-focus-in-a-strip", stars: 5 },
  { name: "Priya K.", meta: "Verified Buyer · NY", title: "MY NEW NIGHTLY RITUAL", body: "Peel, strip, sleep. That's it. I've replaced three bottles on my nightstand with one tiny box — and I'm up for 6 AM tee times.", product: "19th-hole-sleep-in-a-strip", stars: 5 },
  { name: "Jordan R.", meta: "Verified Buyer", title: "BEAT THE BACK-NINE FADE", body: "Half a coffee's worth of caffeine but somehow smoother. No jitters, no crash, no 15th-hole regret.", product: "first-tee-energy-in-a-strip", stars: 4 },
  { name: "Elena V.", meta: "Verified Buyer · FL", title: "LEGS DON'T QUIT ANYMORE", body: "Walking 18 in July used to wreck me. One strip at the turn and I finish as strong as I start. My whole group is on it now.", product: "back-nine-recovery-in-a-strip", stars: 5 },
];

export default function Reviews() {
  return (
    <main className="white-zone">
      <section className="page" style={{ maxWidth: 760 }}>
        <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>THE PACK HAS SPOKEN</p>
        <h1 className="h-big">OVER 10,000<br />VERIFIED REVIEWS.</h1>
        <div className="reviews-sum">
          <span className="big">4.6</span>
          <div>
            <Stars className="stars--green" />
            <div style={{ fontSize: 13, color: "var(--grey)", marginTop: 4 }}>10,482 verified reviews</div>
          </div>
        </div>
        <div className="filterbar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
          Filter
        </div>
        <div style={{ display: "grid", gap: 14 }}>
          {ALL.map((r, i) => (
            <article className="vcard" key={i}>
              <div className="vcard__top">
                <span className="vcard__who">{r.name} <VerifiedIcon /></span>
                <span>{["2 days ago", "4 days ago", "1 week ago", "1 week ago", "2 weeks ago", "3 weeks ago", "1 month ago", "1 month ago", "2 months ago", "2 months ago"][i]}</span>
              </div>
              <Stars n={r.stars} className="stars--green" />
              <h4>{r.title}</h4>
              <p>{r.body}</p>
              <p className="vcard__for">Review for {products[r.product].denTitle} - 30 day supply</p>
              <div className="vcard__rec"><b>🧡 Would recommend</b><span className="vcard__votes">△ ▽</span></div>
            </article>
          ))}
        </div>
        <div className="center" style={{ marginTop: 40 }}>
          <Link href="/shop" className="btn">TRY THEM YOURSELF <ArrowIcon /></Link>
        </div>
      </section>
    </main>
  );
}
