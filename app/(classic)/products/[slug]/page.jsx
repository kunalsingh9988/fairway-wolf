import Link from "next/link";
import { notFound } from "next/navigation";
import { products, productOrder } from "@/lib/products";
import Gallery from "../../../components/Gallery";
import BuyBox from "../../../components/BuyBox";
import ProductBox from "../../../components/ProductBox";
import {
  Stars, ArrowIcon, BIcon, UgcArt, IngArt, BadgeRing,
  StripLayers, Mascot, VerifiedIcon, PlayIcon,
} from "../../../components/Icons";

export function generateStaticParams() {
  return productOrder.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = products[slug];
  return { title: `${p.name} Oral Strips — Fairway Wolf` };
}

const MINI_FAQ = [
  "HOW FAST DO THEY WORK?",
  "ARE STRIPS BETTER THAN PILLS?",
  "HOW DO I TAKE ONE?",
  "WHAT'S IN THEM?",
  "WHEN SHOULD I TAKE IT?",
  "ARE THEY SAFE?",
  "WHAT IF THEY DON'T WORK FOR ME?",
];

const PRESS = [
  { logo: "BUILT FOR GOLF", quote: "A tin sized for your scorecard pocket — not your kitchen counter." },
  { logo: "30-SECOND RITUAL", quote: "Peel. Place. Dissolve. Faster than a practice swing." },
  { logo: "LAB-VERIFIED", quote: "Third-party tested for purity and potency, every single batch." },
];

