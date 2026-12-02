import Link from "next/link";
import ApsCalculator from "@/components/ApsCalculator";
import AdSlot from "@/components/AdSlot";

const LINKS = [
  ["/applications", "2027 applications: what now?", "Where each university stands, and your options if you missed a deadline."],
  ["/matric-results", "Matric results day", "Where to look, what to bring, and what to check."],
  ["/funding", "Funding check", "See whether you may meet the NSFAS bursary or loan income test."],
  ["/rewrite", "Missed your mark?", "Supplementary exams, rewrites, TVET and bridging."],
  ["/tools/final-mark", "Final mark predictor", "The exam mark you need to reach your target."],
  ["/tools/subject-check", "Subject choice check", "Avoid dropping a subject your dream degree needs."],
];

export default function Home() {
  return (
    <>
      <header className="hd"><div className="w"><h1>Matric Map</h1><p>Enter your marks. See your APS and what to do next.</p></div></header>
      <main className="w">
        <ApsCalculator />
        <AdSlot />
        <h2>Tools and guides</h2>
        {LINKS.map(([href, h, t]) => <div className="card" key={href}><h3><Link href={href}>{h}</Link></h3><p className="mu">{t}</p></div>)}
      </main>
    </>
  );
}
