export const metadata = { title: "Privacy Policy — Fairway Wolf" };

export default function Privacy() {
  return (
    <main>
      <section className="page" style={{ maxWidth: 720 }}>
        <h1 className="h-big">PRIVACY POLICY</h1>
        <p className="lede">Last updated: December 2026</p>
        <h2>THE SHORT VERSION</h2>
        <p>We collect only what we need to ship your strips and keep the pack running. We never sell your data. Ever.</p>
        <h2>WHAT WE COLLECT</h2>
        <ul className="bul">
          <li>Order info: name, address, email, purchase history</li>
          <li>Site analytics: anonymized usage and performance data</li>
          <li>Emails: if you join the pack newsletter, we store your email</li>
        </ul>
        <h2>HOW WE USE IT</h2>
        <ul className="bul">
          <li>Fulfilling orders and customer support</li>
          <li>Sending offers you asked for (unsubscribe anytime)</li>
          <li>Improving the site experience</li>
        </ul>
        <h2>YOUR RIGHTS</h2>
        <p>
          Request access, correction or deletion of your data anytime at
          {" "}<a href="mailto:privacy@fairwaywolf.co" style={{ textDecoration: "underline" }}>privacy@fairwaywolf.co</a>.
        </p>
        <h2>COOKIES</h2>
        <p>We use essential cookies for cart and session state, plus optional analytics cookies you can decline.</p>
      </section>
    </main>
  );
}
