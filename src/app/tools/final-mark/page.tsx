"use client";
import { useState } from "react";
import Link from "next/link";

export default function FinalMark() {
  const [sba, setSba] = useState(""); const [target, setTarget] = useState("");
  const s = Number(sba), t = Number(target), ok = sba !== "" && target !== "" && s >= 0 && s <= 100 && t >= 0 && t <= 100;
  const need = ok ? (t - 0.25 * s) / 0.75 : null;
  return (
    <>
      <header className="hd"><div className="w"><h1>Final mark predictor</h1><p>Work out the exam mark you need.</p></div></header>
      <main className="w">
        <section className="card">
          <label className="f">Your school-based mark (SBA) so far, %<input type="number" inputMode="numeric" min={0} max={100} value={sba} onChange={(e) => setSba(e.target.value)} /></label>
          <label className="f">The final mark you want, %<input type="number" inputMode="numeric" min={0} max={100} value={target} onChange={(e) => setTarget(e.target.value)} /></label>
          <div aria-live="polite">{need === null ? <p className="mu">Fill in both marks.</p> : need > 100 ? <p className="mu"><b>Not reachable.</b> Even 100% in the exam would not get you to {t}%. Try a lower target.</p> : need <= 0 ? <p className="mu"><b>Already there.</b> Your SBA alone covers that target.</p> : <p className="big" style={{ fontSize: 48 }}>{Math.ceil(need)}%<span className="mu" style={{ fontSize: 16 }}> needed in the exam</span></p>}</div>
          <p className="mu">Uses the usual NSC split of 25% SBA and 75% exam. Some subjects with practical components are weighted differently, so check with your teacher.</p>
        </section>
        <p><Link href="/">Back to the APS calculator</Link></p>
      </main>
    </>
  );
}
