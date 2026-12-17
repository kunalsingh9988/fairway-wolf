import Link from "next/link";
import { ArrowIcon } from "../components/Icons";

export const metadata = { title: "HSA/FSA — Fairway Wolf" };

export default function HsaFsa() {
  return (
    <main>
      <section className="page" style={{ maxWidth: 720 }}>
        <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>SAVE ~30%</p>
        <h1 className="h-big">HSA/FSA<br />ELIGIBLE.</h1>
        <p className="lede">
          Fairway Wolf strips may be eligible for purchase with your HSA or FSA funds
          through our partner Truemed — meaning your supplements cost you roughly
          30% less, on pre-tax dollars.*
        </p>
        <h2>HOW IT WORKS</h2>
        <ul className="bul">
          <li>Add your Fairway Wolf strips to the cart and check out normally.</li>
          <li>Complete the quick Truemed qualification survey at checkout.</li>
          <li>If qualified, you get a Letter of Medical Necessity and pay with HSA/FSA dollars.</li>
          <li>Keep your receipt — that&apos;s it. The wolf handles the rest.</li>
        </ul>
        <h2>WHO QUALIFIES?</h2>
        <p>
          Qualification is determined by an independent licensed clinician via
          Truemed. Most customers using strips for sleep support, energy, or
          nutritional gaps are eligible.
        </p>
        <h2>THE FINE PRINT</h2>
        <p>
          *Truemed is for qualified customers. HSA/FSA tax savings vary. Fairway Wolf
          does not guarantee eligibility or reimbursement — your plan administrator
          has the final word.
        </p>
        <Link href="/shop" className="btn" style={{ marginTop: 30 }}>SHOP WITH HSA/FSA <ArrowIcon /></Link>
      </section>
    </main>
  );
}
