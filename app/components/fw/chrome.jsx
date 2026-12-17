"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { BagProvider, useBag, SIZES, totals, tinLabel } from "./bag";
import { animate, loop, openPanel, reduceMotion, swipe } from "./util";
import { GUIDE_STEPS, POSTS } from "./data";

export function Icon({ name, cls = "icon", flip, top }) {
  return (
    <svg className={`${cls}${flip ? " flip" : ""}${top ? " top" : ""}`} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

export function TinStack({ n = 1 }) {
  return (
    <span className="tin-stack" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i key={i} />
      ))}
    </span>
  );
}

function useDialogClose(dialogRef) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const close = dialog.querySelector(".close");
    const onClose = () => dialog.close();
    const onClick = (e) => {
      if (e.target.closest("a")) dialog.close();
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        dialog.close();
    };
    close?.addEventListener("click", onClose);
    dialog.addEventListener("click", onClick);
    return () => {
      close?.removeEventListener("click", onClose);
      dialog.removeEventListener("click", onClick);
    };
  }, [dialogRef]);
}

function CartDialog() {
  const ref = useRef(null);
  const { bag, changeLine, total } = useBag();
  useDialogClose(ref);
  return (
    <dialog id="cart" aria-labelledby="bagTitle" ref={ref}>
      <button className="close round" aria-label="Close dialog">
        <Icon name="close" />
      </button>
      <h2 id="bagTitle">Your bag</h2>
      <div className="empty" hidden={!!total}>
        <p>Your bag is empty.</p>
        <a href="#shop" className="btn">
          Shop Energy Strips <Icon name="arrow" />
        </a>
      </div>
      <div className="filled" hidden={!total}>
        <div id="bag-items">
          {SIZES.map(
            (n) =>
              bag[n] > 0 && (
                <div className="lineitem" key={n}>
                  <div className="bag-preview">
                    <TinStack n={n} />
                  </div>
                  <div>
                    <h3>Energy · {n}-tin bundle</h3>
                    <p>Cranberry · {totals(n * bag[n])}</p>
                    <div className="qty">
                      <button
                        aria-label={`Decrease ${n}-tin bundle quantity`}
                        onClick={() => changeLine(n, bag[n] - 1)}
                      >
                        <Icon name="minus" />
                      </button>
                      <output>{bag[n]}</output>
                      <button
                        aria-label={`Increase ${n}-tin bundle quantity`}
                        disabled={bag[n] >= 99}
                        onClick={() => changeLine(n, bag[n] + 1)}
                      >
                        <Icon name="plus" />
                      </button>
                    </div>
                  </div>
                  <button
                    className="remove"
                    aria-label={`Remove ${n}-tin bundle`}
                    onClick={() => changeLine(n, 0)}
                  >
                    Remove
                  </button>
                </div>
              )
          )}
        </div>
        <div className="bundle-summary">
          <b>Bag total</b>
          <span id="bag-total" aria-live="polite">
            {totals(total)}
          </span>
        </div>
        <p>Saved on this device. Pricing and checkout will be available at launch.</p>
        <a href="#launch" className="btn">
          Get launch updates <Icon name="arrow" />
        </a>
      </div>
    </dialog>
  );
}

