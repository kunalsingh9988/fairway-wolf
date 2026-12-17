export const metadata = { title: "Account — Fairy Wolf" };

export default function Account() {
  return (
    <main>
      <section className="page center" style={{ maxWidth: 560 }}>
        <p className="eyebrow" style={{ color: "var(--pixie-deep)" }}>YOUR DEN</p>
        <h1 className="h-big">WELCOME BACK,<br />WILD ONE.</h1>
        <p className="serif-i" style={{ fontSize: 20, color: "#443a63" }}>Log in to manage subscriptions, orders and your ritual.</p>
        <div className="account-box" style={{ textAlign: "left" }}>
          <label htmlFor="em">EMAIL</label>
          <input id="em" type="email" placeholder="you@pack.com" />
          <label htmlFor="pw">PASSWORD</label>
          <input id="pw" type="password" placeholder="••••••••" />
          <button className="btn btn--block" type="button">LOG IN</button>
          <a href="mailto:hello@fairywolf.co" style={{ fontSize: 13, textAlign: "center", textDecoration: "underline", color: "var(--grey)" }}>
            Forgot your password?
          </a>
          <p style={{ fontSize: 13, textAlign: "center", color: "var(--grey)" }}>
            New to the pack? <b style={{ color: "var(--pixie-deep)" }}>Create an account</b>
          </p>
        </div>
      </section>
    </main>
  );
}
