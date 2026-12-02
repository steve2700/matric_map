import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Failed or missed your mark? Your options", description: "Plain-language options after matric: supplementary exams, rewrites, TVET colleges and bridging programmes." };
const O = [
  ["Ask about supplementary exams", "If you did not pass, or missed a subject, ask your school or the Department of Basic Education about supplementary exams and when to register. Dates are announced after results."],
  ["Improve your marks by rewriting", "You can rewrite subjects to raise your marks. Ask about the Second Chance Matric Programme and accredited rewrite centres, and check each centre is registered."],
  ["Look at TVET colleges", "TVET colleges offer NC(V) and NATED programmes with different entry requirements, and many learners can apply for NSFAS funding there."],
  ["Ask about bridging and extended programmes", "Some universities run extended or bridging programmes for applicants slightly below a requirement. Ask the admissions office what they accept."],
  ["Get your results checked", "If a mark looks wrong, ask your school about the remark or recheck process and its deadline."],
];
export default function Rewrite() {
  return (
    <>
      <header className="hd"><div className="w"><h1>Didn’t get the mark you needed?</h1><p>You still have options.</p></div></header>
      <main className="w">
        {O.map(([h, t]) => <div className="card" key={h}><h3>{h}</h3><p className="mu">{t}</p></div>)}
        <p className="mu">Always confirm dates and requirements with the institution or the Department of Basic Education.</p>
        <p><Link href="/">Back to the APS calculator</Link></p>
      </main>
    </>
  );
}