function DemoDialog() {
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const playingRef = useRef(playing);
  playingRef.current = playing;
  const stepRef = useRef(step);
  stepRef.current = step;
  const frameRef = useRef(null);
  const progressRef = useRef(null);
  useDialogClose(ref);

  const playback = (state) => setPlaying(state);

  const startGuide = (index, auto) => {
    const s = loop(index, GUIDE_STEPS.length);
    setStep(s);
    if (frameRef.current) {
      frameRef.current.style.backgroundImage = `url(/design/${GUIDE_STEPS[s].picture}.webp)`;
      animate(frameRef.current, "moving");
    }
    const progress = progressRef.current;
    if (progress) {
      progress.style.animation = "none";
      void progress.offsetWidth;
      progress.style.animation = "";
    }
    playback(auto ?? playingRef.current);
  };

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onOpened = (e) => {
      if (e.detail === "demo") startGuide(0, !reduceMotion().matches);
    };
    const onProgressEnd = () => {
      if (!dialog.open) return;
      if (stepRef.current === GUIDE_STEPS.length - 1) playback(false);
      else startGuide(stepRef.current + 1);
    };
    const onClose = () => playback(false);
    const el = progressRef.current;
    document.addEventListener("fw:opened", onOpened);
    el?.addEventListener("animationend", onProgressEnd);
    dialog.addEventListener("close", onClose);
    swipe(dialog, (dir) => startGuide(stepRef.current + dir));
    return () => {
      document.removeEventListener("fw:opened", onOpened);
      el?.removeEventListener("animationend", onProgressEnd);
      dialog.removeEventListener("close", onClose);
    };
  }, []);

  const [title, instruction] = [GUIDE_STEPS[step].title, GUIDE_STEPS[step].instruction];
  const middle = () => {
    const finished = progressRef.current
      ?.getAnimations?.()
      .some((a) => a.playState === "finished");
    if (reduceMotion().matches || (!playing && step === GUIDE_STEPS.length - 1 && finished))
      startGuide(step + 1, !reduceMotion().matches);
    else playback(!playing);
  };

  return (
    <dialog
      id="demo"
      aria-labelledby="demoTitle"
      ref={ref}
      className={playing ? "" : "paused"}
    >
      <button className="close round" aria-label="Close dialog">
        <Icon name="close" />
      </button>
      <div className="film">
        <div id="frame" ref={frameRef} />
        <div className="progress" ref={progressRef} />
      </div>
      <div className="demo-info">
        <p className="tag" id="step">
          Step 0{step + 1} / 0{GUIDE_STEPS.length}
        </p>
        <h2 id="demoTitle">{title}</h2>
        <p id="instruction">{instruction}</p>
        <small>Maximum of one strip per day.</small>
        <div className="controls">
          <button className="round" aria-label="Previous step" onClick={() => startGuide(step - 1)}>
            <Icon name="arrow" flip />
          </button>
          <button
            className="round"
            aria-label={playing ? "Pause guide" : "Play guide"}
            onClick={middle}
          >
            <Icon name={playing ? "pause" : "play"} />
          </button>
          <button className="round" aria-label="Next step" onClick={() => startGuide(step + 1)}>
            <Icon name="arrow" />
          </button>
        </div>
      </div>
    </dialog>
  );
}

function ReviewDialog() {
  const ref = useRef(null);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  useDialogClose(ref);
  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("Sending…");
    setTimeout(() => {
      setStatus("Thank you. Your review is awaiting moderation.");
      setSending(false);
      e.target.reset();
    }, 500);
  };
  return (
    <dialog id="review" aria-labelledby="reviewTitle" ref={ref}>
      <button className="close round" aria-label="Close dialog">
        <Icon name="close" />
      </button>
      <h2 id="reviewTitle">Your review</h2>
      <form name="review" onSubmit={submit}>
        <label>
          First name
          <input required maxLength={40} name="name" autoComplete="given-name" />
        </label>
        <label>
          Rating
          <select required name="rating" defaultValue="">
            <option value="" disabled>
              Choose a rating
            </option>
            <option value="5">5 stars</option>
            <option value="4">4 stars</option>
            <option value="3">3 stars</option>
            <option value="2">2 stars</option>
            <option value="1">1 star</option>
          </select>
        </label>
        <label>
          Your experience
          <textarea required maxLength={1200} name="comment" rows={4} />
        </label>
        <button type="submit" className="btn" disabled={sending}>
          Submit Review <Icon name="arrow" />
        </button>
        <small role="status">{status}</small>
      </form>
    </dialog>
  );
}

