"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";

export const SIZES = [1, 2, 3];
export const tinLabel = (n) => `${n} tin${n === 1 ? "" : "s"}`;
export const totals = (n) => `${tinLabel(n)} · ${30 * n} strips`;

const BagCtx = createContext(null);
export const useBag = () => useContext(BagCtx);

export function BagProvider({ children }) {
  const [bag, setBag] = useState({ 1: 0, 2: 0, 3: 0 });
  const [tins, setTins] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const bagRef = useRef(bag);
  bagRef.current = bag;

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("fw-bundles")) || {};
      const next = { 1: 0, 2: 0, 3: 0 };
      SIZES.forEach((n) => {
        const v = Number.isInteger(saved[n]) ? saved[n] : 0;
        next[n] = Math.max(0, Math.min(99, v));
      });
      setBag(next);
    } catch {}
    const refresh = () => {
      try {
        const stored = JSON.parse(localStorage.getItem("fw-bundles"));
        if (!stored) return;
        setBag((prev) => {
          const next = { ...prev };
          SIZES.forEach((n) => {
            next[n] = Number.isInteger(stored[n]) ? Math.max(0, Math.min(99, stored[n])) : 0;
          });
          return next;
        });
      } catch {}
    };
    const onPageShow = (e) => { if (e.persisted) refresh(); };
    const onStorage = (e) => { if (e.key === "fw-bundles") refresh(); };
    window.addEventListener("pageshow", onPageShow);
    window.addEventListener("storage", onStorage);
    return () => {
      window.removeEventListener("pageshow", onPageShow);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const persist = (next) => {
    setBag(next);
    try { localStorage.setItem("fw-bundles", JSON.stringify(next)); } catch {}
  };

  const changeLine = (n, count) => persist({ ...bagRef.current, [n]: Math.max(0, Math.min(99, count)) });
  const addBundles = (count) => {
    const n = tins;
    changeLine(n, bagRef.current[n] + count);
    setQuantity(1);
  };
  const total = SIZES.reduce((s, n) => s + n * bag[n], 0);

  return (
    <BagCtx.Provider value={{ bag, tins, setTins, quantity, setQuantity, addBundles, changeLine, total }}>
      {children}
    </BagCtx.Provider>
  );
}
