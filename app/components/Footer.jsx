import Link from "next/link";
import { LogoGlyph, WolfMark, Social, ArrowIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brand">
        <div className="footer__word">
          <LogoGlyph color="#a875ff" />
          FairyWolf<span style={{ fontSize: 16, verticalAlign: "super" }}>®</span>
        </div>
        <p className="footer__tag">Unleash Your Inner Magic.™</p>
        <div className="footer__mark">
          <WolfMark color="#a875ff" />
        </div>
        <Link href="/shop" className="btn btn--soft">SHOP ALL PRODUCTS <ArrowIcon /></Link>
      </div>

      <div className="footer__cols">
        <div>
          <h4>SHOP</h4>
          <Link href="/shop">Starter Kit</Link>
          <Link href="/products/moonlit-sleep-in-a-strip">Sleep</Link>
          <Link href="/products/wild-energy-in-a-strip">Energy</Link>
          <Link href="/products/moonbeam-beauty-in-a-strip">Beauty</Link>
          <Link href="/products/fae-essentials-in-a-strip">Essentials</Link>
        </div>
        <div>
          <h4>COMPANY</h4>
          <Link href="/">Home</Link>
          <Link href="/science">Science</Link>
          <Link href="/reviews">Reviews</Link>
          <a href="mailto:hello@fairywolf.co">Contact</a>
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
        <a href="https://instagram.com/fairywolf" aria-label="Instagram"><Social.ig /></a>
        <a href="https://x.com/fairywolf_" aria-label="X"><Social.x /></a>
        <a href="https://tiktok.com/@fairywolf" aria-label="TikTok"><Social.tt /></a>
        <a href="https://facebook.com/fairywolf" aria-label="Facebook"><Social.fb /></a>
      </div>

      <div className="footer__legal">
        <p>†These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure or prevent any disease.</p>
        <p>*HSA/FSA eligibility is for qualified customers. Tax savings vary. Fairy Wolf is a demo brand experience.</p>
        <p>FAIRY WOLF®, IN A STRIP®, and the Fairy Wolf logo are trademarks of Fairy Wolf Inc. Protected by issued U.S. and international patents. All rights reserved.</p>
      </div>

      <div className="footer__bar">
        <span>© 2026 Fairy Wolf Inc.</span>
        <nav>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/policies/shipping-policy">Shipping Policy</Link>
        </nav>
      </div>
    </footer>
  );
}
