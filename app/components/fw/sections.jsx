"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import { useBag, SIZES, totals } from "./bag";
import { animate, loop, openPanel, reduceMotion, swipe } from "./util";
import { Icon, TinStack } from "./chrome";
import {
  FAQS,
  FORMATS,
  GUIDE_STEPS,
  HOME_SHOTS,
  NOTES,
  PDP_SHOTS,
  POSTS,
  REVIEWS,
} from "./data";

/* ---------- small shared pieces ---------- */

export function Tag({ children, icon }) {
  return (
    <p className="tag">
      {icon ? <Icon name={icon} /> : null}
      {children}
    </p>
  );
}

import { BADGES } from "./data";

export function Badges() {
  return (
    <ul className="badges" aria-label="Product highlights">
      {BADGES.map((b) => (
        <li key={b.label}>
          <Icon name={b.icon} />
          {b.label}
        </li>
      ))}
    </ul>
  );
}

/* ---------- hero ---------- */

function SplitLine({ text }) {
  return (
    <>
      {Array.from(text).map((ch, i) =>
        ch === " " ? (
          <Fragment key={i}> </Fragment>
        ) : (
          <i key={i} style={{ "--delay": `${i * 26}ms` }}>
            {ch}
          </i>
        )
      )}
    </>
  );
}

export function Hero() {
  return (
    <section className="hero" aria-label="Fairway Wolf Energy">
      <picture className="scene">
        <source media="(max-width:740px)" srcSet="/design/energy-portrait.webp" />
        <img
          src="/design/energy-course.webp"
          fetchPriority="high"
          alt="Fairway Wolf cranberry Energy tin beside a golf ball and lime tee at sunrise"
          width="1860"
          height="846"
        />
      </picture>
      <div className="wrap">
        <div className="copy">
          <p className="tag" id="kicker">
            Golf Performance Nutrition
          </p>
          <h1 aria-label="Own the back nine.">
            <span aria-hidden="true">
              <SplitLine text="Own the" />
              <svg className="sparks" viewBox="0 0 66 60" aria-hidden="true">
                <path d="m7 32 5-25m12 33 21-26M34 53l26-9" />
              </svg>
            </span>{" "}
            <em aria-hidden="true">
              <SplitLine text="Back Nine." />
            </em>
          </h1>
          <p id="intro">
            Fast-dissolving energy strips for golfers. Get the energy and focus you need from the
            first tee to the final putt.*
          </p>
          <div className="actions">
            <a className="btn" href="/energy-strips" id="primary">
              Shop Energy Strips <Icon name="arrow" />
            </a>
            <button className="watch" data-open="demo">
              <span>
                <Icon name="play" />
              </span>
              How It Works
            </button>
          </div>
        </div>
        <a href="#formula" className="scribble">
          Inside the strip
          <svg aria-hidden="true" viewBox="0 0 79 52">
            <path d="M3 9C29 -6 65 16 48 26C31 37 34 -7 61 13Q72 21 71 45M60 34L71 47L77 32" />
          </svg>
        </a>
      </div>
    </section>
  );
}

/* ---------- blueprint / formula lab ---------- */

