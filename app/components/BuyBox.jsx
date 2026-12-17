"use client";

import { useState } from "react";
import { ArrowIcon } from "./Icons";

export default function BuyBox({ product }) {
  const [added, setAdded] = useState(false);
  const addToCart = () => {
    window.dispatchEvent(new CustomEvent("fw:add", { detail: { slug: product.slug } }));
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };
  return (
    <div>
      <div className="deal">
        <span className="deal__tag">LIMITED TIME DEAL</span>
        <div>
          <div className="deal__pack">3 Packs <small>/ 90-day supply</small></div>
          <div className="deal__ship">Ships every 3 months · cancel anytime</div>
          <div className="deal__gift" style={{ color: "var(--p-deal)" }}>★ FREE GIFT 12ct Energy strips — Worth $20!</div>
        </div>
        <div className="deal__price">
          <b>$24.99</b><span style={{ fontWeight: 700 }}>/pack</span>
          <s>$119.97</s>
          <span style={{ fontWeight: 800 }}> $74.97</span>
          <div><span className="deal__off">38% OFF</span></div>
        </div>
      </div>

      <details className="options">
        <summary>SEE OTHER OPTIONS <span style={{ fontSize: 12 }}>▾</span></summary>
        <div className="options__list">
          <div className="options__item">
            <div><b>1 Pack</b><br /><small>30 strips · one-time</small></div>
            <div className="p">$39.99<span>/pack</span></div>
          </div>
          <div className="options__item">
            <div><b>2 Packs</b><br /><small>60-day supply · one-time</small></div>
            <div className="p">$29.99<span>/pack</span><s>$79.98</s><span>$59.98</span></div>
          </div>
          <div className="options__item" style={{ borderColor: "var(--mint)", borderWidth: 2.5 }}>
            <div><b>3 Packs</b><br /><small>90-day supply · subscription</small></div>
            <div className="p">$24.99<span>/pack</span><s>$119.97</s><span>$74.97</span></div>
          </div>
        </div>
      </details>

      <button className="btn btn--block" style={{ marginTop: 22 }} onClick={addToCart}>
        {added ? "ADDED TO YOUR BAG ✓" : "ADD TO CART"} <ArrowIcon />
      </button>
      <p className="pdp__hsa">
        HSA/FSA eligible with <b>Truemed</b>. <a href="/hsa-fsa">Learn more</a>
      </p>
    </div>
  );
}
