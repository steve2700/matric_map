"use client";
import { useState } from "react";
import Link from "next/link";

const FIELDS: Record<string, { label: string; need: string[] }> = {
  eng: { label: "Engineering", need: ["Mathematics", "Physical Sciences"] },
  health: { label: "Medicine, pharmacy and other health sciences", need: ["Mathematics", "Physical Sciences", "Life Sciences"] },
  sci: { label: "Science (BSc)", need: ["Mathematics", "Physical Sciences"] },
  acc: { label: "Accounting, CA and actuarial science", need: ["Mathematics"] },
  it: { label: "IT and computer science", need: ["Mathematics"] },
  hum: { label: "Humanities, law and education", need: [] },
};

export default function SubjectCheck() {
  const [f, setF] = useState("eng");
  const [has, setHas] = useState<Record<string, boolean>>({ Mathematics: true, "Physical Sciences": true, "Life Sciences": false });
  const miss = FIELDS[f].need.filter((n) => !has[n]);
  return (
    <>
      <header className="hd"><div className="w"><h1>Subject choice check</h1><p>For Grade 9 and 10 learners and parents.</p></div></header>
      <main className="w">
        <section className="card">
          <label className="f">What do you want to study?<select value={f} onChange={(e) => setF(e.target.value)}>{Object.entries(FIELDS).map(([k, x]) => <option key={k} value={k}>{x.label}</option>)}</select></label>
          <p className="mu">Which of these are you taking?</p>
          {["Mathematics", "Physical Sciences", "Life Sciences"].map((s) => (
            <label className="mu" key={s} style={{ display: "block" }}><input type="checkbox" checked={has[s]} onChange={(e) => setHas({ ...has, [s]: e.target.checked })} /> {s} {s === "Mathematics" && "(not Mathematical Literacy)"}</label>
          ))}
        </section>
        <section className={`card ${miss.length ? "warn" : "ok"}`} aria-live="polite">
          {miss.length ? <><h3>Possible subject trap</h3><p className="mu">Programmes in this field usually require {miss.join(" and ")}. Dropping {miss.length > 1 ? "them" : "it"} could close those options.</p></> : <><h3>No common blocker found</h3><p className="mu">{FIELDS[f].need.length ? "You have the subjects these programmes usually ask for." : "Requirements here vary a lot by programme."}</p></>}
          <p className="mu">This is a general guide. Check the exact requirements of the programmes you are interested in on each institution’s own site.</p>
        </section>
        <p><Link href="/">Back to the APS calculator</Link></p>
      </main>
    </>
  );
}