const PDP_REVIEWS = [
  { name: "William S", time: "6 hours ago", stars: 5, title: "Way better than chewable melatonin!", body: "I've been taking chewable melatonin for over 20 years and never got a full night sleep like I do with Fairway Wolf! Fall asleep quicker and wake up well rested!", variant: "90 day supply" },
  { name: "Deborah A", time: "16 hours ago", stars: 4, title: "Great product my husband...", body: "Great product my husband and I both use it and it really helps us sleep", variant: "30 day supply" },
  { name: "Theresa E", time: "2 days ago", stars: 5, title: "They gave me a good sleep", body: "They made me relax and fall asleep very quickly", variant: "30 day supply" },
];

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = products[slug];
  if (!p) notFound();
  const others = productOrder.filter((s) => s !== slug);

  return (
    <main className="pdp" style={{ "--p-bg": p.bg, "--p-soft": p.bgSoft, "--p-accent": p.accent, "--p-deal": p.dealText }}>
      {/* ---------- top ---------- */}
      <div className="pdp__top">
        <div className="pdp__badge clinBadge clinBadge--card">
          <img src="/assets/fw-mark.png" alt="" style={{ width: 44, borderRadius: 9 }} />
          <p><b>Golf-native nutrition.</b> Third-party tested &amp; made in FDA-registered facilities.</p>
        </div>
        <div className="pdp__grid">
          <Gallery product={p} />
          <div className="pdp__info">
            <p className="pdp__eyebrow">{p.eyebrow}</p>
            <h1 className="h-big">
              {p.name}
              <br />
              {p.nameAccent}
            </h1>
            <p className="pdp__pack">{p.pack}</p>
            <p className="pdp__flavor">{p.flavor}</p>
            <p className="pdp__rate">
              {p.rating} <Stars /> ({p.reviews})
            </p>
            <p className="pdp__desc">{p.tagline}</p>
            <BuyBox product={p} />
            <ul className="pdp__perks">
              <li><span>🚚</span> FREE &amp; FAST SHIPPING</li>
              <li><span>🛡️</span> 60-DAY MONEY BACK</li>
              <li><span>📦</span> SHIPS WITHIN 24 HRS</li>
              <li><span>😊</span> FREE RETURNS</li>
            </ul>
            <div className="faq-mini acc">
              <h3>FREQUENT FIRST QUESTIONS</h3>
              {MINI_FAQ.map((q, i) => (
                <details key={i}>
                  <summary>{q} <span className="plus">+</span></summary>
                  <div className="acc__body">{miniFaqAnswer(q)}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- press logos ---------- */}
      <section className="presslogos">
        <div className="presslogos__grid">
          {PRESS.map((x, i) => (
            <div key={i}>
              <div className="presslogos__logo">{x.logo}</div>
              <blockquote>{x.quote}</blockquote>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- patent marquee ---------- */}
      <div className="marquee marquee--forest" style={{ background: p.bg }}>
        <div className="marquee__track">
          {[0, 1].map((k) => (
            <div className="marquee__set" key={k}>
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i}>PATENTED <i>⚡</i> ORAL-FILM TECH <i>⚡</i></span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- benefits ---------- */}
      <section className="pdp-section" style={{ background: p.bg }}>
        <h2 className="serifh" style={{ color: "#fff", whiteSpace: "pre-line" }}>{p.benefitsTitle}</h2>
        <p style={{ marginTop: 14, fontSize: 17, opacity: .95, maxWidth: 560 }}>{p.benefitsIntro}</p>
        <div className="benefits__grid" style={{ maxWidth: 900 }}>
          {p.benefits.map((b, i) => (
            <div className="benefit" key={i}>
              <span className="benefit__ic">{BIcon[b.icon] ? BIcon[b.icon]() : <BIcon.paw />}</span>
              <h4>{b.title}</h4>
              <p>{b.desc}<sup>†</sup></p>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gap: 20, marginTop: 50, gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", alignItems: "center" }}>
          <div style={{ maxWidth: 380, margin: "0 auto", width: "100%" }}>
            <ProductBox product={p} />
          </div>
          <div className="clinBadge" style={{ margin: "0 auto", maxWidth: 420 }}>
            <img src="/assets/fw-mark.png" alt="" style={{ width: 44, borderRadius: 9 }} />
            <p><b>Third-party tested.</b> Formulated for golfers in FDA-registered facilities — no shortcuts, no fillers.</p>
          </div>
        </div>
      </section>

      {/* ---------- UGC ---------- */}
      <section style={{ background: p.bg, padding: "0 0 60px" }}>
        <div className="ugc" style={{ maxWidth: 1150, margin: "0 auto" }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <div className="ugc__card" key={i}>
              <UgcArt i={i} />
              <span className="ugc__play"><span><PlayIcon /></span></span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- ingredients ---------- */}
      <section className="pdp-section pdp-section--center" style={{ background: p.bg }}>
        <h2 className="serifh" style={{ color: "#fff" }}>Natural Ingredients<br />from way back</h2>
        <p style={{ marginTop: 12, opacity: .9 }}>Our philosophy is using time-tested, science-backed ingredients</p>
        <div className="ing" style={{ marginTop: 50 }}>
          {p.ingredients.map((ing, i) => (
            <div className="ing__card" key={i}>
              <span className="ing__art"><IngArt kind={ing.art} /></span>
              <div className="ing__name" style={{ color: "#fff" }}>{ing.name}</div>
              <span className="ing__badge">{ing.badge}</span>
              <p className="ing__desc" style={{ color: "#fff" }}>{ing.desc}<sup>†</sup></p>
              <span className="ing__est" style={{ color: "#fff" }}>{ing.est}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- trust badges + supplement facts ---------- */}
      <section className="white-zone pad-section">
        <div className="center" style={{ maxWidth: 720, margin: "0 auto" }}>
          <h2 className="serifh" style={{ color: p.accentDark }}>Supplements You Can Trust</h2>
          <p style={{ marginTop: 14, fontSize: 16, fontWeight: 600, lineHeight: 1.6 }}>
            Fairway Wolf products are safe, clean and packed with the natural key
            ingredients your body needs.
          </p>
        </div>
        <div className="tbadges" style={{ color: p.accentDark }}>
          {["NON GMO", "100% VEGAN", "LAB TESTED", "SOY FREE", "GLUTEN FREE", "CRUELTY FREE"].map((l, i) => (
            <div className="tbadges__b" key={i}><BadgeRing label={l} sub="CERTIFIED" />{l}</div>
          ))}
        </div>
        <div style={{ marginTop: 60 }}>
          <div className="facts">
            <h4>Fairway Wolf {p.short}</h4>
            <h4>Supplement Facts</h4>
            <p className="facts__serv">Serving Size: 1 Strip<br />Serving Per Container: 30</p>
            <table>
              <thead>
                <tr><th>Ingredients</th><th>Amount Per Serving</th><th>%DV*</th></tr>
              </thead>
              <tbody>
                {p.facts.map((f, i) => (
                  <tr key={i}><td>{f[0]}</td><td>{f[1]}</td><td>{f[2]}</td></tr>
                ))}
              </tbody>
            </table>
            <p className="facts__other"><b>Other Ingredients:</b> {p.otherIngredients}</p>
            <p className="facts__dv">*Percent Daily Values are based on a 2,000 calorie diet.</p>
            <button className="facts__reports">View Test Reports</button>
          </div>
        </div>
      </section>

      {/* ---------- fastest acting + comparison ---------- */}
      <section className="pad-section" style={{ background: p.bgSoft, color: p.accentDark }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <h2 className="serifh" style={{ color: p.accentDark }}>Fastest Acting<br />{p.short} Supplement</h2>
          <p style={{ marginTop: 14, fontSize: 16, fontWeight: 600, lineHeight: 1.6, maxWidth: 560 }}>
            Our fast absorption {p.short.toLowerCase()} supplement is stripped down to pure,
            natural nutrients. No binders, no fillers, zero added sugar.
          </p>
          <div style={{ display: "flex", gap: 22, marginTop: 22, color: p.accentDark }}>
            <BadgeRing label="US FDA" sub="REGISTERED MFG" />
            <BadgeRing label="GMP" sub="CERTIFIED" />
            <BadgeRing label="3RD PARTY" sub="LAB TESTED" />
          </div>
        </div>
        <div className="cmp" style={{ "--p-bg": p.bg }}>
          <table>
            <thead>
              <tr>
                <th></th>
                <th className="brand">Fairway Wolf</th>
                <th>Gummies</th>
                <th>Pills</th>
              </tr>
            </thead>
            <tbody>
              {["Fast Absorption", "Convenient & Easy", "Pure, active ingredients", "No Fillers or Binders", "Tastes Great"].map((r, i) => (
                <tr key={i}>
                  <th>{r}</th>
                  <td className="brand"><CheckMark /></td>
                  <td><XMark /></td>
                  <td><XMark /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- newsletter ---------- */}
      <section className="white-zone pad-section news">
        <p style={{ fontWeight: 600 }}>Every tin. 30 sealed strips. Zero drama.</p>
        <h2 style={{ color: p.accentDark, marginTop: 10 }}>Join the Pack</h2>
        <p style={{ marginTop: 8 }}>Subscribe for your discount + exclusive offers.</p>
        <div className="news__form">
          <input type="email" placeholder="your@email.com" aria-label="Email" />
          <button type="button">JOIN</button>
        </div>
      </section>

      {/* ---------- manifesto ---------- */}
      <section className="pad-section manifesto" style={{ background: p.bg, color: "#fff" }}>
        <p className="serif-i">Built for the Bag</p>
        <h2 className="h-big">
          AGAINST SUPPLEMENTS THAT OVERPROMISE AND UNDERDELIVER. AGAINST &ldquo;PERFORMANCE&rdquo;
          DRINKS LOADED WITH SUGAR. AGAINST A GOLF AISLE THAT FORGOT THE
          REST OF YOUR DAY.
        </h2>
        <p className="serif-i">Join the Pack.<br />Play the Long Game.</p>
      </section>

      {/* ---------- strip tech ---------- */}
      <section className="white-zone pad-section center">
        <div style={{ maxWidth: 640, margin: "0 auto", display: "grid", gap: 14 }}>
          <p style={{ fontWeight: 700 }}>100% Clean, No Fillers or Binders, Zero Added Sugar</p>
          <p style={{ fontWeight: 700 }}>Precise Dosage, Natural Ingredients</p>
          <p style={{ fontWeight: 700 }}>Vegan Pullulan Base</p>
          <div style={{ margin: "20px auto 0", maxWidth: 520, width: "100%" }}><StripLayers /></div>
          <p style={{ fontSize: 14.5, lineHeight: 1.7, fontWeight: 600, textAlign: "left", marginTop: 16 }}>
            Each paper-thin strip uses our patented oral-film technology, contains only
            active nutrients without fillers, binders, or added sugars and delivers
            precise doses of clinically validated natural ingredients directly to
            your body.<sup>†</sup>
          </p>
          <Link href="/science" className="btn btn--white" style={{ marginTop: 10, justifySelf: "center" }}>
            Learn the Science <ArrowIcon />
          </Link>
        </div>
      </section>

      {/* ---------- absorbs / naturally / easy ---------- */}
      <section className="pad-section" style={{ background: p.bg, color: "#fff" }}>
        <div className="feature">
          <div>
            <h2>Absorbs<br />Like<br />Lightning</h2>
            <span className="feature__pill" style={{ color: p.accentDark }}>STRIP TO CELL FAST</span>
            <p>
              Dissolve on your tongue — strips bypass the digestive system entirely,
              delivering supplements directly to where your body needs it.<sup>†</sup>
            </p>
            <div className="bigstats">
              <div><b>5X</b><span>FASTER RESULTS<sup>†</sup></span></div>
              <div><b>170%</b><span>BETTER BIOAVAILABILITY<sup>†</sup></span></div>
              <div><b>30X</b><span>PURE POTENCY</span></div>
            </div>
          </div>
          <div className="feature__art"><Mascot main={p.box} bg={p.bgSoft} /></div>
        </div>
      </section>

      <section className="pad-section" style={{ background: p.bg, color: "#fff", paddingTop: 0 }}>
        <div className="feature feature--flip">
          <div className="feature__art"><MoonScene box={p.box} /></div>
          <div>
            <h2>Naturally<br />Powerful</h2>
            <span className="feature__pill" style={{ color: p.accentDark }}>CLEAN &amp; SCIENCE-BACKED</span>
            <p>
              Packing a punch of the nutrients your body has been missing. With only
              clean, natural ingredients. No fillers or binders, zero added sugar.<sup>†</sup>
            </p>
            <div className="bigstats">
              <div><b>100%</b><span>CLEAN, VEGAN &amp; GLUTEN FREE</span></div>
              <div><b>SEALED</b><span>FOR NUTRIENT INTEGRITY</span></div>
              <div><b>SAFE</b><span>US FDA REGISTERED MFG</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="pad-section" style={{ background: p.bg, color: "#fff", paddingTop: 0 }}>
        <div className="feature">
          <div className="feature__art"><Mascot main={p.box} bg={p.bgSoft} /></div>
          <div>
            <h2>Deliciously<br />Easy</h2>
            <span className="feature__pill" style={{ color: p.accentDark }}>JUST PEEL, STRIP, GO</span>
            <p>
              The easiest, yummiest way to take your supplements. No water, no
              swallowing — just peel open the pouch, place the strip on your tongue,
              and let it dissolve.
            </p>
            <div className="bigstats">
              <div><b>YUMMY</b><span>NATURAL FLAVORS</span></div>
              <div><b>1 STRIP</b><span>IS ONE ENTIRE DOSE</span></div>
              <div><b>PORTABLE</b><span>PATENTED POCKET-SIZED</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FAQs ---------- */}
      <section className="pdp-section" style={{ background: p.bg }}>
        <p className="eyebrow" style={{ color: p.accent }}>{p.denTitle}</p>
        <h2 className="h-big h-display" style={{ color: "#fff", margin: "10px 0 20px" }}>FAQs</h2>
        <div className="acc">
          {p.faqs.map(([q, a], i) => (
            <details key={i}>
              <summary>{q} <span className="plus">+</span></summary>
              <div className="acc__body">{a}</div>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- verified reviews ---------- */}
      <section className="white-zone pad-section">
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <h2 className="h-big" style={{ fontSize: 34 }}>Verified Customer Reviews</h2>
          <div className="reviews-sum" style={{ marginTop: 14 }}>
            <span className="big">{p.rating}</span>
            <div>
              <Stars className="stars--green" />
              <div style={{ fontSize: 13, color: "var(--grey)", marginTop: 4 }}>{p.reviews} verified reviews</div>
            </div>
          </div>
          <div className="filterbar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
            Filter
          </div>
          <div style={{ display: "grid", gap: 14 }}>
            {PDP_REVIEWS.map((r, i) => (
              <article className="vcard" key={i}>
                <div className="vcard__top">
                  <span className="vcard__who">{r.name} 🎁 <VerifiedIcon /></span>
                  <span>{r.time}</span>
                </div>
                <Stars n={r.stars} className="stars--green" />
                <h4>{r.title}</h4>
                <p>{r.body}</p>
                <p className="vcard__for">Review for {p.denTitle} - {r.variant}</p>
                <div className="vcard__rec">
                  <b>🧡 Would recommend</b>
                  <span className="vcard__votes">△ ▽</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- cross sell ---------- */}
      <section className="pad-section" style={{ background: p.bgSoft }}>
        <h2 className="h-big" style={{ fontSize: 32, color: p.accentDark, textAlign: "center", marginBottom: 30 }}>
          COMPLETE YOUR PACK
        </h2>
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", maxWidth: 1000, margin: "0 auto" }}>
          {others.map((s) => {
            const o = products[s];
            return (
              <Link key={s} href={`/products/${s}`} className="rcard" style={{ padding: 18, alignItems: "center", textAlign: "center" }}>
                <div style={{ width: 120 }}><ProductBox product={o} shadow={false} /></div>
                <b className="f-anton" style={{ fontSize: 17, marginTop: 10, textTransform: "uppercase", color: o.accentDark }}>
                  {o.name}
                </b>
                <span style={{ fontSize: 13, color: "#2E4A3A" }}>FROM {o.priceFrom}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

function miniFaqAnswer(q) {
  switch (q) {
    case "HOW FAST DO THEY WORK?":
      return "Oral-film strips absorb through your oral mucosa straight into the bloodstream — most golfers feel a difference in 5–15 minutes, not the 30+ pills take.";
    case "ARE STRIPS BETTER THAN PILLS?":
      return "For the course, yes — no water, no swallowing, no sugar, and a measured dose in every strip. Your whole round's worth fits in a tin smaller than your scorecard.";
    case "HOW DO I TAKE ONE?":
      return "Peel the packet, place the strip on your tongue, and it dissolves in ~30 seconds. That's the whole ritual — mid-swing friendly.";
    case "WHAT'S IN THEM?":
      return "Only the active nutrients on the label — natural flavors, a vegan pullulan base, zero added sugar, zero fillers or binders.";
    case "WHEN SHOULD I TAKE IT?":
      return "Energy: before the round or at the 2 PM slump. Focus: on the first tee or before a big shot. Recovery: at the turn. Sleep: 20–30 minutes before bed.";
    case "ARE THEY SAFE?":
      return "Clinically studied ingredients at precise doses, made in FDA-registered, cGMP facilities and third-party lab tested. If you're pregnant, nursing or on medication, check with your clinician first.";
    default:
      return "Then we refund you — every order is covered by our 60-day money-back guarantee. No forms, no drama, no return shipping.";
  }
}

const CheckMark = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M7.5 12.5l3 3 6-7" /></svg>
);
const XMark = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9DBBA8" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" /></svg>
);

function MoonScene({ box }) {
  return (
    <svg viewBox="0 0 520 420" aria-hidden="true">
      <rect width="520" height="420" fill="#0D2115" rx="0" />
      <circle cx="400" cy="100" r="62" fill="#DFF7EA" />
      <circle cx="384" cy="86" r="9" fill="#B9EBD0" /><circle cx="414" cy="116" r="6" fill="#B9EBD0" />
      {[...Array(12)].map((_, i) => (
        <circle key={i} cx={30 + i * 40} cy={40 + (i % 4) * 24} r="1.8" fill="#fff" opacity=".8" />
      ))}
      <path d="M0 340 L120 250 L240 320 L380 240 L520 330 L520 420 L0 420Z" fill="#0A1C12" />
      {/* plants/nutrients */}
      {[80, 160, 260, 340, 440].map((x, i) => (
        <g key={i} stroke="#7fae6b" strokeWidth="5" fill="none" strokeLinecap="round">
          <path d={`M${x} 400 q0 -${44 + (i % 3) * 18} ${i % 2 ? 18 : -18} -${58 + (i % 3) * 18}`} />
        </g>
      ))}
      <circle cx="70" cy="330" r="14" fill="#6EE7B7" />
      <circle cx="350" cy="315" r="10" fill="#A8EAD4" />
      <g transform="translate(180,60)">
        <path d="M9 7 L23 18 L41 18 L55 7 L59 33 L32 60 L5 33 Z" fill={box} transform="scale(1.4) translate(4,4)" />
        <path d="M34 42 L45 46 L34 50Z" fill="#fff" transform="translate(8,4)" />
        <path d="M74 42 L63 46 L74 50Z" fill="#fff" transform="translate(-8,4)" />
        <path d="M54 73 L47 63 L61 63Z" fill="#fff" transform="translate(0,4)" />
      </g>
      <path d="M250 30l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#6EE7B7" />
    </svg>
  );
}
