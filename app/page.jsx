import Link from "next/link";
import { products, productOrder, reviews } from "@/lib/products";
import ProductBox from "./components/ProductBox";
import HeroArt from "./components/HeroArt";
import {
  Stars, ArrowIcon, Laurel, WolfBand, CheckCirc, TIcon, Avatar,
  VerifiedIcon, KitArt, LogoGlyph, BIcon,
} from "./components/Icons";

export default function Home() {
  return (
    <main>
      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="hero__art"><HeroArt /></div>
        <div className="hero__content">
          <p className="hero__stars">
            <Stars /> REAL GOLF. REAL LIFE.
          </p>
          <h1 className="h-big">POCKET-SIZED<br />SUPPLEMENTS<br />FOR GOLFERS.</h1>
          <p className="hero__sub serif-i">Simple formats that fit your golf bag — and the rest of your day.</p>
          <div className="hero__checks">
            <span><CheckCirc size={15} /> For golf days and days off</span>
            <span><CheckCirc size={15} /> Easy to carry</span>
            <span><CheckCirc size={15} /> Ingredients on each label</span>
          </div>
          <Link href="/products/first-tee-energy-in-a-strip" className="btn">EXPLORE ENERGY <ArrowIcon /></Link>
          <button className="clinBadge">
            <Laurel />
            <p><b>2,400+ golf pros &amp; clinicians</b> share Fairway Wolf on <b>FrontrowMD</b> without compensation.</p>
          </button>
          <div style={{ position: "relative", width: "min(1060px, 100%)", marginTop: 8 }}>
            <div
              style={{
                display: "grid", gridTemplateColumns: "repeat(4, 1fr)",
                gap: "3vw", alignItems: "end", padding: "0 4vw",
              }}
            >
              {productOrder.map((slug, i) => (
                <Link
                  key={slug} href={`/products/${slug}`}
                  style={{
                    transform: `rotate(${[-7, -3, 3, 7][i]}deg) translateY(${[8, -4, 2, 12][i]}px)`,
                    transition: "transform .25s ease",
                    display: "block",
                  }}
                  className="heroBox"
                >
                  <ProductBox product={products[slug]} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRUST GRID ================= */}
      <section className="trust">
        <div className="trust__cell">
          <TIcon.patent />
          <div>
            <div className="trust__k">PATENTED</div>
            <div className="trust__v">IN A STRIP TECH</div>
            <div className="trust__s">U.S. Patent Pending</div>
          </div>
        </div>
        <div className="trust__cell">
          <TIcon.facility />
          <div>
            <div className="trust__k">US FDA-REGISTERED</div>
            <div className="trust__v">FACILITY</div>
            <div className="trust__s">Certified Safe</div>
          </div>
        </div>
        <div className="trust__cell">
          <TIcon.lab />
          <div>
            <div className="trust__k">EUROFINS</div>
            <div className="trust__v">LAB TESTED</div>
            <div className="trust__s">3rd-party verified</div>
          </div>
        </div>
        <div className="trust__cell">
          <TIcon.fillers />
          <div>
            <div className="trust__k">100% VEGAN</div>
            <div className="trust__v">ZERO FILLERS</div>
            <div className="trust__s">Zero added sugar</div>
          </div>
        </div>
      </section>

      {/* ================= PRESS QUOTE ================= */}
      <figure className="press">
        <blockquote>&ldquo;The easiest supplement ritual in golf.&rdquo;</blockquote>
        <figcaption>Par &amp; Pine</figcaption>
      </figure>

      {/* ================= WOLF BAND ================= */}
      <div className="wolfband"><WolfBand /></div>

      {/* ================= PRODUCT CARDS ================= */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="section__head">
          <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>THE FAIRWAY WOLF LINEUP</p>
          <h2 className="h-big h-display">HIGH PERFORMANCE.<br />LOW DRAMA.</h2>
          <p className="serif-i" style={{ fontSize: 20, color: "#2E4A3A" }}>
            Say goodbye to powders, pills and sports-drink sugar.
          </p>
        </div>
      </section>
      <div className="pcards" style={{ borderBottom: "2px solid var(--ink)" }}>
        {productOrder.map((slug) => {
          const p = products[slug];
          return (
            <Link
              key={slug}
              href={`/products/${slug}`}
              className="pcard"
              style={{ background: p.cardBg, color: p.cardInk }}
            >
              <div className="pcard__art">
                <svg className="swirl" viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <circle key={i} cx="100" cy="100" r={96 - i * 14} fill="none" stroke={p.cardInk} strokeWidth="7" opacity=".28" />
                  ))}
                </svg>
                <div className="pcard__box"><ProductBox product={p} /></div>
              </div>
              <div className="pcard__body">
                <div className="pcard__time" style={{ color: p.cardLabel }}>{p.homeKicker}</div>
                <h3 className="pcard__head">{p.homeHeadline.join(" ")}</h3>
                <p className="pcard__copy">{p.shopCopy}<sup>†</sup></p>
                <div className="pcard__foot">
                  <span className="pcard__cta">SHOP {p.short} <ArrowIcon width={16} /></span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* ================= WHY FAIRWAY WOLF ================= */}
      <section className="section">
        <div className="section__head">
          <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>WHY FAIRWAY WOLF</p>
          <h2 className="h-big h-display">CLINICAL INGREDIENTS.<br />ADVANCED ABSORPTION.</h2>
          <p className="lede">
            Oral strips deliver nutrients directly through your oral mucosa — no digestion, no waste.
          </p>
        </div>
        <div className="stats3">
          <div className="stat3">
            <BIcon.bolt />
            <div className="stat3__num">5x</div>
            <div className="stat3__name">Faster Absorption</div>
            <p className="stat3__copy">
              Oral absorption reaches your bloodstream in under 30 seconds — pills and gummies
              take 30+ minutes through digestion.<sup>†</sup>
            </p>
            <p className="stat3__cite">Narang &amp; Sharma, Int. J. Pharm. Investigation (2011); Patel et al., Drug Deliv. Translational Res. (2023)</p>
          </div>
          <div className="stat3">
            <BIcon.target />
            <div className="stat3__num">85%</div>
            <div className="stat3__name">Higher Bioavailability</div>
            <p className="stat3__copy">
              First-pass liver metabolism destroys up to 85% of oral supplements.
              Our strips bypass it entirely.<sup>†</sup>
            </p>
            <p className="stat3__cite">StatPearls, NCBI — Drug Bioavailability; DeMuro et al., J. Clin. Pharmacol. (2000)</p>
          </div>
          <div className="stat3">
            <BIcon.flask />
            <div className="stat3__num">30x</div>
            <div className="stat3__name">Higher Nutrient Density</div>
            <p className="stat3__copy">
              No fillers, no binders, no gelatin bulk. More active ingredient per
              milligram than any pill or gummy on the shelf.<sup>†</sup>
            </p>
            <p className="stat3__cite">Irfan et al., AAPS PharmSciTech — ODF Review; comparative dosage form analysis</p>
          </div>
        </div>
        <div className="center" style={{ marginTop: 44 }}>
          <Link href="/science" className="btn btn--white">LEARN THE SCIENCE <ArrowIcon /></Link>
        </div>
      </section>

      {/* ================= CLEAN MARQUEE ================= */}
      <div className="marquee marquee--forest" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <div className="marquee__set" key={k}>
              {["GLUTEN-FREE", "NON-GMO", "3RD PARTY TESTED", "CRUELTY-FREE", "ZERO ADDED SUGAR", "100% VEGAN"].map((t, i) => (
                <span key={i}>{t} <i>✦</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ================= CERTIFIED ================= */}
      <section className="section certified">
        <div style={{ maxWidth: 1150, margin: "0 auto" }}>
          <div className="certified__art"><KitSealArt /></div>
          <div className="section__head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">CERTIFIABLY SAFE</p>
            <h2 className="h-big h-display">
              INDIVIDUALLY SEALED FOR<br />MAXIMUM <span className="accent">PRECISION.</span>
            </h2>
            <p className="lede">
              A half-open bottle starts losing potency the day you crack it. Not here. Each strip is
              individually sealed at full strength — so the dose on the label is the dose on your
              tongue. Precision you can carry in your pocket.
            </p>
            <ul className="certlist" style={{ maxWidth: 560 }}>
              <li><CheckCirc size={20} /> US FDA REGISTERED MANUFACTURING</li>
              <li><CheckCirc size={20} /> NSF CERTIFIED CGMP FACILITY</li>
              <li><CheckCirc size={20} /> 3RD PARTY LAB-TESTED BY EUROFINS</li>
              <li><CheckCirc size={20} /> 100% RECYCLABLE PACKAGING</li>
            </ul>
            <Link href="/science" className="btn" style={{ marginTop: 34 }}>LEARN MORE <ArrowIcon /></Link>
          </div>
        </div>
      </section>

      {/* ================= REVIEWS ================= */}
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="section__head">
          <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>THE PACK HAS SPOKEN</p>
          <h2 className="h-big h-display">OVER 10,000<br />VERIFIED REVIEWS.</h2>
          <p className="serif-i" style={{ fontSize: 20, color: "#2E4A3A" }}>
            Don&apos;t take our word for it. Take theirs.
          </p>
        </div>
        <div className="rcar">
          <div className="rcar__row">
            {reviews.map((r, i) => {
              const p = products[r.product];
              return (
                <article className="rcard" key={i}>
                  <div className="rcard__photo"><Avatar i={i} /></div>
                  <div className="rcard__body">
                    <Stars n={r.stars} />
                    <div className="rcard__title">{r.title}</div>
                    <p className="rcard__copy">{r.body}</p>
                    <div>
                      <div className="rcard__who">{r.name}</div>
                      <div className="rcard__meta"><VerifiedIcon /> {r.meta}</div>
                    </div>
                  </div>
                  <Link href={`/products/${r.product}`} className="rcard__shop">
                    <span className="thumb" style={{ background: p.cardBg }}>
                      <ProductBox product={p} shadow={false} />
                    </span>
                    Shop {p.short} <ArrowIcon width={18} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
        <div className="center" style={{ marginTop: 26 }}>
          <Link href="/reviews" style={{ fontFamily: "var(--font-archivo)", fontWeight: 800, fontSize: 14, letterSpacing: ".1em", display: "inline-flex", alignItems: "center", gap: 8 }}>
            READ MORE REVIEWS <ArrowIcon width={16} />
          </Link>
        </div>
      </section>

      {/* ================= RETAIL ================= */}
      <section className="retail">
        <p className="retail__label">NOW ROAMING AT</p>
        <div className="retail__row">
          <span className="retail__logo">CLUBHOUSE PRO SHOPS</span>
          <span className="retail__logo">GREEN &amp; GRAIN</span>
          <span className="retail__logo">TEEBOX SUPPLY</span>
          <span className="retail__logo">PAR FIVE MARKET</span>
          <span className="retail__logo">19TH HOLE GOODS</span>
        </div>
        <Link href="/store-locator" className="btn btn--white btn--sm">FIND US IN-STORE <ArrowIcon width={15} /></Link>
      </section>

      {/* ================= BUNDLE ================= */}
      <section className="section bundle">
        <div className="bundle__grid">
          <div>
            <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>SIMPLIFY YOUR ROUND</p>
            <h2 className="h-big h-display" style={{ marginTop: 14 }}>
              EVERY ROUND.<br />COVERED.
            </h2>
            <p className="lede" style={{ marginTop: 14 }}>
              Tee-off energy, mid-round focus and recovery, deep sleep for the early tee.
              One kit for the whole loop.<sup>†</sup>
            </p>
            <div className="bundle__list">
              <div className="bundle__item">
                <BIcon.bolt />
                <div><b>30× FIRST TEE ENERGY STRIPS</b><p>A clean all-round lift with zero crash.</p></div>
              </div>
              <div className="bundle__item">
                <BIcon.target />
                <div><b>30× FAIRWAY FOCUS STRIPS</b><p>Steady nerves and sharp reads, minus the jitters.</p></div>
              </div>
              <div className="bundle__item">
                <BIcon.moon />
                <div><b>30× 19TH HOLE SLEEP STRIPS</b><p>Fall asleep faster, stay asleep, wake up clear.</p></div>
              </div>
            </div>
            <div className="bundle__price">
              <span className="bundle__now">$59.97</span>
              <span className="bundle__per">/mo first month</span>
              <span className="bundle__was">$119.97</span>
              <span className="bundle__off">50% OFF</span>
            </div>
            <p className="bundle__then">Then $79.98/mo · PLUS Free Membership Gifts each month!</p>
            <Link href="/shop#kit" className="btn">GET THE STACK <ArrowIcon /></Link>
            <div className="bundle__perks">
              <span>FREE SHIPPING</span><span>60-DAY GUARANTEE</span><span>CANCEL ANYTIME</span>
            </div>
          </div>
          <div className="bundle__art"><KitArt /></div>
        </div>
      </section>

      {/* ================= STORY ================= */}
      <section className="story">
        <div className="story__word" style={{ display: "inline-flex", alignItems: "center", gap: 14 }}>
          <LogoGlyph color="#DFF7EA" />
          FairwayWolf
        </div>
        <p className="eyebrow story__label">OUR STORY</p>
        <h2 className="h-big">
          AGAINST SUPPLEMENTS THAT OVERPROMISE AND UNDERDELIVER.
          AGAINST &ldquo;PERFORMANCE&rdquo; DRINKS LOADED WITH SUGAR.
          AGAINST A GOLF AISLE THAT FORGOT THE REST OF YOUR DAY.
        </h2>
        <p className="serif-i">Join the Pack. Play the Long Game.</p>
      </section>
    </main>
  );
}

/* sealed-pouch art for certified section */
function KitSealArt() {
  return (
    <svg viewBox="0 0 480 320" aria-hidden="true">
      <rect width="480" height="320" fill="#0D2115" />
      {[...Array(14)].map((_, i) => (
        <circle key={i} cx={24 + i * 34} cy={26 + (i % 4) * 16} r="1.7" fill="#6EE7B7" opacity=".6" />
      ))}
      {/* conveyor-ish pills being rejected */}
      <g opacity=".45">
        <rect x="40" y="70" width="34" height="16" rx="8" fill="#5E7A69" transform="rotate(-18 57 78)" />
        <rect x="60" y="120" width="34" height="16" rx="8" fill="#5E7A69" transform="rotate(24 77 128)" />
        <rect x="36" y="180" width="34" height="16" rx="8" fill="#5E7A69" transform="rotate(-8 53 188)" />
      </g>
      {/* row of sealed pouches */}
      {[150, 235, 320].map((x, i) => (
        <g key={i} transform={`translate(${x},90) rotate(${(i - 1) * 7})`}>
          <rect width="76" height="110" rx="7" fill="#DFF7EA" stroke="#04100A" strokeWidth="3" />
          <path d="M0 12h76M0 20h76M0 96h76" stroke="#04100A" strokeWidth="1.6" strokeDasharray="5 4" />
          <path d="M38 44 l4 9 9 4-9 4-4 9-4-9-9-4 9-4z" fill="#1F9E63" />
          <rect x="20" y="66" width="36" height="12" rx="4" fill="#6EE7B7" stroke="#04100A" strokeWidth="1.6" />
        </g>
      ))}
      {/* strip flying out */}
      <rect x="404" y="120" width="50" height="18" rx="5" fill="#6EE7B7" stroke="#04100A" strokeWidth="2.5" transform="rotate(-20 429 129)" />
      <path d="M416 118q10-16 24-18" stroke="#6EE7B7" strokeWidth="2" fill="none" strokeDasharray="3 4" />
      <text x="240" y="286" textAnchor="middle" fontSize="12" fill="#B9EBD0" fontFamily="Arial, sans-serif" letterSpacing="3">SEALED AT FULL STRENGTH</text>
    </svg>
  );
}
