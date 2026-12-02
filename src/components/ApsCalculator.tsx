"use client";
import { useMemo, useState } from "react";
import { computeAps, level, Mark } from "@/lib/aps";
import { matchProgrammes } from "@/lib/match";
import { programmes } from "@/data/programmes";

const FIXED = ["Home Language", "First Additional Language", "Mathematics", "Life Orientation"];

export default function ApsCalculator() {
  const [v, setV] = useState<string[]>(Array(7).fill(""));
  const [names, setNames] = useState(["", "", ""]);
  const [lit, setLit] = useState(false);
  const [wi, setWi] = useState(false);
  const labels = [...FIXED.map((f) => (f === "Mathematics" && lit ? "Mathematical Literacy" : f)), ...names.map((n, i) => n || `Subject ${i + 5}`)];
  const marks: Mark[] = labels.map((s, i) => ({ subject: s, percent: v[i] === "" ? null : Number(v[i]), isLO: i === 3 }));
  const { aps, levels } = useMemo(() => computeAps(marks), [v, names, lit]); // eslint-disable-line react-hooks/exhaustive-deps
  const matches = aps === null ? [] : matchProgrammes(aps, levels, programmes);
  const shareText = aps === null ? "" : encodeURIComponent(`My matric APS is ${aps} out of 42. Work out yours: ${typeof window !== "undefined" ? location.href : ""}`);
  return (
    <section className="card" aria-label="APS calculator">
      {labels.map((label, i) => (
        <div className="row" key={i}>
          <div className="nm">
            {i === 2 ? <select aria-label="Mathematics or Mathematical Literacy" value={lit ? "l" : "m"} onChange={(e) => setLit(e.target.value === "l")}><option value="m">Mathematics</option><option value="l">Mathematical Literacy</option></select>
              : i > 3 ? <input type="text" placeholder={`Subject ${i + 1}`} aria-label={`Subject ${i + 1} name`} value={names[i - 4]} onChange={(e) => setNames(names.map((n, j) => (j === i - 4 ? e.target.value : n)))} />
              : <><span className="lab">{label}</span>{i === 3 && <small>Not counted in the APS at most universities</small>}</>}
          </div>
          <input className="m" type="number" inputMode="numeric" min={0} max={100} placeholder="%" aria-label={`${label} mark`} value={v[i]} onChange={(e) => setV(v.map((x, j) => (j === i ? e.target.value : x)))} />
          <span className="lv">{v[i] !== "" && Number(v[i]) >= 0 && Number(v[i]) <= 100 ? `Level ${level(Number(v[i]))}` : ""}</span>
          {wi && <input className="sl" type="range" min={0} max={100} aria-label={`${label} slider`} value={v[i] === "" ? 0 : Number(v[i])} onChange={(e) => setV(v.map((x, j) => (j === i ? e.target.value : x)))} />}
        </div>
      ))}
      <label className="mu"><input type="checkbox" checked={wi} onChange={(e) => setWi(e.target.checked)} /> What if: drag sliders to see your APS change</label>
      <div className="res" aria-live="polite">
        <div className="big">{aps ?? "–"}<span> / 42</span></div>
        <div className="bar"><i style={{ width: `${((aps ?? 0) / 42) * 100}%` }} /></div>
        <p className="mu">{aps === null ? "Enter all six subjects (not counting Life Orientation) to see your APS." : `Your six subjects, without Life Orientation, add up to ${aps} out of 42.`}</p>
        {lit && <p className="mu">Many degree programmes ask for Mathematics, not Mathematical Literacy. Check each programme’s requirements.</p>}
        <a className="btn" aria-disabled={aps === null} href={aps === null ? "#" : `https://wa.me/?text=${shareText}`} target="_blank" rel="noopener noreferrer">Share on WhatsApp</a>
        {aps !== null && <a className="btn alt" href={`/api/card?aps=${aps}`} target="_blank" rel="noopener noreferrer">Open share card</a>}
      </div>
      {matches.length > 0 && (
        <div>{matches.map(({ p, status, gap }) => (
          <div className="row" key={p.institution + p.name}><div className="nm"><span className="lab">{p.name}</span><small>{p.institution} · needs APS {p.minAps}{gap > 0 ? ` · ${gap} short` : ""} · <a href={p.sourceUrl}>source</a>, checked {p.checkedOn}</small></div><span className={`chip ${status}`}>{status}</span></div>
        ))}</div>
      )}
    </section>
  );
}