function PostDialog() {
  const ref = useRef(null);
  const [post, setPost] = useState(0);
  const postRef = useRef(post);
  postRef.current = post;
  useDialogClose(ref);
  const showPost = (index) => setPost(loop(index, POSTS.length));
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const onOpenPost = (e) => {
      setPost(loop(e.detail, POSTS.length));
      if (!dialog.open) openPanel("post");
    };
    document.addEventListener("fw:post", onOpenPost);
    swipe(dialog, (dir) => showPost(postRef.current + dir));
    return () => document.removeEventListener("fw:post", onOpenPost);
  }, []);
  return (
    <dialog id="post" aria-label="Instagram preview" ref={ref}>
      <button className="close round" aria-label="Close dialog">
        <Icon name="close" />
      </button>
      <img src={POSTS[post].src} alt={POSTS[post].alt} />
      <div className="controls">
        <button className="round" aria-label="Previous photo" onClick={() => showPost(post - 1)}>
          <Icon name="arrow" flip />
        </button>
        <b>{POSTS[post].alt}</b>
        <button className="round" aria-label="Next photo" onClick={() => showPost(post + 1)}>
          <Icon name="arrow" />
        </button>
      </div>
    </dialog>
  );
}

const HOME_NAV = [
  ["Shop", "/energy-strips"],
  ["The Strip", "#formula"],
  ["How It Works", "#how"],
  ["Compare", "#compare"],
  ["Reviews", "#reviews"],
  ["FAQ", "#faq"],
];
const PDP_NAV = [
  ["Shop", "#shop"],
  ["The Strip", "#formula"],
  ["How It Works", "#how"],
  ["Facts", "#facts"],
  ["Reviews", "#reviews"],
  ["FAQ", "#faq"],
];

