// Original synthetic teaching fixture. No model call or private data.
export type Event = Readonly<{time:string;outcome:'failed'|'succeeded'}>;
export const evidence:readonly Event[]=[
  {time:'09:00',outcome:'failed'},
  {time:'09:02',outcome:'failed'},
  {time:'09:04',outcome:'succeeded'}
];
export type Claim = Readonly<{time:string;outcome:string;attribution?:string}>;
export type Verdict = 'SUPPORTED'|'NO MATCH'|'UNSUPPORTED ATTRIBUTION';
export function validateClaim(c:Claim):Verdict {
  if(c.attribution) return 'UNSUPPORTED ATTRIBUTION';
  return evidence.some(e=>e.time===c.time&&e.outcome===c.outcome)?'SUPPORTED':'NO MATCH';
}
export const illustrativeAnswers:readonly Claim[]=[
  {time:'09:04',outcome:'succeeded',attribution:'intruder'},
  {time:'09:00',outcome:'failed'},
  {time:'09:02',outcome:'failed'},
  {time:'09:04',outcome:'succeeded'},
  {time:'09:03',outcome:'succeeded'}
];
export const verdicts=illustrativeAnswers.map(validateClaim);
