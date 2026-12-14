import React from 'react';
import {AbsoluteFill, Audio, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import source from './episodes/voiceReadyPlans.json';
import {CinematicCamera} from './cinema/components/CinematicCamera';
import {evidence,verdicts} from './episodes/promptEvidence';

type Beat={text:string;visual:string;start:number;frames:number;words:number;label?:string};
type Episode={id:string;title:string;totalFrames:number;beats:Beat[]};
const episodes:Episode[]=source.episodes;
const W=1080,H=1920,FPS=60;
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const ease=(x:number)=>{const t=clamp(x);return t*t*(3-2*t)};
const palette:Record<string,string>={DigitalTrust:'#65E8DB',PromptEngineering:'#9ED7FB',CollegeDegrees:'#E4C58D',Tutoring:'#A0E2A8',RemoteJobs:'#B5C1FF',Qualifications:'#EDC0A0',TrumpAccounts:'#BFE1AD',MegawattBottleneck:'#FFD17C'};
type Shot={title:string;sub:string;mode:string;labels:string[]};
const S=(title:string,sub:string,mode:string,...labels:string[]):Shot=>({title,sub,mode,labels});
const map:Record<string,Shot[]>={
DigitalTrust:[
S('The record outlives the lock','Long-lived medical data','archive','RECORD','ENCRYPTED COPY','ARCHIVE'),
S('A warning. Not a universal break.','Federal statement • Dec 2, 2026','fork','RESEARCH','ASSESS','PREPARE'),
S('One message. Three different jobs.','Confidentiality • authenticity • integrity','functions','ENCRYPT','SIGN','HASH'),
S('A different kind of computing risk','RSA / elliptic curves','orbit','CLASSICAL ASSUMPTION','QUANTUM RISK','NO ARRIVAL DATE'),
S('A fingerprint is not encryption','SHA-256 / conceptual output','hash','DATA A','DATA B'),
S('The lifetime mismatch','Illustrative time horizon; not to scale','lifetime','RECORDS','DEVICES','SOFTWARE'),
S('The new foundations','NIST FIPS 203 / 204 / 205','trident','ML-KEM','ML-DSA','SLH-DSA'),
S('Rebuild the system','Migration is an infrastructure project','pipeline','INVENTORY','ASSESS','TEST','MIGRATE'),
S('Trust must be maintained','Return to the original record','archive','RECORD','UPDATED SYSTEM','VERIFY')],
PromptEngineering:[
S('Confidence is not evidence','An attractive answer is not a verified answer','compare','LOOKS RIGHT','MATCHES SOURCE'),
S('Three events. No identified actor.','Fictional incident log','terminal',...evidence.map(e=>e.time+'   '+e.outcome.toUpperCase())),
S('Write a testable contract','Define authority and uncertainty','contract','LOG ONLY','OBSERVE','UNKNOWN'),
S('Every claim needs a source','Actual local validator • authored examples','trace',...evidence.map((e,i)=>e.time+'  '+verdicts[i+1])),
S('Catch the unsupported claim','Same evidence, same test','validator','09:03 SUCCESS','NO MATCH','ACTOR UNKNOWN'),
S('Specify. Test. Revise.','Prompts do not grant permissions','loop','SPECIFY','INSPECT','TEST','REVISE')],
CollegeDegrees:[
S('Same output. Different understanding.','Illustrative programming assessment','compare','SUBMISSION A','SUBMISSION B'),
S('A credential serves several purposes','Knowledge, persistence, learning, recognition','credential','LEARN','PRACTICE','CREDENTIAL'),
S('A passing example can hide a defect','Toy average function • actual arithmetic','codeTest','[1, 3] → 2','[4, 8] → 6','[] → UNDEFINED'),
S('Test what the student understands','An assessment can reveal competence','portfolio','EXPLAIN','REPAIR','DEMONSTRATE'),
S('More than one signal','Credentials and work samples differ','fork','CREDENTIAL','WORK SAMPLE','REQUIREMENTS'),
S('Completion is not mastery','Judge the learning, not the shortcut','balance','FINISHED WORK','UNDERSTANDING')],
Tutoring:[
S('Answer or understanding?','A fictional student learning fractions','wrong','1/2 + 1/3','≠ 2/5'),
S('Diagnose the misconception','A feedback loop, not just an answer','fork','ERROR','ASK WHY','ADAPT'),
S('Make the pieces the same size','Original worked demonstration','fractions','1/2 = 3/6','1/3 = 2/6','5/6'),
S('Can the learner transfer the skill?','Independent practice • fourths','transfer','1/4','1/2 = 2/4','3/4'),
S('Tools have limits','Privacy, accessibility, and human support','fork','CHECK ACCURACY','HUMAN SUPPORT','PRIVACY'),
S('Understanding is the outcome','Illustrative tutoring process','loop','DIAGNOSE','EXPLAIN','PRACTICE','REASSESS')],
RemoteJobs:[
S('Location is not a task','Where work happens versus what it involves','location','HOME','OFFICE'),
S('One job. Many tasks.','Fictional support workflow','pipeline','READ','RETRIEVE','DRAFT','REVIEW'),
S('Who can approve the exception?','Illustrative late return request','exception','POLICY','DRAFT','HUMAN REVIEW'),
S('Time saved has different uses','Illustrative choices; not a forecast','fork','CAPACITY','QUALITY','REDESIGN'),
S('Remote policy is a separate question','Workplace arrangement ≠ automation','location','TASKS','LOCATION'),
S('Who owns the result?','Domain judgment and responsibility','balance','AUTOMATION','ACCOUNTABILITY')],
Qualifications:[
S('A finished report is not a signoff','Fictional financial workflow','ledger','RECEIPTS','DEPOSITS','REVIEW'),
S('Different qualifications, different authority','Rules vary by jurisdiction and profession','credential','DEGREE','CERTIFICATE','LICENSE'),
S('Find the unresolved difference','Illustrative reconciliation, no real data','reconcile','$300 RECEIPTS','$200 CONFIRMED','$100 UNRESOLVED'),
S('Unresolved is not confirmed','Preserve exceptions for review','exception','EVIDENCE','UNKNOWN','REVIEW'),
S('Competence is maintained','Tools, education, and verification','loop','LEARN','APPLY','CHECK','UPDATE'),
S('Output is not accountability','The permitted role matters','balance','AI ASSISTANCE','AUTHORIZED REVIEW')],
TrumpAccounts:[
S('Born in 2025–2028?','Federal pilot eligibility date range','calendar','2025','2026','2027','2028'),
S('$1,000 one-time contribution','Eligible U.S. citizen child • valid SSN','account','TREASURY','CHILD ACCOUNT'),
S('Check the election requirement','Automatic account setup ≠ pilot election','form','FORM 4547','PILOT ELECTION','IRS.GOV'),
S('A benefit for the child','Not immediate cash to parents','account','CHILD ACCOUNT','CHECK ELIGIBILITY')],
MegawattBottleneck:[
S('AI has a physical bottleneck','Compute needs power','chip','COMPUTE','ELECTRICITY'),
S('What keeps a data center running?','Server racks, cooling, backup power','rack','SERVERS','COOLING','POWER'),
S('Grid capacity can constrain growth','Illustrative connection queue','power','GRID','CONNECTION','DATA CENTER'),
S('Infrastructure takes time','Electrical service • equipment • construction','substation','TRANSFORMER','SWITCHGEAR','DELIVERY'),
S('17%','Global data center electricity demand growth in 2025','stat','2025','IEA • 2026 REPORT'),
S('Follow the physical infrastructure','Not an investment forecast','power','POWER','COOLING','COMPUTE')]
};
const fonts='Arial, Helvetica, sans-serif';
const Text:React.FC<{x:number;y:number;size?:number;fill?:string;anchor?:'start'|'middle'|'end';children:React.ReactNode;weight?:number}>=({x,y,size=28,fill='#E5EEF6',anchor='middle',children,weight=700})=><text x={x} y={y} textAnchor={anchor} fontFamily={fonts} fontSize={size} fontWeight={weight} fill={fill}>{children}</text>;
const Panel:React.FC<{x:number;y:number;w:number;h:number;accent:string;label?:string;active?:boolean;children?:React.ReactNode}>=({x,y,w,h,accent,label,active,children})=><g transform={'translate('+x+' '+y+')'}><path d={'M12 0 H'+(w-12)+' L'+w+' 12 V'+(h-12)+' L'+(w-12)+' '+h+' H12 L0 '+(h-12)+' V12 Z'} fill={active?'#1B3444':'#101E2C'} stroke={active?accent:'#496376'} strokeWidth={active?3:1.5}/><path d={'M18 9 H'+(w-18)} stroke={accent} opacity=".26"/>{label&&<Text x={w/2} y={h/2+9} size={Math.min(28,(w-32)/(Math.max(label.length,1)*.58))} fill={active?accent:'#E5EEF6'}>{label}</Text>}{children}</g>;
const Flow:React.FC<{x1:number;y1:number;x2:number;y2:number;accent:string;t:number;delay?:number}>=({x1,y1,x2,y2,accent,t,delay=0})=>{const p=((t*.32+delay)%1+1)%1;return <g><path d={'M'+x1+' '+y1+' L'+x2+' '+y2} fill="none" stroke="#4B6877" strokeWidth={3}/><circle cx={x1+(x2-x1)*p} cy={y1+(y2-y1)*p} r={6} fill={accent}/></g>};
const IconDoc:React.FC<{x:number;y:number;accent:string;mark?:boolean}>=({x,y,accent,mark})=><g transform={'translate('+x+' '+y+')'}><path d="M-80 -110 H35 L80 -65 V110 H-80Z" fill="#1B3543" stroke={accent} strokeWidth="2"/><path d="M35 -110 V-65 H80" fill="#0C1B26" stroke={accent}/>{[0,1,2,3].map(i=><path key={i} d={'M-51 '+(-42+i*30)+' h'+(i===3?60:95)} stroke="#8CA9B6" strokeWidth="7" strokeLinecap="round"/>)}{mark&&<g><circle cx={61} cy={87} r="31" fill="#123A34" stroke={accent} strokeWidth="2"/><path d="M45 87 l11 11 20 -24" fill="none" stroke={accent} strokeWidth="5"/></g>}</g>;
const Racks:React.FC<{accent:string;t:number;wide?:boolean}>=({accent,t,wide})=><g>{[0,1,2,3].map(i=>{const x=100+i*180, z=i%2===0?0:24;return <g key={i} transform={'translate('+x+' '+(195+z)+')'}><path d="M0 0 L42 -28 H166 L125 0Z" fill="#345465" stroke="#446878"/><path d="M125 0 L166 -28 V305 L125 333Z" fill="#0B1A25" stroke="#345465"/><rect width="125" height="333" rx="6" fill="#132B38" stroke="#5D7A88"/>{Array.from({length:7},(_,j)=><g key={j}><rect x="12" y={16+j*43} width="101" height="30" rx="3" fill="#06141D" stroke="#34515F"/><path d={'M22 '+(30+j*43)+' h60'} stroke="#325363" strokeWidth="2"/><circle cx="99" cy={31+j*43} r="3.2" fill={accent} opacity={.3+.7*Math.sin(t*1.4+i+j)**2}/></g>)}</g>})}{wide&&<g><path d="M90 580 H750" stroke="#416F78" strokeWidth="9"/><Flow x1={90} y1={580} x2={750} y2={580} accent={accent} t={t}/></g>}</g>;
const MatrixBits:React.FC<{x:number;y:number;accent:string;seed:number;t:number}>=({x,y,accent,seed,t})=><g transform={'translate('+x+' '+y+')'}>{Array.from({length:32},(_,i)=><rect key={i} x={i%8*31} y={Math.floor(i/8)*40} width="25" height="30" rx="4" fill={(i*13+seed*17)%7<3?accent:'#234252'} opacity={.45+.55*ease(t-i*.04)}/>)}</g>;
const Diagram:React.FC<{shot:Shot;accent:string;t:number;phase:number}>=({shot,accent,t,phase})=>{
 const a=shot.labels, m=shot.mode, active=phase%Math.max(a.length,1), warm='#F4BB86';
 if(m==='archive'||m==='rack')return <g><Racks accent={accent} t={t} wide/><IconDoc x={110+ease(t/5)*620} y={110} accent={accent} mark={phase>0}/><Text x={420} y={660} fill={accent}>{a[active]}</Text></g>;
 if(m==='power'||m==='substation')return <g>
  <path d="M35 570 L420 680 L805 570 L420 460Z" fill="#192E36" stroke="#436071" strokeWidth="2"/>
  {m==='power'?<g>
   {[110,280].map((x,i)=><g key={x} transform={'translate('+x+' 180)'}><path d="M-58 310 L0 0 L58 310 M-43 230 H43 M-28 150 H28 M-64 80 H64 M-52 105 H52 M-43 230 L28 150 M43 230 L-28 150 M-28 150 L0 0 M28 150 L0 0" fill="none" stroke="#76929F" strokeWidth="5"/><circle cx="-64" cy="80" r="7" fill={accent}/><circle cx="64" cy="80" r="7" fill={accent}/></g>)}
   <path d="M46 260 Q130 300 216 260 Q335 300 420 340" fill="none" stroke="#66858E" strokeWidth="3"/>
   <path d="M174 260 Q260 300 344 260 Q420 280 500 350" fill="none" stroke={accent} strokeWidth="4" strokeDasharray="13 16" strokeDashoffset={-t*45}/>
   <g transform="translate(530 310)"><path d="M0 55 L105 0 L240 55 L135 112Z" fill="#395C69" stroke={accent}/><path d="M0 55 V200 L135 260 V112Z" fill="#15313F" stroke="#54717E"/><path d="M135 112 L240 55 V202 L135 260Z" fill="#0B1E2A" stroke="#54717E"/>{[0,1,2,3].map(i=><rect key={i} x={15+i*28} y={104+i*12} width="16" height="74" rx="2" fill="#06141E" stroke="#67818D"/>)}</g>
   <Text x={190} y={615} size={26} fill={accent}>GRID</Text><Text x={650} y={615} size={26}>DATA CENTER</Text>
   <Text x={420} y={710} size={24} fill={accent}>CAPACITY AND CONNECTION</Text>
  </g>:<g>
   <g transform="translate(105 265)"><path d="M0 40 L105 0 L240 40 L135 85Z" fill="#4B6976" stroke={accent}/><path d="M0 40 V220 L135 268 V85Z" fill="#203C49" stroke="#5D7985"/><path d="M135 85 L240 40 V220 L135 268Z" fill="#102733" stroke="#5D7985"/>{[0,1,2,3,4,5].map(i=><path key={i} d={'M'+(12+i*19)+' '+(72+i*7)+' v140'} stroke="#83A0AA" strokeWidth="6"/>)}{[45,125,205].map(x=><g key={x}><path d={'M'+x+' 0 V-95'} stroke="#7F99A6" strokeWidth="8"/>{[0,1,2,3].map(i=><ellipse key={i} cx={x} cy={-20-i*17} rx="18" ry="6" fill="#37545D" stroke={accent}/>)}</g>)}</g>
   <g transform="translate(460 230)">{[0,1,2].map(i=><g key={i} transform={'translate('+(i*100)+' '+(i*32)+')'}><rect width="85" height="245" rx="5" fill="#183847" stroke="#77949F"/><rect x="13" y="20" width="59" height="100" fill="#0C1D28"/><circle cx="43" cy="155" r="9" fill={i===active?accent:'#65818A'}/><path d="M15 200 H70" stroke="#65818A" strokeWidth="5"/></g>)}</g>
   <path d="M225 165 H420 L540 250" fill="none" stroke={accent} strokeWidth="4" strokeDasharray="14 17" strokeDashoffset={-t*50}/>
   <Text x={235} y={605} size={24}>TRANSFORMER</Text><Text x={615} y={605} size={24}>SWITCHGEAR</Text><Text x={420} y={706} size={24} fill={accent}>ILLUSTRATIVE INFRASTRUCTURE</Text>
  </g>}
 </g>;
 if(m==='chip')return <g>
  <g transform="translate(420 280)"><path d="M-260 -80 L0 -220 L260 -80 L0 60Z" fill="#183C4A" stroke={accent} strokeWidth="3"/><path d="M-260 -80 V65 L0 218 V60Z" fill="#0B2634" stroke="#487180"/><path d="M0 60 L260 -80 V65 L0 218Z" fill="#132D3E" stroke="#487180"/>{[-2,-1,0,1,2].map(i=><g key={i}><path d={'M'+(i*50-85)+' '+(-126+i*26)+' l175 -93'} stroke="#6793A2" strokeWidth="4" opacity=".6"/><path d={'M'+(i*50-100)+' '+(130+i*29)+' l0 -105'} stroke={accent} strokeWidth="4" opacity={.35+.55*Math.sin(t+i)**2}/></g>)}<path d="M-80 -78 L0 -121 L80 -78 L0 -35Z" fill={accent} opacity=".9"/><path d="M-80 -78 V-40 L0 4 V-35Z" fill="#2D6771"/><path d="M0 -35 L80 -78 V-40 L0 4Z" fill="#2A4653"/></g>
  {a.map((l,i)=><g key={i}><Flow x1={420} y1={530} x2={140+i*(560/Math.max(1,a.length-1))} y2={600} accent={accent} t={t} delay={i*.23}/><Text x={140+i*(560/Math.max(1,a.length-1))} y={640} size={22} fill={i===active?accent:'#BDC9D5'}>{l}</Text></g>)}</g>;
 if(m==='fractions'||m==='transfer'||m==='wrong'){
  const n=m==='transfer'?4:6, f=m==='transfer'?1:3, s=2;
  if(m==='wrong')return <g><Text x={420} y={190} size={110}>1/2 + 1/3</Text><Text x={420} y={380} size={100} fill={warm}>= 2/5 ?</Text><path d="M280 310 L560 405" stroke={warm} strokeWidth="8" opacity={ease(t/1.5)}/><Text x={420} y={560} size={31} fill={accent}>Same-size pieces matter.</Text></g>;
  return <g>{[f,s,f+s].map((count,j)=><g key={j} transform={'translate(70 '+(110+j*178)+')'}><Text x={0} y={-17} anchor="start" fill={j===2?accent:'#E5EEF6'}>{a[j]}</Text>{Array.from({length:n},(_,i)=><rect key={i} x={i*(700/n)} y="0" width={700/n-8} height="88" rx="8" fill={i<count?(j===2?accent:'#5F93AE'):'#172B38'} stroke="#577687" opacity={i<count?.5+.5*ease(t-j*.4-i*.12):1}/>)}</g>)}<Text x={420} y={660} size={23} fill={accent}>EQUAL-SIZE WHOLES / EXACT FRACTIONS</Text></g>;
 }
 if(m==='terminal'||m==='validator'||m==='trace'||m==='codeTest'||m==='reconcile'||m==='ledger'){
   return <g transform="translate(42 95)"><rect width="756" height="500" rx="18" fill="#0B1A26" stroke="#527283" strokeWidth="2"/><rect width="756" height="64" rx="18" fill="#1A3341"/>{[0,1,2].map(i=><circle key={i} cx={28+i*24} cy="31" r="6" fill={[warm,accent,'#7C94A7'][i]}/>)}<Text x={725} y={41} anchor="end" size={18} fill="#B6C8D4">{m==='reconcile'||m==='ledger'?'ILLUSTRATIVE LEDGER':'LOCAL DEMONSTRATION'}</Text>{a.map((v,i)=><g key={i} transform={'translate(26 '+(95+i*120)+')'} opacity={ease(t*.7-i*.3)}><rect width="704" height="92" rx="8" fill={i===active?'#1A3A46':'#101F2E'} stroke={i===active?accent:'#385262'}/><Text x={20} y={57} anchor="start" size={Math.min(35,Math.floor(610/(Math.max(10,v.length)*.58)))} fill={i===active?accent:'#E5EEF6'}>{v}</Text><circle cx="670" cy="46" r="8" fill={/UNDEFINED|NO MATCH|UNRESOLVED/.test(v)?warm:accent}/></g>)}</g>;
 }
 if(m==='hash')return <g><IconDoc x={180} y={155} accent={accent}/><IconDoc x={650} y={155} accent={accent}/><Flow x1={180} y1={275} x2={180} y2={340} accent={accent} t={t}/><Flow x1={650} y1={275} x2={650} y2={340} accent={accent} t={t}/><MatrixBits x={55} y={365} seed={1} accent={accent} t={t}/><MatrixBits x={525} y={365} seed={2} accent={accent} t={t}/><Text x={420} y={605} fill={accent} size={24}>SYMBOLIC FINGERPRINTS • SAME LENGTH</Text></g>;
 if(m==='orbit'||m==='loop'){
   const n=a.length;return <g><ellipse cx="420" cy="345" rx="285" ry="210" fill="#112A36" stroke="#4F7683" strokeWidth="2"/><ellipse cx="420" cy="345" rx="200" ry="145" fill="none" stroke={accent} strokeDasharray="4 13" opacity=".4"/>{a.map((l,i)=>{const theta=-Math.PI/2+i*Math.PI*2/n;const x=420+270*Math.cos(theta),y=345+206*Math.sin(theta);return <g key={i}><Flow x1={420} y1={345} x2={x} y2={y} accent={accent} t={t} delay={i/n}/><Panel x={x-100} y={y-42} w={200} h={84} accent={accent} label={l} active={i===active}/></g>})}<circle cx="420" cy="345" r="72" fill="#203D4B" stroke={accent} strokeWidth="2"/><Text x={420} y={355} size={26} fill={accent}>{m==='orbit'?'RSA / ECC':'REVIEW'}</Text></g>;
 }
 if(m==='calendar')return <g>{a.map((year,i)=><g key={i} transform={'translate('+(i%2*350+80)+' '+(Math.floor(i/2)*225+90)+')'}><rect width="320" height="185" rx="16" fill="#18322F" stroke={i===active?accent:'#658076'} strokeWidth="2"/><rect width="320" height="35" rx="8" fill="#274C42"/><Text x={160} y={112} size={74} fill={accent}>{year}</Text></g>)}<Text x={420} y={610} size={25}>JAN 1, 2025 — DEC 31, 2028</Text></g>;
 if(m==='account'||m==='form'||m==='credential'||m==='portfolio'){
  return <g>{a.map((l,i)=>{const x=420+(i-(a.length-1)/2)*245;return <g key={i} transform={'translate('+x+' '+(265+(i===active?-25:25))+')'}><IconDoc x={0} y={0} accent={i===active?accent:'#78939E'} mark={i===active}/><Text x={0} y={170} size={Math.min(26,215/(l.length*.55))} fill={i===active?accent:'#D6E3EA'}>{l}</Text></g>})}<Text x={420} y={590} size={24} fill={accent}>{m==='account'?'CHILD ACCOUNT • NOT A CASH PAYMENT':m==='form'?'CHECK OFFICIAL ELECTION GUIDANCE':m==='portfolio'?'EVIDENCE OF UNDERSTANDING':'DISTINCT SIGNALS / CHECK REQUIREMENTS'}</Text></g>;
 }
 if(m==='lifetime')return <g>{a.map((l,i)=><g key={i}><Text x={80} y={145+i*152} anchor="start" size={24}>{l}</Text><rect x="80" y={168+i*152} width="680" height="28" rx="14" fill="#223D4B"/><rect x="80" y={168+i*152} width={(640-i*105)*ease(t*.5-i*.16)} height="28" rx="14" fill={accent}/></g>)}<path d="M80 622 H760" stroke="#63828F" strokeWidth="2"/><Text x={80} y={660} anchor="start" size={20}>TODAY</Text><Text x={760} y={660} anchor="end" size={20}>FUTURE</Text></g>;
 if(m==='stat')return <g><Text x={420} y={300} size={188} fill={accent}>17%</Text><Text x={420} y={390} size={31}>OBSERVED GROWTH IN 2025</Text><path d="M170 470 H670" stroke={accent} strokeWidth="3"/><Text x={420} y={535} size={23} fill="#B6C8D4">GLOBAL DATA CENTER ELECTRICITY DEMAND</Text><Text x={420} y={600} size={23} fill="#B6C8D4">IEA / KEY QUESTIONS ON ENERGY AND AI</Text></g>;
 if(m==='location')return <g>
  <path d="M60 575 H780" stroke="#637B8A" strokeWidth="2"/>
  <g transform="translate(70 190)"><path d="M0 150 L160 5 L320 150" fill="#142D3B" stroke={accent} strokeWidth="4"/><path d="M30 130 V350 H290 V130" fill="#1B3341" stroke="#66808D" strokeWidth="3"/><rect x="65" y="185" width="85" height="90" fill="#315B6A"/><rect x="190" y="235" width="55" height="115" fill="#102330"/><rect x="60" y="310" width="115" height="9" fill="#7E9BA8"/><rect x="83" y="259" width="70" height="46" rx="4" fill="#06141D" stroke={accent}/></g>
  <g transform="translate(470 75)"><path d="M0 60 L170 0 L300 60 V465 H0Z" fill="#17313E" stroke="#6D8591" strokeWidth="3"/>{Array.from({length:6},(_,j)=><g key={j}>{[0,1,2].map(i=><rect key={i} x={30+i*85} y={96+j*55} width="52" height="34" fill={(i+j)%3===0?accent:'#274B5B'} opacity={(i+j)%3===0?.42:1}/>)}</g>)}</g>
  <Flow x1={238} y1={565} x2={615} y2={565} accent={accent} t={t}/>
  <Text x={230} y={630} size={28} fill={active===0?accent:'#E5EEF6'}>{a[0]}</Text><Text x={620} y={630} size={28} fill={active===1?accent:'#E5EEF6'}>{a[1]}</Text>
 </g>;
 if(m==='compare'||m==='balance'){
  return <g>{a.slice(0,2).map((l,i)=><g key={i} transform={'translate('+(i*390+48)+' 120)'}><rect width="354" height="420" rx="18" fill={i===active?'#173846':'#101E2A'} stroke={i===active?accent:'#496376'} strokeWidth="2"/><IconDoc x={177} y={178} accent={i===active?accent:'#78939E'} mark={i===active}/><Text x={177} y={350} size={Math.min(30,320/(l.length*.55))}>{l}</Text></g>)}<path d="M420 85 V560" stroke="#637D8B" strokeDasharray="6 8"/><Text x={420} y={645} size={25} fill={accent}>{'COMPARE THE EVIDENCE'}</Text></g>;
 }
 if(m==='functions'||m==='trident'||m==='fork'||m==='contract'||m==='exception'){
   return <g><IconDoc x={420} y={140} accent={accent}/>{a.map((l,i)=>{const x=145+i*275;return <g key={i}><Flow x1={420} y1={265} x2={x} y2={385} accent={accent} t={t} delay={i*.2}/><Panel x={x-117} y={385} w={234} h={120} accent={accent} label={l} active={i===active}/>{m==='functions'&&<Text x={x} y={554} size={22} fill="#C0D0DB">{['Confidentiality','Authenticity','Fingerprint'][i]}</Text>}{m==='trident'&&<Text x={x} y={554} size={21} fill="#C0D0DB">{['Key establishment','Signature','Signature'][i]}</Text>}</g>})}{m==='exception'&&<Text x={420} y={638} size={23} fill={warm}>ESCALATE IF AUTHORITY IS MISSING</Text>}</g>;
 }
 return <g>{a.map((l,i)=>{const x=i%2===0?100:430,y=75+Math.floor(i/2)*255;return <g key={i}>{i>0&&<Flow x1={(i-1)%2===0?220:550} y1={150+Math.floor((i-1)/2)*255} x2={x+120} y2={y+75} accent={accent} t={t} delay={i*.2}/>}<Panel x={x} y={y} w={240} h={150} accent={accent} label={l} active={i===active}/></g>})}<Text x={420} y={645} size={25} fill={accent}>VERIFY EACH STEP</Text></g>;
};
type TimedCaption={startFrame:number;endFrame:number;text:string};
type DocumentaryProps={episode:Episode;narrationFile?:string;captions?:TimedCaption[]};
function validateTimedProps(props:DocumentaryProps){
 const expected=episodes.find(e=>e.id===props.episode.id);
 if(!expected||expected.beats.length!==props.episode.beats.length)throw Error('Episode coverage mismatch');
 let cursor=0;
 for(const [i,b] of props.episode.beats.entries()){
  if(!Number.isInteger(b.frames)||b.frames<30||b.start!==cursor||b.text!==expected.beats[i].text)throw Error('Invalid measured beat '+i);
  cursor+=b.frames;
 }
 if(cursor!==props.episode.totalFrames)throw Error('Invalid measured total');
 let last=0;
 for(const cap of props.captions??[]){
  if(!Number.isInteger(cap.startFrame)||!Number.isInteger(cap.endFrame)||cap.startFrame<last||cap.endFrame<=cap.startFrame||cap.endFrame>cursor||!cap.text.trim())throw Error('Invalid measured caption');
  last=cap.endFrame;
 }
 if(props.narrationFile&&!props.captions?.length)throw Error('Measured captions required for narrated review');
 if(props.narrationFile&&(!/^voice-private\/[A-Za-z0-9_-]+\.wav$/.test(props.narrationFile)))throw Error('Narration must use a local private audio asset');
 return cursor;
}
const Documentary:React.FC<DocumentaryProps>=({episode,narrationFile='',captions=[]})=>{
 const f=useCurrentFrame(), t=f/FPS, accent=palette[episode.id]??'#7DE6DC';
 const activeCaption=captions.find(x=>f>=x.startFrame&&f<x.endFrame);
 const i=Math.max(0,episode.beats.findIndex(b=>f>=b.start&&f<b.start+b.frames));
 const b=episode.beats[i],shot=map[episode.id][i], local=(f-b.start)/FPS, dur=b.frames/FPS;
 const phase=Math.min(2,Math.floor(local/Math.max(1,dur/3)));
 const p=ease(local/.42), q=ease((dur-local)/.32);
 const move=20*Math.sin(t*.45), shift=16*Math.cos(t*.31);
 const worlds:Record<string,[string,string,string]>={DigitalTrust:['#204C57','#071C2A','#041017'],PromptEngineering:['#263B54','#151E37','#070D19'],CollegeDegrees:['#594536','#231F24','#100E16'],Tutoring:['#274F3C','#112C28','#071911'],RemoteJobs:['#373F62','#1B223B','#0A101E'],Qualifications:['#543C33','#262329','#120F14'],TrumpAccounts:['#315947','#142D24','#081A16'],MegawattBottleneck:['#55432B','#252A32','#0C1119']};
 const world=worlds[episode.id]??worlds.DigitalTrust;
 const progress=clamp(local/dur);
 const focal=ease(Math.min(1,local/5));
 const zoom=1.02+.13*focal+.025*Math.sin(local*.31);
 const titleSize=Math.max(56,Math.min(91,shot.title.length>34?70:86));
 return <AbsoluteFill style={{background:'#040B12',fontFamily:fonts,color:'#F1F6FA',overflow:'hidden'}}>
 <AbsoluteFill style={{background:'radial-gradient(ellipse at '+(48+10*Math.sin(t*.12))+'% '+(37+6*Math.cos(t*.2))+'%,'+world[0]+' 0%,'+world[1]+' 42%,'+world[2]+' 80%)'}}/>
 <svg width={W} height={H} style={{position:'absolute',inset:0,opacity:.28}}>{Array.from({length:18},(_,j)=><path key={j} d={'M'+(j*100-340+move)+' 1920 L'+(540+(j-8)*20)+' 850'} stroke={accent} strokeWidth="2"/>)}{Array.from({length:38},(_,j)=><circle key={j} cx={(j*173+Math.sin(t*.4+j)*32)%W} cy={(j*97-t*7+38400)%H} r={j%3+1} fill={accent}/>)}</svg>
 <div style={{position:'absolute',left:85,right:85,top:88,height:5,background:'#314756'}}><div style={{width:(f/episode.totalFrames*100)+'%',height:5,background:accent}}/></div>
 <div style={{position:'absolute',left:88,right:88,top:135,fontSize:24,letterSpacing:2.5,fontWeight:700,color:accent}}>KAIRO KNOX / {String(i+1).padStart(2,'0')} — {String(episode.beats.length).padStart(2,'0')}</div>
 <div style={{position:'absolute',left:88,right:88,top:220,fontSize:titleSize,fontWeight:900,lineHeight:1.04,letterSpacing:-2.2,opacity:p*q,transform:'translateY('+((1-p)*38)+'px)'}}>{shot.title}</div>
 <div style={{position:'absolute',left:88,right:88,top:470,fontSize:34,color:'#B4C8D4',lineHeight:1.3,opacity:p*q}}>{shot.sub}</div>
 <CinematicCamera globalFrame={f} fps={FPS} depth={.4}>
 <svg width="840" height="730" viewBox="0 0 840 730" style={{position:'absolute',left:120+move,top:675+shift,opacity:p*q,transform:'translateY('+(18*Math.sin(progress*Math.PI))+'px) scale('+zoom+')'}}><Diagram shot={shot} accent={accent} t={local} phase={phase}/></svg>
 </CinematicCamera>
 {!narrationFile&&<div style={{position:'absolute',left:89,right:89,top:1515,borderTop:'2px solid '+accent+'66',paddingTop:26,fontSize:31,fontWeight:700,color:accent,opacity:p*q}}>{shot.labels[phase%shot.labels.length]}</div>}
 {activeCaption&&<div style={{position:'absolute',left:90,right:90,top:1495,padding:'20px 24px',fontSize:43,lineHeight:1.24,textAlign:'center',fontWeight:800,color:'#F6FAFE',background:'#071018EE',borderRadius:16,boxShadow:'0 5px 18px #0008'}}>{activeCaption.text}</div>}
 <div style={{position:'absolute',left:89,right:89,top:narrationFile?1690:1610,fontSize:21,letterSpacing:1.2,color:'#AEC2CF'}}>ORIGINAL ILLUSTRATIVE ANIMATION / {narrationFile?'NARRATED REVIEW':'PRE-SYNTHESIS VISUAL REVIEW'}</div>
 {narrationFile&&<Audio src={staticFile(narrationFile)}/>}
 </AbsoluteFill>;
};
for(const e of episodes){if(map[e.id]?.length!==e.beats.length)throw Error('Shot coverage mismatch '+e.id);let cursor=0;for(const b of e.beats){if(b.start!==cursor||b.frames<=0)throw Error('Timing mismatch '+e.id);cursor+=b.frames;}if(cursor!==e.totalFrames)throw Error('Duration mismatch '+e.id);}
const Root:React.FC=()=> <>{episodes.map(episode=><Composition key={episode.id} id={episode.id+'Editorial60'} component={Documentary} width={W} height={H} fps={FPS} durationInFrames={episode.totalFrames} defaultProps={{episode,narrationFile:'',captions:[]}} calculateMetadata={({props})=>({durationInFrames:validateTimedProps(props)})}/>)}</>;
registerRoot(Root);
