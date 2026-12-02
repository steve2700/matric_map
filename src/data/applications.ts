// Every row must come from the institution's OWN page. Update `verifiedOn` whenever you re-check.
export type Application = {
  id: string;
  name: string;
  closes: string;      // what the official page says
  late: string;        // the institution's own late-application position
  source: string;      // official page used
  verifiedOn: string;  // ISO date
};

export const applications: Application[] = [
  { id: "uj", name: "University of Johannesburg (UJ)", closes: "Closed 31 October 2026 at 12:00", late: "Says no late applications are accepted. It runs a late enquiry system: final selection happens after the final Grade 12 results are released, and it replies within 5 working days. No walk-ins in January 2027.", source: "https://www.uj.ac.za/admission-aid/new/", verifiedOn: "2026-12-02" },
  { id: "up", name: "University of Pretoria (UP)", closes: "Closed 30 June 2026 for all programmes (Veterinary Science closed 31 May)", late: "Its page lists the closing dates only. Ask UP before assuming a late option.", source: "https://www.up.ac.za/faculty-of-humanities/important-information-prospective-students", verifiedOn: "2026-12-02" },
  { id: "uct", name: "University of Cape Town (UCT)", closes: "Closed 31 July 2026", late: "States it will not consider applications received after this date.", source: "https://uct.ac.za/node/656", verifiedOn: "2026-12-02" },
  { id: "su", name: "Stellenbosch University (SU)", closes: "Undergraduate programmes and residences closed 31 July 2026", late: "The official guide we checked does not state a late policy. Ask SU.", source: "https://files.su.ac.za/public/undergraduate-maties/documents/2026-04/how-apply-undergraduate-programmes-2027-intake.pdf", verifiedOn: "2026-12-02" },
  { id: "wits", name: "University of the Witwatersrand (Wits)", closes: "Closed 30 June 2026 (Health Sciences, Architectural Studies, Audiology, Speech-Language Pathology, BA Film and TV) and 30 September 2026 (all other undergraduate programmes and residences)", late: "Its page lists the closing dates only. Some health programmes state their deadlines are final.", source: "https://www.wits.ac.za/undergraduate/apply-to-wits", verifiedOn: "2026-12-02" },
  { id: "ukzn", name: "University of KwaZulu-Natal (UKZN)", closes: "Medicine closed 30 June 2026. All other programmes closed 30 September 2026", late: "No late applications for international students, Health Sciences, Social Work, BEd and LLB. Check UKZN for the other programmes.", source: "https://ukzn-support.freshdesk.com/support/solutions/articles/101000524980-what-are-ukzn-closing-dates-for-undergraduate-applications-", verifiedOn: "2026-12-02" },
  { id: "unisa", name: "University of South Africa (Unisa)", closes: "Undergraduate applications ran 17 August to 9 October 2026 and are closed", late: "States it will not accept late applications or documents after the closing date. You must re-apply in the next application period.", source: "https://unisa.ac.za/sites/corporate/default/Apply-for-admission/Undergraduate-qualifications/FAQs", verifiedOn: "2026-12-02" },
  { id: "tut", name: "Tshwane University of Technology (TUT)", closes: "Not confirmed on an official page we could check. Closing dates differ by programme.", late: "Last year TUT ran its late applications fully online and allowed no walk-ins (official notice, January 2026). Dates for 2027 are not confirmed: watch tut.ac.za.", source: "https://www.tut.ac.za/newsroom/all-news/2025/tut-applications-and-late-applications-are-fully-online-.php", verifiedOn: "2026-12-02" },
];
