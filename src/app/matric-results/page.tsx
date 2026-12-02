import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "Matric results: how and when to get your results",
  description: "Where to get your NSC matric results, what to check, and what to do next. An unofficial, plain-language guide.",
};

export default function MatricResults() {
  return (
    <>
      <header className="hd"><div className="w"><h1>Matric results day</h1><p>{SITE.resultsDateNote}</p></div></header>
      <main className="w">
        <div className="card"><h3>1. Get your statement from your school</h3><p className="mu">Your school or exam centre is the most reliable place. Last year, the Minister announced the national results the evening before, and learners could see their own results from 6am the next day.</p></div>
        <div className="card"><h3>2. Use only official channels</h3><p className="mu">Results are also available through the Department of Basic Education website, provincial systems, and SMS or USSD services. The exact numbers and links change, so use only the ones the Department or your province announces. IEB learners use the IEB’s channels. Never pay a stranger or share your details on a random site.</p></div>
        <div className="card"><h3>3. Check the details</h3><p className="mu">Make sure your name, ID number and subjects are correct, and ask your school about the deadlines for corrections and remarks. Those dates are announced each year.</p></div>
        <div className="card"><h3>4. Work out what your marks open up</h3><p className="mu">Use the <Link href="/">APS calculator</Link>, then check each programme’s minimum on the institution’s own page. If you missed a mark, look at supplementary exams, rewrites, TVET colleges and bridging programmes.</p></div>
        <AdSlot />
      </main>
    </>
  );
}
