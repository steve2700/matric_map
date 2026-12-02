import type { Metadata } from "next";
import Link from "next/link";
import { applications } from "@/data/applications";
import AdSlot from "@/components/AdSlot";

export const metadata: Metadata = {
  title: "2027 university applications: what to do now",
  description: "Where 2027 university applications stand, what to do if you already applied, and your options if you missed a deadline. Checked against each university’s own pages.",
};

export default function Applications() {
  return (
    <>
      <header className="hd"><div className="w"><h1>2027 applications: what now?</h1><p>Checked against each institution’s own pages.</p></div></header>
      <main className="w">
        <div className="card"><h3>I already applied</h3><p className="mu">Most universities select Grade 12 applicants using their final Grade 11 marks first, then confirm or change the outcome once the final Grade 12 results are released in January. Keep checking your application status on the university’s own portal, and never pay anyone to “secure” a place.</p></div>
        <div className="card"><h3>I missed the deadline</h3><p className="mu">Many universities say they take no late applications, but a few run a late enquiry or late application process in January for programmes that still have space. Watch only the university’s own website. For TVET colleges, contact the college directly, because intakes and dates differ.</p></div>
        <h2>Where each university stands</h2>
        {applications.map((a) => (
          <div className="card" key={a.id}>
            <h3>{a.name}</h3>
            <p className="mu"><b>Closing dates:</b> {a.closes}</p>
            <p className="mu"><b>Late applications:</b> {a.late}</p>
            <small><a href={a.source} rel="noopener noreferrer">Official source</a> · checked {a.verifiedOn}</small>
          </div>
        ))}
        <AdSlot />
        <div className="card"><h3>Planning for 2028</h3><p className="mu">This year, most applications opened in March or April and closed between 30 June and 31 October depending on the university. Dates for the 2028 intake are not announced yet, so we will update this page when each university publishes them.</p></div>
        <p><Link href="/">Back to the APS calculator</Link></p>
      </main>
    </>
  );
}
