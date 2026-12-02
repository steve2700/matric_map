// Only add rows copied from an institution's OWN published page. Never guess.
export type Programme = {
  institution: string;
  name: string;
  minAps: number;
  required: { subject: string; minLevel: number }[];
  sourceUrl: string;   // the official page the row came from
  checkedOn: string;   // ISO date you verified it
};
export const programmes: Programme[] = [];
