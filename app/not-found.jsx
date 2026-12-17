import Link from "next/link";
import { ArrowIcon } from "./components/Icons";

export default function NotFound() {
  return (
    <main>
      <section className="page center">
        <p className="eyebrow" style={{ color: "var(--mint-deep)" }}>LOST IN THE ROUGH</p>
        <h1 className="h-big">404 — OUT OF<br />BOUNDS.</h1>
        <p className="serif-i" style={{ fontSize: 20, color: "#2E4A3A", marginTop: 10 }}>
          This page took a bad bounce. Let&apos;s get you back to the clubhouse.
        </p>
        <Link href="/" className="btn" style={{ marginTop: 26 }}>BACK TO THE CLUBHOUSE <ArrowIcon /></Link>
      </section>
    </main>
  );
}