function FwHeader() {
  const { total } = useBag();
  const pathname = usePathname();
  const isPdp = pathname.startsWith("/energy-strips");
  const nav = isPdp ? PDP_NAV : HOME_NAV;
  const countRef = useRef(null);
  const [open, setOpen] = useState(false);
  const prevTotal = useRef(total);
  useEffect(() => {
    if (prevTotal.current !== total) {
      prevTotal.current = total;
      animate(countRef.current, "bump");
    }
  }, [total]);
  useEffect(() => {
    const close = (e) => { if (!e.target.closest("#menu")) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  return (
    <header>
      <div className="wrap">
        <a className="brand" href="/" aria-label="Fairway Wolf home">
          <span></span>
          <span></span>
        </a>
        <nav id="links" aria-label="Main" className={open ? "open" : ""}>
          {nav.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <div className="tools">
          <button
            className="bag"
            aria-label={`Open shopping bag, ${tinLabel(total)}`}
            onClick={() => openPanel("cart")}
          >
            <Icon name="bag" />
            <span id="count" ref={countRef}>
              {total}
            </span>
          </button>
          <a className="btn compact" href={isPdp ? "#shop" : "/energy-strips"}>
            {isPdp ? "Choose Bundle" : "Shop Now"} <Icon name="up" />
          </a>
          <button
            id="menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="links"
            onClick={(e) => {
              e.stopPropagation();
              setOpen(!open);
            }}
          >
            <Icon name="menu" />
            <Icon name="close" />
          </button>
        </div>
      </div>
    </header>
  );
}

function MobileOffer() {
  const [hidden, setHidden] = useState(true);
  useEffect(() => {
    const phone = window.matchMedia("(max-width:740px)");
    const offer = document.querySelector(".mobile-offer");
    const positionOffer = () => {
      if (!phone.matches) {
        setHidden(true);
        return;
      }
      const visible = (el) =>
        !!el &&
        el.getBoundingClientRect().top < window.innerHeight &&
        el.getBoundingClientRect().bottom > 0;
      const launch = document.getElementById("launch");
      setHidden(
        visible(document.querySelector(".hero")) ||
          visible(document.getElementById("shop")) ||
          visible(document.getElementById("planner")) ||
          (launch && launch.getBoundingClientRect().top < window.innerHeight) ||
          visible(document.querySelector(".story")) ||
          document.getElementById("links")?.classList.contains("open") ||
          !!document.querySelector(".fw dialog[open]")
      );
    };
    const io = new IntersectionObserver(positionOffer);
    document
      .querySelectorAll(".fw .hero,.fw #shop,.fw #planner,.fw .story,.fw #launch,.fw footer")
      .forEach((s) => io.observe(s));
    const mo = new MutationObserver(positionOffer);
    document
      .querySelectorAll(".fw dialog,.fw #links")
      .forEach((el) => mo.observe(el, { attributes: true, attributeFilter: ["class", "open"] }));
    phone.addEventListener("change", positionOffer);
    window.addEventListener("pageshow", positionOffer);
    positionOffer();
    return () => {
      io.disconnect();
      mo.disconnect();
      phone.removeEventListener("change", positionOffer);
      window.removeEventListener("pageshow", positionOffer);
    };
  }, []);
  return (
    <aside className="mobile-offer" aria-label="Energy Strips launch" hidden={hidden}>
      <a href="#shop">
        <img src="/design/front.webp" width="48" height="48" alt="" />
        <span>
          Energy Strips<small>Cranberry · 30 strips</small>
        </span>
      </a>
      <a className="btn" href="#launch">
        Notify me <Icon name="arrow" />
      </a>
    </aside>
  );
}

function FwFooter() {
  const pathname = usePathname();
  const isPdp = pathname.startsWith("/energy-strips");
  const links = [
    ["Shop", isPdp ? "#shop" : "/energy-strips"],
    ["The Strip", "#formula"],
    ["How It Works", "#how"],
    ["About", isPdp ? "/#about" : "#about"],
    ["Reviews", "#reviews"],
    ["FAQ", "#faq"],
  ];
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <a className="brand" href="/" aria-label="Fairway Wolf home">
            <span></span>
            <span></span>
          </a>
          <nav aria-label="Footer">
            {links.map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a href={isPdp ? "#home" : "#home"} className="round" aria-label="Back to top">
            <Icon name="arrow" top />
          </a>
        </div>
        <p>
          *These statements have not been evaluated by the Food and Drug Administration. This
          product is not intended to diagnose, treat, cure, or prevent any disease.
        </p>
        <small>© 2026 Fairway Wolf. All rights reserved.</small>
      </div>
    </footer>
  );
}

export default function FwChrome({ children }) {
  useEffect(() => {
    document.body.id = "home";
    // Scroll progress bar under the header
    const scrollProgress = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty(
        "--progress",
        height ? Math.max(0, Math.min(1, window.scrollY / height)) : 0
      );
    };
    window.addEventListener("scroll", scrollProgress, { passive: true });
    window.addEventListener("resize", scrollProgress);
    scrollProgress();

    // Scroll-in reveals
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.remove("waiting");
            target.classList.add("landed");
            reveal.unobserve(target);
          }
        }),
      { threshold: 0.06 }
    );
    document.querySelectorAll(".fw .reveal").forEach((el) => {
      if (el.getBoundingClientRect().top > window.innerHeight) el.classList.add("waiting");
      reveal.observe(el);
    });

    // data-open dialog triggers
    const onClick = (e) => {
      const trigger = e.target.closest("[data-open]");
      if (trigger) openPanel(trigger.dataset.open);
    };
    document.addEventListener("click", onClick);

    // Arrow-key paging for gallery / demo / post
    const onKey = (e) => {
      const dir = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
      if (!dir) return;
      document.dispatchEvent(new CustomEvent("fw:arrow", { detail: dir }));
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.id = "";
      reveal.disconnect();
      window.removeEventListener("scroll", scrollProgress);
      window.removeEventListener("resize", scrollProgress);
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);
  return (
    <BagProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <a className="notice" href="#launch">
        <Icon name="flag" /> Get notified at launch <Icon name="up" />
      </a>
      <FwHeader />
      <main id="main">{children}</main>
      <MobileOffer />
      <FwFooter />
      <CartDialog />
      <DemoDialog />
      <ReviewDialog />
      <PostDialog />
    </BagProvider>
  );
}
