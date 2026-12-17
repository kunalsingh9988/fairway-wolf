import Link from "next/link";
import { ArrowIcon, BIcon, CheckCirc, StripLayers, BadgeRing, Mascot } from "../../components/Icons";

export const metadata = { title: "The Science — Fairway Wolf" };

export default function Science() {
  return (
    <main>
      <section className="shophero">
        <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>WHY FAIRWAY WOLF</p>
        <h1 className="h-big">CLINICAL INGREDIENTS.<br />ADVANCED ABSORPTION.</h1>
        <span className="serif-i" style={{ maxWidth: 640 }}>
          Oral strips deliver nutrients directly through your oral mucosa — no digestion, no waste.
        </span>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="stats3">
          <div className="stat3">
            <BIcon.bolt />
            <div className="stat3__num">5x</div>
            <div className="stat3__name">Faster Absorption</div>
            <p className="stat3__copy">Oral absorption reaches your bloodstream in under 30 seconds — pills and gummies take 30+ minutes through digestion.<sup>†</sup></p>
            <p className="stat3__cite">Narang &amp; Sharma, Int. J. Pharm. Investigation (2011); Patel et al., Drug Deliv. Translational Res. (2023)</p>
          </div>
          <div className="stat3">
            <BIcon.target />
            <div className="stat3__num">85%</div>
            <div className="stat3__name">Higher Bioavailability</div>
            <p className="stat3__copy">First-pass liver metabolism destroys up to 85% of oral supplements. Our strips bypass it entirely.<sup>†</sup></p>
            <p className="stat3__cite">StatPearls, NCBI — Drug Bioavailability; DeMuro et al., J. Clin. Pharmacol. (2000)</p>
          </div>
          <div className="stat3">
            <BIcon.flask />
            <div className="stat3__num">30x</div>
            <div className="stat3__name">Higher Nutrient Density</div>
            <p className="stat3__copy">No fillers, no binders, no gelatin bulk. More active ingredient per milligram than any pill or gummy on the shelf.<sup>†</sup></p>
            <p className="stat3__cite">Irfan et al., AAPS PharmSciTech — ODF Review; comparative dosage form analysis</p>
          </div>
        </div>
      </section>

      <section className="pad-section" style={{ background: "var(--cream)" }}>
        <div className="feature">
          <div>
            <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>PATENTED TECHNOLOGY</p>
            <h2 className="f-serif" style={{ fontSize: "clamp(38px,6vw,62px)", marginTop: 12, color: "var(--ink)" }}>
              Oral-Film<br />Technology
            </h2>
            <p style={{ marginTop: 16, fontSize: 16, lineHeight: 1.7, color: "#2E4A3A", maxWidth: 520 }}>
              Each paper-thin strip contains only active nutrients — no fillers, binders, or
              added sugars — and delivers precise doses of clinically validated natural
              ingredients directly to your body.<sup>†</sup>
            </p>
            <div className="bigstats" style={{ color: "var(--ink)" }}>
              <div><b style={{ color: "var(--mint-deep)" }}>0.1mm</b><span>THIN AS A SCORECARD</span></div>
              <div><b style={{ color: "var(--mint-deep)" }}>~30s</b><span>FULL DISSOLVE TIME</span></div>
              <div><b style={{ color: "var(--mint-deep)" }}>100%</b><span>PRECISE DOSAGE</span></div>
            </div>
          </div>
          <div className="feature__art" style={{ border: "2.5px solid var(--ink)" }}><StripLayers /></div>
        </div>
      </section>

      <section className="section certified">
        <div className="section__head" style={{ marginBottom: 0 }}>
          <p className="eyebrow">CERTIFIABLY SAFE</p>
          <h2 className="h-big h-display">INDIVIDUALLY SEALED FOR<br />MAXIMUM <span className="accent">PRECISION.</span></h2>
          <p className="lede">
            A half-open bottle starts losing potency the day you crack it. Not here. Each strip is
            individually sealed at full strength — so the dose on the label is the dose on your tongue.
          </p>
          <ul className="certlist" style={{ maxWidth: 560 }}>
            <li><CheckCirc size={20} /> US FDA REGISTERED MANUFACTURING</li>
            <li><CheckCirc size={20} /> NSF CERTIFIED CGMP FACILITY</li>
            <li><CheckCirc size={20} /> 3RD PARTY LAB-TESTED BY EUROFINS</li>
            <li><CheckCirc size={20} /> 100% RECYCLABLE PACKAGING</li>
          </ul>
          <div style={{ display: "flex", gap: 26, marginTop: 30, color: "var(--mint)", justifyContent: "center" }}>
            <BadgeRing label="US FDA" sub="REGISTERED MFG" />
            <BadgeRing label="GMP" sub="CERTIFIED" />
            <BadgeRing label="EUROFINS" sub="LAB TESTED" />
            <BadgeRing label="VEGAN" sub="100%" />
          </div>
        </div>
      </section>

      <section className="pad-section center">
        <div style={{ maxWidth: 480, margin: "0 auto" }}><Mascot /></div>
        <h2 className="h-big h-display" style={{ marginTop: 40 }}>READY TO JOIN<br />THE PACK?</h2>
        <Link href="/shop" className="btn" style={{ marginTop: 26 }}>SHOP FAIRWAY WOLF <ArrowIcon /></Link>
      </section>
    </main>
  );
}
