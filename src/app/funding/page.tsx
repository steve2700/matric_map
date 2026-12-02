"use client";
import { useState } from "react";
import Link from "next/link";

export default function Funding() {
  const [sassa, setSassa] = useState(false); const [dis, setDis] = useState(false); const [inc, setInc] = useState("");
  const n = Number(inc);
  let r: { cls: string; h: string; t: string } | null = null;
  if (sassa) r = { cls: "ok", h: "You may meet the NSFAS bursary income test", t: "Verified SASSA grant recipients automatically meet the financial requirement." };
  else if (inc !== "" && n >= 0) {
    if (n <= 350000 || (dis && n <= 600000)) r = { cls: "ok", h: "You may meet the NSFAS bursary income test", t: dis && n > 350000 ? "For applicants with disabilities the limit is R600,000 a year." : "The bursary limit is R350,000 gross combined household income a year." };
    else if (n <= 600000) r = { cls: "mid", h: "You may qualify for the NSFAS loan", t: "Undergraduate loans are for gross combined household income between R350,000 and R600,000 a year (the “missing middle”)." };
    else r = { cls: "warn", h: "Above the NSFAS income ranges", t: "Look at bursaries from companies and universities, and ask each institution about its own funding." };
  }
  return (
    <>
      <header className="hd"><div className="w"><h1>Funding check</h1><p>Three questions, then your next step.</p></div></header>
      <main className="w">
        <section className="card">
          <label className="mu" style={{ display: "block" }}><input type="checkbox" checked={sassa} onChange={(e) => setSassa(e.target.checked)} /> I receive a SASSA grant</label>
          <label className="mu" style={{ display: "block" }}><input type="checkbox" checked={dis} onChange={(e) => setDis(e.target.checked)} /> I am a person with a disability</label>
          <label className="f">Gross combined household income per year (before tax), in rand<input type="number" inputMode="numeric" min={0} value={inc} onChange={(e) => setInc(e.target.value)} /></label>
        </section>
        {r && <section className={`card ${r.cls}`} aria-live="polite"><h3>{r.h}</h3><p className="mu">{r.t}</p><p className="mu">Meeting the income test does not guarantee funding. You also need to be accepted to study at a public university or TVET college.</p></section>}
        <section className="card"><h3>Apply or check your status</h3><p className="mu">Application windows and documents change each year, so use the official NSFAS site: <a href="https://www.nsfas.org.za" rel="noopener noreferrer">nsfas.org.za</a>. Reports on the 2027 closing date differed, so confirm it there.</p></section>
        <p><Link href="/">Back to the APS calculator</Link></p>
      </main>
    </>
  );
}
