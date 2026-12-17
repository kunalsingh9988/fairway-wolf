import Link from "next/link";
import { LogoGlyph, WolfMark, Social, ArrowIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <div className="footer__word">
          <LogoGlyph color="#6EE7B7" />
          FairwayWolf<span style={{ fontSize: 16, verticalAlign: "super" }}>®</span>
        </div>
        <p className="footer__tag">Real Golf. Real Life.™</p>
        <div className="footer__mark">
          <WolfMark color="#6EE7B7" />
        </div>
        <Link href="/shop" className="btn btn--soft">SHOP ALL PRODUCTS <ArrowIcon /></Link>
      </div>

      <div className="footer__cols">
        <div>
          <h4>SHOP</h4>
          <Link href="/shop">Round Kit</Link>
          <Link href="/products/first-tee-energy-in-a-strip">Energy</Link>
          <Link href="/products/fairway-focus-in-a-strip">Focus</Link>
          <Link href="/products/back-nine-recovery-in-a-strip">Recovery</Link>
          <Link href="/products/19th-hole-sleep-in-a-strip">Sleep</Link>
        </div>
        <div>
          <h4>COMPANY</h4>
          <Link href="/">Home</Link>
          <Link href="/science">Science</Link>
          <Link href="/reviews">Reviews</Link>
          <a href="mailto:hello@fairwaywolf.co">Contact</a>
        </div>
        <div>
          <h4>HELP</h4>
          <Link href="/store-locator">Store Locator</Link>
          <Link href="/policies/shipping-policy">Shipping</Link>
          <Link href="/policies/refund-policy">Returns</Link>
          <Link href="/hsa-fsa">HSA/FSA</Link>
          <Link href="/account">Account</Link>
        </div>
      </div>

      <div className="footer__social">
        <a href="https://instagram.com/fairwaywolf" aria-label="Instagram"><Social.ig /></a>
        <a href="https://x.com/fairwaywolf_" aria-label="X"><Social.x /></a>
        <a href="https://tiktok.com/@fairwaywolf" aria-label="TikTok"><Social.tt /></a>
        <a href="https://facebook.com/fairwaywolf" aria-label="Facebook"><Social.fb /></a>
      </div>

      <div className="footer__legal">
        <p>†These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.</p>
        <p>*HSA/FSA eligibility is for qualified customers. Tax savings vary. Fairway Wolf is a demo brand experience.</p>
        <p>FAIRWAY WOLF®, IN A STRIP®, and the Fairway Wolf logo are trademarks of Fairway Wolf Inc. Protected by issued U.S. and international patents. All rights reserved.</p>
      </div>

      <div className="footer__bar">
        <span>© 2026 Fairway Wolf Inc.</span>
        <nav>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/policies/shipping-policy">Shipping Policy</Link>
        </nav>
      </div>
    </footer>
  );
}
