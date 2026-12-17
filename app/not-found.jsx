import Link from "next/link";
import { ArrowIcon } from "./components/Icons";

export default function NotFound() {
  return (
    <main>
      <section className="page center">
        <p className="eyebrow" style={{ color: "var(--pixie-deep)" }}>LOST IN THE WOODS</p>
        <h1 className="h-big">404 — OFF<br />THE TRAIL.</h1>
        <p className="serif-i" style={{ fontSize: 20, color: "#443a63", marginTop: 10 }}>
          This page wandered off the path. Let&apos;s get you back to the den.
        </p>
        <Link href="/" className="btn" style={{ marginTop: 26 }}>BACK TO THE DEN <ArrowIcon /></Link>
      </section>
    </main>
  );
}