export function Blueprint() {
  const labRef = useRef(null);
  const [mode, setMode] = useState(0); // 0 benefits, 1 ingredients
  const [sel, setSel] = useState(0);
  const detailRef = useRef(null);
  const runDiagram = () => {
    const lab = labRef.current;
    if (!lab) return;
    lab.classList.remove("running");
    void lab.offsetWidth;
    lab.classList.add("running");
  };
  const selectNote = (i) => {
    setSel(i);
    animate(detailRef.current, "fresh");
  };
  useEffect(() => {
    const lab = labRef.current;
    if (!lab) return;
    const io = new IntersectionObserver(
      ([entry], observer) => {
        if (entry.isIntersecting) {
          runDiagram();
          observer.disconnect();
        }
      },
      { threshold: 0.19 }
    );
    io.observe(lab);
    return () => io.disconnect();
  }, []);
  const current = NOTES[sel][mode === 0 ? "benefit" : "ingredient"];
  return (
    <section id="formula" className="section light" aria-labelledby="strip-title">
      <div className="wrap">
        <div className="lab-head">
          <div>
            <Tag>Inside the strip</Tag>
            <h2 id="strip-title">
              Small strip. <em>Big game.</em>
            </h2>
          </div>
          <div className="switch" role="group" aria-label="Explore Energy Strips">
            <button
              aria-pressed={mode === 0}
              onClick={() => {
                setMode(0);
                selectNote(0);
                runDiagram();
              }}
            >
              Benefits
            </button>
            <button
              aria-pressed={mode === 1}
              onClick={() => {
                setMode(1);
                selectNote(0);
                runDiagram();
              }}
            >
              Ingredients
            </button>
          </div>
        </div>
        <div className="blueprint" ref={labRef}>
          <div className="lab-visual">
            <div className="target-rings" aria-hidden="true"></div>
            <div className="exploded">
              <img
                className="lid"
                width="640"
                height="640"
                loading="lazy"
                src="/design/exploded.webp"
                alt=""
              />
              <img
                className="base"
                width="640"
                height="640"
                loading="lazy"
                src="/design/exploded.webp"
                alt="Exploded view of the Fairway Wolf Energy tin and cranberry sachet"
              />
            </div>
            <svg
              className="leaders"
              viewBox="0 0 1000 500"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path d="M411 143 351 106H249" pathLength="1" style={{ "--n": 0 }} className={sel === 0 ? "selected" : ""} />
              <path d="M589 143 649 106H751" pathLength="1" style={{ "--n": 1 }} className={sel === 1 ? "selected" : ""} />
              <path d="M411 323 351 394H249" pathLength="1" style={{ "--n": 2 }} className={sel === 2 ? "selected" : ""} />
              <path d="M589 323 649 394H751" pathLength="1" style={{ "--n": 3 }} className={sel === 3 ? "selected" : ""} />
            </svg>
            {NOTES.map((n, i) => (
              <button
                key={i}
                className={`callout c${i}`}
                style={{ "--n": i }}
                aria-pressed={sel === i}
                aria-controls="strip-detail"
                onClick={() => selectNote(i)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") selectNote(i);
                }}
              >
                <span className="marker" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="note">
                  <span className="benefit" hidden={mode !== 0}>
                    <Icon name={n.icon} />
                    <strong>{n.benefit.title}</strong>
                    <span>{n.benefit.text}</span>
                  </span>
                  <span className="ingredient" hidden={mode !== 1}>
                    <b>{n.ingredient.dose}</b>
                    <strong>{n.ingredient.title}</strong>
                    <span>{n.ingredient.text}</span>
                  </span>
                </span>
              </button>
            ))}
          </div>
          <div id="strip-detail" aria-live="polite" ref={detailRef}>
            <strong>{current.title}</strong>
            <p>{current.text}</p>
          </div>
          <div className="lab-footer">
            <button id="repeat" onClick={runDiagram}>
              <Icon name="timer" /> Replay animation
            </button>
            <a className="under" href="#all-ingredients">
              Full ingredient list <Icon name="down" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- three steps ---------- */

export function Steps() {
  return (
    <section id="how" className="section dark">
      <div className="wrap steps reveal">
        <div>
          <Tag>How it works</Tag>
          <h2>
            Tee time in <br />
            <em>three steps.</em>
          </h2>
          <ol>
            {GUIDE_STEPS.map((s, i) => (
              <li key={s.title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.instruction}</p>
                </div>
              </li>
            ))}
          </ol>
          <strong>Maximum of one strip per day.</strong>
        </div>
        <div className="photo">
          <img
            src="/design/peel.webp"
            alt="A golfer taking a cranberry sachet out of the open Energy tin"
            loading="lazy"
          />
          <button data-open="demo" className="play" aria-label="Play the three steps">
            <Icon name="play" />
          </button>
          <div className="stamp">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="rim" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
              </defs>
              <text>
                <textPath href="#rim" textLength="288">
                  FAIRWAY WOLF ✦ MADE FOR GOLF ✦{" "}
                </textPath>
              </text>
            </svg>
            <Icon name="flag" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- compare ---------- */

export function Compare() {
  const [fmt, setFmt] = useState(0);
  const cellsRef = useRef([]);
  const choose = (i) => {
    setFmt(i);
    cellsRef.current.forEach((cell, row) => {
      if (!cell) return;
      cell.textContent = FORMATS[i][row + 1];
      if (!reduceMotion().matches)
        cell.animate(
          [{ opacity: 0, translate: "0 6px" }, { opacity: 1, translate: "0 0" }],
          { duration: 220 }
        );
    });
  };
  return (
    <section className="section light" id="compare" aria-labelledby="compare-title">
      <div className="wrap versus reveal">
        <div>
          <Tag>The bag check</Tag>
          <h2 id="compare-title">
            Strip vs. <em>Sip.</em>
          </h2>
          <p>
            Walking 18? See what goes in your bag and what it takes to get ready for the first tee.
          </p>
          <div className="options" role="group" aria-label="Compare Energy Strips with">
            {FORMATS.map((f, i) => (
              <button key={f[0]} aria-pressed={fmt === i} onClick={() => choose(i)}>
                {f[0]}
              </button>
            ))}
          </div>
        </div>
        <table className="matchup" aria-live="polite" aria-label="On-course format comparison">
          <thead>
            <tr>
              <th scope="col">On course</th>
              <th scope="col">Wolf strips</th>
              <th scope="col">{FORMATS[fmt][0]}</th>
            </tr>
          </thead>
          <tbody>
            {["What you carry", "Prep", "Caffeine", "Where it fits"].map((row, i) => (
              <tr key={row}>
                <th scope="row">{row}</th>
                <td>
                  {["One flat sachet", "Peel and dissolve", "50 mg per strip", "Scorecard pocket"][i]}
                </td>
                <td ref={(el) => (cellsRef.current[i] = el)}>{FORMATS[fmt][i + 1]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <a className="under" href="/energy-strips">
          Explore Energy Strips <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}

/* ---------- bundle selector + qty ---------- */

function BundleCards({ name, onPick }) {
  const { tins } = useBag();
  return (
    <fieldset className="bundles">
      <legend>Choose your bundle</legend>
      <div className="bundle-list">
        {SIZES.map((n) => (
          <label key={n}>
            <input
              type="radio"
              name={name}
              value={n}
              checked={tins === n}
              onChange={() => onPick(n)}
            />
            <span className="bundle-card">
              <TinStack n={n} />
              <strong>
                {n} Tin{n > 1 ? "s" : ""}
              </strong>
              <span>{30 * n} strips</span>
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function QtyStepper({ value, onChange, max = 99 }) {
  return (
    <div className="qty">
      <button
        aria-label="Decrease bundle quantity"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Icon name="minus" />
      </button>
      <output>{value}</output>
      <button
        aria-label="Increase bundle quantity"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
      >
        <Icon name="plus" />
      </button>
    </div>
  );
}

function useGallery(shots) {
  const [shot, setShot] = useState(0);
  const shotRef = useRef(shot);
  shotRef.current = shot;
  const total = shots.length + 1; // last thumb = bundle preview
  const selectPhoto = (index) => setShot(loop(index, total));
  return { shot, shotRef, selectPhoto, total, isPreview: shot === shots.length };
}

function useGalleryKeys(selectPhoto, shotRef, extraCheck) {
  useEffect(() => {
    const onArrow = (e) => {
      const dir = e.detail;
      if (extraCheck?.() || document.activeElement?.closest(".gallery")) selectPhoto(shotRef.current + dir);
    };
    document.addEventListener("fw:arrow", onArrow);
    return () => document.removeEventListener("fw:arrow", onArrow);
  }, []);
}

/* ---------- home buy box ---------- */

export function ShopSection() {
  const { tins, setTins, quantity, setQuantity, bag, addBundles } = useBag();
  const { shot, shotRef, selectPhoto, isPreview } = useGallery(HOME_SHOTS);
  const mainRef = useRef(null);
  const galleryRef = useRef(null);
  useGalleryKeys(selectPhoto, shotRef);
  useEffect(() => {
    swipe(mainRef.current, (dir) => selectPhoto(shotRef.current + dir));
    swipe(galleryRef.current?.querySelector(".pack-preview"), (dir) =>
      selectPhoto(shotRef.current + dir)
    );
  }, []);
  const chooseBundle = (n) => {
    setTins(n);
    selectPhoto(HOME_SHOTS.length);
  };
  const max = Math.max(1, 99 - bag[tins]);
  const cur = Math.min(quantity, max);
  return (
    <section id="shop" className="section light">
      <div className="wrap product reveal">
        <div className="gallery" ref={galleryRef}>
          <div
            className="pack-preview"
            role="img"
            aria-label={`Fairway Wolf Energy · ${totals(tins)}`}
            hidden={!isPreview}
          >
            <TinStack n={tins} />
          </div>
          <img
            className="mainshot"
            ref={mainRef}
            src={HOME_SHOTS[Math.min(shot, HOME_SHOTS.length - 1)].src}
            width="640"
            height="640"
            alt={`Fairway Wolf cranberry energy strips — ${HOME_SHOTS[Math.min(shot, HOME_SHOTS.length - 1)].alt}`}
            loading="lazy"
            hidden={isPreview}
          />
          <div>
            {HOME_SHOTS.map((s, i) => (
              <button
                key={s.alt}
                aria-label={s.alt}
                aria-pressed={shot === i}
                onClick={() => selectPhoto(i)}
              >
                <img src={s.src} loading="lazy" width="70" height="70" alt={s.alt} />
              </button>
            ))}
            <button
              aria-label="View selected bundle"
              aria-pressed={isPreview}
              onClick={() => selectPhoto(HOME_SHOTS.length)}
            >
              <TinStack n={tins} />
            </button>
          </div>
        </div>
        <div>
          <Tag>Fairway Wolf</Tag>
          <h2>Energy strips</h2>
          <h3>Cranberry flavor</h3>
          <p>
            Thirty individually wrapped strips in one pocket-sized tin. Slip a sachet into your
            scorecard holder and leave the shaker at home.
          </p>
          <ul className="ticks">
            <li>50 mg green tea caffeine per strip</li>
            <li>30 mg L-theanine + 1,000 mcg vitamin B12</li>
            <li>Gluten-free and non-GMO</li>
          </ul>
          <BundleCards name="bundle" onPick={chooseBundle} />
          <div className="bundle-summary">
            <b>Bundle quantity</b>
            <span id="chosen-total" aria-live="polite">
              {totals(tins * cur)}
            </span>
          </div>
          <div className="order">
            <QtyStepper value={cur} onChange={setQuantity} max={max} />
            <button
              id="add"
              className="btn"
              disabled={bag[tins] === 99}
              onClick={() => {
                addBundles(cur);
                openPanel("cart");
              }}
            >
              Add to Bag <Icon name="bag" />
            </button>
          </div>
          <small>
            Pricing and checkout coming at launch. <a href="#launch">Notify me</a>
          </small>
          <a className="planner-link" data-product href="/energy-strips">
            <Icon name="tin" /> Full product details <Icon name="up" />
          </a>
          <a className="planner-link" href="#planner">
            <Icon name="flag" /> How long will a tin last? <Icon name="down" />
          </a>
          <details>
            <summary>
              Supplement facts <Icon name="plus" />
            </summary>
            <p>
              Serving size 1 oral strip. 30 servings per tin. Vitamin B12 (methylcobalamin) 1,000
              mcg, caffeine 50 mg, L-theanine 30 mg. Other ingredients include pullulan, mannitol,
              cellulose, cranberry flavor, lecithin, malic acid, pectin, erythritol and steviol
              glycosides.
            </p>
          </details>
          <details>
            <summary>
              Directions &amp; precautions <Icon name="plus" />
            </summary>
            <p>
              Open one cranberry sachet and place the strip on your tongue. Let it dissolve
              completely. You don’t need water. Use a maximum of one strip per day. If you’re
              pregnant or nursing, under 18 or have a known medical condition, consult a physician
              before using this or any dietary supplement. Each tin holds 30 individually wrapped
              cranberry oral strips. Made in India. Gross weight is 2.2 oz / 0.14 lb / 64 g. Store
              in a cool, dry place out of reach of children. Do not use if the safety seal is
              missing or damaged.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}

/* ---------- PDP buy section ---------- */

export function PdpBuy() {
  const { tins, setTins, quantity, setQuantity, bag, addBundles } = useBag();
  const { shot, shotRef, selectPhoto, total, isPreview } = useGallery(PDP_SHOTS);
  const zoomRef = useRef(null);
  const zoomFigRef = useRef(null);
  const mainRef = useRef(null);
  const galleryRef = useRef(null);
  useGalleryKeys(selectPhoto, shotRef, () => zoomRef.current?.open);

  useEffect(() => {
    swipe(mainRef.current, (dir) => selectPhoto(shotRef.current + dir));
    swipe(galleryRef.current?.querySelector(".pack-preview"), (dir) =>
      selectPhoto(shotRef.current + dir)
    );
    const fig = zoomFigRef.current;
    if (!fig) return;
    const focusPoint = (e) => {
      const r = fig.getBoundingClientRect();
      fig.style.setProperty("--x", (100 * (e.clientX - r.left)) / r.width + "%");
      fig.style.setProperty("--y", (100 * (e.clientY - r.top)) / r.height + "%");
    };
    const move = (e) => focusPoint(e);
    const click = (e) => {
      focusPoint(e);
      fig.classList.toggle("magnified");
    };
    fig.addEventListener("pointermove", move);
    fig.addEventListener("click", click);
    swipe(fig, (dir) => {
      if (!fig.classList.contains("magnified")) selectPhoto(shotRef.current + dir);
    });
    const dialog = zoomRef.current;
    const onClose = () => fig.classList.remove("magnified");
    dialog?.addEventListener("close", onClose);
    return () => {
      fig.removeEventListener("pointermove", move);
      fig.removeEventListener("click", click);
      dialog?.removeEventListener("close", onClose);
    };
  }, []);

  const chooseBundle = (n) => {
    setTins(n);
    selectPhoto(total - 1);
  };
  const max = Math.max(1, 99 - bag[tins]);
  const cur = Math.min(quantity, max);
  const idx = String(shot + 1).padStart(2, "0");
  const totalStr = String(total).padStart(2, "0");
  return (
    <>
      <section id="shop" aria-labelledby="title" className="wrap buy">
        <nav aria-label="Breadcrumb" className="crumb">
          <a href="/">Home</a> <span>/</span> Energy Strips
        </nav>
        <div className="product">
          <div className="gallery" aria-label="Product gallery" role="group" ref={galleryRef}>
            <figure className="stage">
              <div
                className="pack-preview"
                role="img"
                aria-label={`Fairway Wolf Energy · ${totals(tins)}`}
                hidden={!isPreview}
              >
                <TinStack n={tins} />
              </div>
              <img
                className="mainshot"
                ref={mainRef}
                width="800"
                height="800"
                fetchPriority="high"
                src={PDP_SHOTS[Math.min(shot, PDP_SHOTS.length - 1)].src}
                alt={`Fairway Wolf cranberry energy strips — ${PDP_SHOTS[Math.min(shot, PDP_SHOTS.length - 1)].alt}`}
                hidden={isPreview}
                onClick={() => openPanel("zoom")}
              />
              <figcaption id="photo-index" aria-live="polite">
                {idx} / {totalStr}
              </figcaption>
              <button
                className="enlarge"
                aria-label="Zoom product image"
                onClick={() => openPanel("zoom")}
              >
                <svg className="icon" aria-hidden="true" viewBox="0 0 24 24">
                  <circle cx="10" cy="10" r="7" />
                  <path d="M15 15l6 6M7 10h6m-3-3v6" />
                </svg>
              </button>
              <button
                className="slide prev"
                aria-label="Previous product image"
                onClick={() => selectPhoto(shot - 1)}
              >
                <Icon name="arrow" flip />
              </button>
              <button
                className="slide next"
                aria-label="Next product image"
                onClick={() => selectPhoto(shot + 1)}
              >
                <Icon name="arrow" />
              </button>
            </figure>
            <div className="thumbs">
              {PDP_SHOTS.map((s, i) => (
                <button
                  key={s.alt}
                  aria-label={s.alt}
                  aria-pressed={shot === i}
                  onClick={() => selectPhoto(i)}
                >
                  <img width="80" height="80" alt={s.alt} src={s.src} />
                </button>
              ))}
              <button
                aria-label="View selected bundle"
                aria-pressed={isPreview}
                onClick={() => selectPhoto(PDP_SHOTS.length)}
              >
                <TinStack n={tins} />
              </button>
            </div>
          </div>
          <div className="purchase">
            <Tag>Fairway Wolf</Tag>
            <h1 id="title">
              Energy <b>Strips</b>
            </h1>
            <div className="flavor">
              Cranberry flavor <span></span> 30 strips per tin
            </div>
            <p>
              Slip a sachet into your pocket for the back nine. Each strip dissolves on your tongue
              without water.
            </p>
            <a href="#facts" className="doses" aria-label="View supplement facts">
              <span>
                <b>50 mg</b>Green tea caffeine
              </span>
              <span>
                <b>30 mg</b>L-theanine
              </span>
              <span>
                <b>1,000 mcg</b>Vitamin B12
              </span>
              <Icon name="down" />
            </a>
            <BundleCards name="bundle" onPick={chooseBundle} />
            <div className="bundle-summary">
              <b>Bundle quantity</b>
              <span id="chosen-total" aria-live="polite">
                {totals(tins * cur)}
              </span>
            </div>
            <div className="order">
              <QtyStepper value={cur} onChange={setQuantity} max={max} />
              <button
                id="add"
                className="btn"
                disabled={bag[tins] === 99}
                onClick={() => {
                  addBundles(cur);
                  openPanel("cart");
                }}
              >
                Add to Bag <Icon name="bag" />
              </button>
            </div>
            <small>
              Pricing and checkout coming at launch. <a href="#launch">Notify me</a>
            </small>
            <a className="planner-link" href="#planner">
              <Icon name="flag" /> How long will a tin last? <Icon name="down" />
            </a>
          </div>
        </div>
      </section>
      <dialog id="zoom" aria-label="Enlarged product image" ref={zoomRef}>
        <button
          className="close round"
          aria-label="Close zoom"
          onClick={() => zoomRef.current?.close()}
        >
          <Icon name="close" />
        </button>
        <figure ref={zoomFigRef}>
          {isPreview ? (
            <div
              className="pack-preview"
              role="img"
              aria-label={`Fairway Wolf Energy · ${totals(tins)}`}
            >
              <TinStack n={tins} />
            </div>
          ) : (
            <img
              src={PDP_SHOTS[Math.min(shot, PDP_SHOTS.length - 1)].src}
              alt={`Fairway Wolf cranberry energy strips — ${PDP_SHOTS[Math.min(shot, PDP_SHOTS.length - 1)].alt}`}
            />
          )}
        </figure>
        <button
          className="slide prev"
          aria-label="Previous product image"
          onClick={() => selectPhoto(shot - 1)}
        >
          <Icon name="arrow" flip />
        </button>
        <button
          className="slide next"
          aria-label="Next product image"
          onClick={() => selectPhoto(shot + 1)}
        >
          <Icon name="arrow" />
        </button>
      </dialog>
    </>
  );
}

/* ---------- supplement facts ---------- */

export function Facts() {
  return (
    <section className="section light" id="facts" aria-labelledby="facts-title">
      <div className="wrap facts-grid reveal">
        <div className="label">
          <h2 id="facts-title">Supplement facts</h2>
          <p>
            Serving size <b>1 oral strip</b>
          </p>
          <p>
            Servings per tin <b>30</b>
          </p>
          <table aria-label="Nutrients per serving">
            <thead>
              <tr>
                <th scope="col" colSpan="2">
                  Amount per serving
                </th>
                <th scope="col">% DV</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">
                  Vitamin B12 <small>(methylcobalamin)</small>
                </th>
                <td>1,000 mcg</td>
                <td>41,666.65%</td>
              </tr>
              <tr>
                <th scope="row">Caffeine</th>
                <td>50 mg</td>
                <td>†</td>
              </tr>
              <tr>
                <th scope="row">L-theanine</th>
                <td>30 mg</td>
                <td>†</td>
              </tr>
            </tbody>
          </table>
          <small>† Daily Value (DV) not established.</small>
          <p>
            Other ingredients include pullulan, mannitol, cellulose, cranberry flavor, lecithin,
            malic acid, pectin, erythritol and steviol glycosides.
          </p>
        </div>
        <div className="directions">
          <Tag>Product details</Tag>
          <h2>
            Before you <em>tee off.</em>
          </h2>
          <details open>
            <summary>
              Suggested use <Icon name="plus" />
            </summary>
            <p>
              Place one strip on your tongue and let it dissolve completely. Use a maximum of one
              strip per day.
            </p>
          </details>
          <details>
            <summary>
              Precautions <Icon name="plus" />
            </summary>
            <p>
              Each strip contains 50 mg of caffeine. If you’re pregnant or nursing, under 18 or have
              a known medical condition, consult a physician before using this or any dietary
              supplement.
            </p>
          </details>
          <details>
            <summary>
              Storage and packaging <Icon name="plus" />
            </summary>
            <p>
              Store in a cool, dry place out of reach of children. Do not use if the safety seal is
              missing or damaged. Each tin contains 30 individually wrapped cranberry strips. Made
              in India. Gross weight 2.2 oz / 0.14 lb / 64 g.
            </p>
          </details>
          <a className="under" href="#shop">
            Choose your bundle <Icon name="arrow" top />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- planner ---------- */

export function Planner() {
  const { tins, setTins, addBundles } = useBag();
  const [days, setDays] = useState(2);
  const weeksRef = useRef(null);
  const strips = 30 * tins;
  const weeks = strips / days;
  const weeksText = Number.isInteger(weeks) ? `${weeks}` : `≈ ${weeks.toFixed(1)}`;
  useEffect(() => {
    animate(weeksRef.current);
  }, [weeksText]);
  return (
    <section id="planner" className="section" aria-labelledby="planner-title">
      <div className="wrap plan reveal">
        <div>
          <Tag>Tin calculator</Tag>
          <h2 id="planner-title">
            How often
            <br />
            do you play?
          </h2>
          <p>
            Count the days you’d use a strip, including range days. A double round on the same day
            still counts as one.
          </p>
          <fieldset className="days">
            <legend>Playing days per week</legend>
            <div>
              {[1, 2, 3, 4, 5, 6, 7].map((d) => (
                <label key={d}>
                  <input
                    type="radio"
                    name="days"
                    value={d}
                    checked={days === d}
                    onChange={() => setDays(d)}
                  />
                  <span>{d}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div className="scorecard">
          <div className="scoretop">
            <span>
              <Icon name="flag" /> Your supply
            </span>
            <span>30 strips / tin</span>
          </div>
          <fieldset className="options">
            <legend>Choose a quantity</legend>
            {SIZES.map((n) => (
              <label key={n}>
                <input
                  type="radio"
                  name="tins"
                  value={n}
                  checked={tins === n}
                  onChange={() => setTins(n)}
                />
                <span>
                  {n} tin{n > 1 ? "s" : ""}
                </span>
              </label>
            ))}
          </fieldset>
          <div aria-live="polite" aria-atomic="true">
            <p className="weeks">
              <b ref={weeksRef}>{weeksText}</b> <span>weeks</span>
            </p>
            <p id="supply">
              {strips} strips at {days} playing day{days === 1 ? "" : "s"} per week.
            </p>
          </div>
          <button
            className="btn"
            id="plan-add"
            onClick={() => {
              addBundles(1);
              openPanel("cart");
            }}
          >
            <span>
              Add {tins} tin{tins === 1 ? "" : "s"} to bag
            </span>{" "}
            <Icon name="bag" />
          </button>
          <small>Maximum one strip per day. Checkout opens at launch.</small>
        </div>
      </div>
    </section>
  );
}

/* ---------- looping rails ---------- */

function LoopRail({ speed, renderItem, count }) {
  const railRef = useRef(null);
  const beltRef = useRef(null);
  const speedRef = useRef(speed);
  speedRef.current = speed;
  useEffect(() => {
    const rail = railRef.current;
    const belt = beltRef.current;
    let inside = false,
      dragging = false,
      resume = 0,
      visible = false,
      last = 0,
      offset = 0,
      raf;
    rail.onpointerenter = (e) => {
      inside = e.pointerType === "mouse";
    };
    rail.onpointerleave = () => {
      inside = dragging = false;
    };
    rail.onpointerdown = () => (dragging = true);
    rail.onpointerup = rail.onpointercancel = () => {
      dragging = false;
      resume = performance.now() + 1800;
    };
    const onWheel = () => (resume = performance.now() + 1000);
    rail.addEventListener("wheel", onWheel, { passive: true });
    function tick(now) {
      if (!visible) return;
      const dt = Math.min(now - last, 60);
      last = now;
      if (
        speedRef.current > 0 &&
        !inside &&
        !dragging &&
        now > resume &&
        !rail.matches(":focus-within") &&
        !document.querySelector(".fw dialog[open]")
      ) {
        offset += dt * speedRef.current;
        const width = belt.offsetWidth;
        if (offset >= 1 && width) {
          rail.scrollLeft = (rail.scrollLeft + Math.floor(offset)) % width;
          offset %= 1;
        }
      }
      raf = requestAnimationFrame(tick);
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !visible) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
      visible = entry.isIntersecting;
    });
    io.observe(rail);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      rail.removeEventListener("wheel", onWheel);
    };
  }, []);
  return (
    <div className="rail" ref={railRef}>
      <div className="belt" ref={beltRef}>
        {Array.from({ length: count }, (_, i) => renderItem(i, false))}
      </div>
      <div className="belt" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => renderItem(i, true))}
      </div>
    </div>
  );
}

function useReducedDefault() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const reduce = reduceMotion();
    setPaused(reduce.matches);
    const onChange = () => setPaused(reduce.matches);
    reduce.addEventListener("change", onChange);
    return () => reduce.removeEventListener("change", onChange);
  }, []);
  return [paused, setPaused];
}

export function Reviews() {
  const [paused, setPaused] = useReducedDefault();
  return (
    <section id="reviews" className="section dark loop">
      <div className="wrap railhead reveal">
        <div>
          <Tag>Reviews</Tag>
          <h2>
            From the <em>pack.</em>
          </h2>
        </div>
        <div className="controls">
          <button className="btn outline" data-open="review">
            Write a Review <Icon name="up" />
          </button>
          <button
            className="round toggle"
            aria-label={paused ? "Resume scrolling" : "Pause scrolling"}
            onClick={() => setPaused(!paused)}
          >
            <Icon name={paused ? "play" : "pause"} />
          </button>
        </div>
      </div>
      <LoopRail
        speed={paused ? 0 : 0.028}
        renderItem={(i) => {
          const r = REVIEWS[i];
          return (
            <article key={i}>
              <div>
                <span>Sample testimonial</span>
                <Icon name="flag" />
              </div>
              <blockquote>{r.quote}</blockquote>
              <b>{r.by}</b>
            </article>
          );
        }}
        count={REVIEWS.length}
      />
    </section>
  );
}

export function Social() {
  const [paused, setPaused] = useReducedDefault();
  return (
    <section className="section dark loop social" id="instagram">
      <div className="wrap railhead reveal">
        <div>
          <Tag icon="ig">Instagram Preview</Tag>
          <h2>
            Life on the <em>fairway.</em>
          </h2>
        </div>
        <button
          className="round toggle"
          aria-label={paused ? "Resume scrolling" : "Pause scrolling"}
          onClick={() => setPaused(!paused)}
        >
          <Icon name={paused ? "play" : "pause"} />
        </button>
      </div>
      <LoopRail
        speed={paused ? 0 : 0.039}
        renderItem={(i, dup) => {
          const p = POSTS[i];
          return (
            <button
              key={i}
              aria-label={`View ${p.alt}`}
              tabIndex={dup ? -1 : undefined}
              onClick={() => document.dispatchEvent(new CustomEvent("fw:post", { detail: i }))}
            >
              <img src={p.src} loading="lazy" alt={p.alt} />
              <Icon name="ig" />
            </button>
          );
        }}
        count={POSTS.length}
      />
    </section>
  );
}

/* ---------- faq ---------- */

export function Faq() {
  return (
    <section className="section light" id="faq">
      <div className="wrap questions reveal">
        <div>
          <Tag>FAQ</Tag>
          <h2>
            Good to <br />
            <em>know.</em>
          </h2>
        </div>
        <div>
          {FAQS.map((f) => (
            <details key={f.q} id={f.id}>
              <summary>
                {f.q} <Icon name="plus" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- story ---------- */

export function Story() {
  return (
    <section id="about" className="story" aria-labelledby="story-title">
      <img
        src="/design/first-light.webp"
        alt="A golfer carrying his bag into the morning light on the fairway"
        width="1984"
        height="794"
        loading="lazy"
      />
      <div className="wrap reveal">
        <Tag>Why Fairway Wolf</Tag>
        <h2 id="story-title">
          Built for <br />
          <em>the walk.</em>
        </h2>
        <p>
          The pro shop is still dark. Your group is already on the tee. That’s the round we had in
          mind when we made Fairway Wolf.
        </p>
        <p>
          One cranberry strip fits next to your tees and ball marker. Leave the tin at home and save
          the bottle pocket for water.
        </p>
        <a className="btn" href="#launch">
          Get launch updates <Icon name="arrow" />
        </a>
      </div>
    </section>
  );
}

/* ---------- join ---------- */

export function Join() {
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("Sending…");
    setTimeout(() => {
      setStatus("Thanks for joining the launch list.");
      setSending(false);
      e.target.reset();
    }, 500);
  };
  return (
    <section className="join" id="launch">
      <div className="wrap reveal">
        <div>
          <Tag>Launch updates</Tag>
          <h2>Join the pack.</h2>
          <p>Be first to know when Energy Strips go on sale.</p>
        </div>
        <form name="launch" onSubmit={submit}>
          <div>
            <input
              type="email"
              required
              name="email"
              aria-label="Email address"
              autoComplete="email"
              placeholder="Your email address"
            />
            <button className="btn" disabled={sending}>
              Notify Me <Icon name="arrow" />
            </button>
          </div>
          <small role="status">{status}</small>
        </form>
      </div>
    </section>
  );
}
