import Link from "next/link";
import { ArrowIcon } from "../../components/Icons";

export const metadata = { title: "HSA/FSA — Fairway Wolf" };

export default function HsaFsa() {
  return (
    <main>
      <section className="page" style={{ maxWidth: 720 }}>
        <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>SAVE ~30%</p>
        <h1 className="h-big">HSA/FSA<br />ELIGIBLE.</h1>
        <p className="lede">
          Fairway Wolf strips may be eligible for purchase with your HSA or FSA funds —
          meaning your supplements could cost you roughly 30% less, on pre-tax dollars.*
        </p>
        <h2>HOW IT WORKS</h2>
        <ul className="bul">
          <li>Add your Fairway Wolf strips to the cart and check out normally.</li>
          <li>Save your itemized receipt from the order confirmation email.</li>
          <li>Submit the receipt to your HSA/FSA plan administrator for reimbursement.</li>
          <li>Keep your receipt — that&apos;s it. The wolf handles the rest.</li>
        </ul>
        <h2>WHO QUALIFIES?</h2>
        <p>
          Eligibility is set by your plan administrator. Most customers using strips for
          sleep support, energy, or nutritional gaps submit successfully — but your
          plan has the final word.
        </p>
        <h2>THE FINE PRINT</h2>
        <p>
          *HSA/FSA tax savings vary by plan. Fairway Wolf does not guarantee eligibility
          or reimbursement — your plan administrator has the final word.
        </p>
        <Link href="/shop" className="btn" style={{ marginTop: 30 }}>SHOP WITH HSA/FSA <ArrowIcon /></Link>
      </section>
    </main>
  );
}
