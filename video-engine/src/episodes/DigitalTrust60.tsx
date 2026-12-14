import React from 'react';
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';

const FPS=60, TOTAL=222;
export const trustDuration=TOTAL*FPS;
const chapters=[
  {start:0,end:21,title:'THE CLOCK\nSTARTS NOW',tag:'01 / LONG-LIVED DATA',note:'An encrypted record may remain sensitive for decades.',kind:'archive'},
  {start:21,end:48,title:'A WARNING.\nNOT A BREAK.',tag:'02 / DECEMBER 2, 2026',note:'Recent discoveries affect some cryptographic systems; a general break has not been established.',kind:'warning'},
  {start:48,end:75,title:'THREE\nDIFFERENT JOBS',tag:'03 / CRYPTOGRAPHY',note:'Confidentiality, authenticity, and data integrity are distinct.',kind:'jobs'},
  {start:75,end:103,title:'THE QUANTUM\nRISK',tag:'04 / RSA + ELLIPTIC CURVES',note:'A sufficiently capable quantum computer could threaten widely used public-key systems.',kind:'quantum'},
  {start:103,end:129,title:'A HASH IS\nNOT A LOCK',tag:'05 / SHA-256',note:'Hashing is not public-key encryption; its quantum risk differs.',kind:'hash'},
  {start:129,end:155,title:'WHY MOVE\nBEFORE THE BREAK?',tag:'06 / DATA LIFETIME',note:'Sensitive data and deployed systems may outlive their current protection.',kind:'lifetime'},
  {start:155,end:181,title:'THE NEW\nFOUNDATIONS',tag:'07 / NIST STANDARDS',note:'ML-KEM: shared secrets. ML-DSA and SLH-DSA: signatures. NIST reaffirmed confidence on December 3.',kind:'standards'},
  {start:181,end:208,title:'REBUILD\nTHE SYSTEM',tag:'08 / MIGRATION',note:'Inventory, assess, test, and update dependencies.',kind:'migration'},
  {start:208,end:222,title:'TRUST IS\nMAINTAINED.',tag:'09 / DIGITAL INFRASTRUCTURE',note:'Security must adapt when its assumptions change.',kind:'end'}
] as const;
type Kind=typeof chapters[number]['kind'];
const teal='#6BE8DD', muted='#9CB5C5', ink='#E9F5FA', gold='#F1C38C';
const clamp=(v:number)=>Math.max(0,Math.min(1,v));
const smooth=(v:number)=>{const x=clamp(v);return x*x*(3-2*x)};
const Label:React.FC<{x:number;y:number;children:React.ReactNode;size?:number;color?:string}>=({x,y,children,size=28,color=ink})=><text x={x} y={y} fontSize={size} textAnchor="middle" fill={color} fontFamily="Arial, sans-serif" fontWeight="600">{children}</text>;
const Node:React.FC<{x:number;y:number;label:string;active?:boolean}>=({x,y,label,active})=><g transform={'translate('+x+' '+y+')'}><rect x={-115} y={-55} width={230} height={110} rx={22} fill="#0A2531" stroke={active?teal:'#385C6B'} strokeWidth={active?4:2}/><Label x={0} y={9} color={active?teal:ink}>{label}</Label></g>;
const Wire:React.FC<{x1:number;y1:number;x2:number;y2:number;t:number;phase?:number}>=({x1,y1,x2,y2,t,phase=0})=>{const p=((t*.32+phase)%1+1)%1;return <g><path d={'M'+x1+' '+y1+' L'+x2+' '+y2} stroke="#365A67" strokeWidth={4}/><circle cx={x1+(x2-x1)*p} cy={y1+(y2-y1)*p} r={8} fill={teal}/></g>};
const Diagram:React.FC<{kind:Kind;t:number}>=({kind,t})=>{
  const phase=Math.floor(t/3);
  if(kind==='archive'||kind==='end')return <g>
    {[0,1,2,3].map(i=><g key={i} transform={'translate('+(140+i*190)+' '+(260+Math.sin(t*.7+i)*8)+')'}><rect x={-76} y={-130} width={152} height={260} rx={16} fill="#102B37" stroke="#426879" strokeWidth={2}/>{[0,1,2,3,4].map(j=><g key={j}><rect x={-57} y={-108+j*47} width={114} height={35} rx={5} fill="#071720"/><circle cx={42} cy={-91+j*47} r={4} fill={teal} opacity={.4+.5*Math.sin(t+j+i)**2}/></g>)}</g>)}
    <Wire x1={90} y1={525} x2={750} y2={525} t={t}/><Label x={420} y={575} color={teal}>{kind==='archive'?'ENCRYPTED RECORD':'UPDATED PROTECTION'}</Label>
    <Label x={420} y={650} color={muted} size={23}>ILLUSTRATIVE SYSTEM</Label>
  </g>;
  if(kind==='warning')return <g><Node x={420} y={100} label="DEC 2, 2026" active/><Wire x1={420} y1={155} x2={420} y2={240} t={t}/><Node x={420} y={295} label="DISCOVERIES" active={phase%2===0}/><Wire x1={420} y1={350} x2={220} y2={485} t={t}/><Wire x1={420} y1={350} x2={620} y2={485} t={t}/><Node x={220} y={540} label="PREPARE" active/><Node x={620} y={540} label="VERIFY"/><Label x={420} y={650} color={gold} size={24}>NO GENERAL BREAK ESTABLISHED</Label></g>;
  if(kind==='jobs'||kind==='standards')return <g>
    <Node x={420} y={90} label={kind==='jobs'?'MESSAGE':'NIST PQC'} active/>
    {[0,1,2].map((i)=><g key={i}><Wire x1={420} y1={145} x2={145+i*275} y2={330} t={t} phase={i/3}/><Node x={145+i*275} y={385} label={(kind==='jobs'?['ENCRYPT','SIGN','HASH']:['ML-KEM','ML-DSA','SLH-DSA'])[i]} active={phase%3===i}/><Label x={145+i*275} y={485} size={22} color={muted}>{(kind==='jobs'?['Confidentiality','Authenticity','Integrity']:['Shared secret','Signature','Signature'])[i]}</Label></g>)}
    <Label x={420} y={620} size={24} color={teal}>{kind==='jobs'?'DISTINCT CRYPTOGRAPHIC FUNCTIONS':'FIPS 203 / 204 / 205'}</Label>
  </g>;
  if(kind==='quantum')return <g><ellipse cx={420} cy={320} rx={245} ry={165} fill="#0B2733" stroke="#365A67" strokeWidth={3}/>{[0,1,2,3,4,5].map(i=>{const a=t*.22+i*Math.PI/3;return <g key={i}><path d={'M420 320 L'+(420+220*Math.cos(a))+' '+(320+150*Math.sin(a))} stroke="#406E77" strokeWidth={2}/><circle cx={420+220*Math.cos(a)} cy={320+150*Math.sin(a)} r={13} fill={i%2===0?teal:gold}/></g>})}<Label x={420} y={330} size={40}>RSA / ECC</Label><Label x={420} y={580} color={teal} size={25}>THEORETICAL QUANTUM THREAT</Label><Label x={420} y={625} color={muted} size={22}>NOT A TIMELINE OR LIVE ATTACK</Label></g>;
  if(kind==='hash')return <g><Node x={185} y={120} label="DATA A" active/><Node x={655} y={120} label="DATA B"/><Wire x1={185} y1={175} x2={185} y2={305} t={t}/><Wire x1={655} y1={175} x2={655} y2={305} t={t}/>{[0,1].map(k=><g key={k} transform={'translate('+(k*470+70)+' 350)'}>{Array.from({length:24},(_,i)=><rect key={i} x={(i%8)*29} y={Math.floor(i/8)*38} width={23} height={30} rx={4} fill={(i*13+k*17)%7<3?teal:'#254857'} opacity={.7+.3*smooth(t-i*.035)}/>)}</g>)}<Label x={420} y={550} color={teal}>FIXED-LENGTH FINGERPRINTS</Label><Label x={420} y={600} color={muted} size={22}>SYMBOLIC HASH OUTPUTS</Label></g>;
  if(kind==='lifetime')return <g>{['RECORDS','DEVICES','SOFTWARE'].map((label,i)=><g key={label}><Label x={130} y={150+i*145} size={22}>{label}</Label><rect x={240} y={116+i*145} width={490} height={38} rx={19} fill="#213E4B"/><rect x={240} y={116+i*145} width={(460-i*80)*smooth(t*.55-i*.15)} height={38} rx={19} fill={teal}/></g>)}<path d="M240 590 H730" stroke="#52727F" strokeWidth={3}/><Label x={240} y={635} size={22} color={muted}>TODAY</Label><Label x={730} y={635} size={22} color={muted}>FUTURE</Label><Label x={420} y={690} size={22} color={gold}>CONCEPTUAL / NOT TO SCALE</Label></g>;
  return <g>{['INVENTORY','ASSESS','TEST','MIGRATE'].map((label,i)=><g key={label}>{i>0&&<Wire x1={420} y1={92+(i-1)*155+55} x2={420} y2={92+i*155-55} t={t} phase={i*.2}/>}<Node x={420} y={92+i*155} label={label} active={phase%4===i}/></g>)}<Label x={420} y={660} size={24} color={teal}>STAGED CHANGE / VERIFY EACH STEP</Label></g>;
};
export const DigitalTrust60:React.FC<{narrationFile?:string}>=({narrationFile=''})=>{
  const frame=useCurrentFrame(), time=frame/FPS;
  const c=chapters.find(x=>time>=x.start&&time<x.end)??chapters[chapters.length-1];
  const local=time-c.start, reveal=smooth(local/.65), tail=smooth((c.end-time)/.42);
  const dx=12*Math.sin(time*.43),dy=9*Math.cos(time*.31);
  return <AbsoluteFill style={{background:'#041017',color:ink,fontFamily:'Arial, sans-serif',overflow:'hidden'}}>
    <div style={{position:'absolute',inset:-140,background:'radial-gradient(ellipse at 60% 48%,#194857 0%,#071C25 46%,#02090E 75%)',transform:'translate('+dx+'px,'+dy+'px) scale(1.04)'}}/>
    <svg width="1080" height="1920" style={{position:'absolute',inset:0,opacity:.22}}>{Array.from({length:16},(_,i)=><path key={i} d={'M'+(i*100-250+dx)+' 1920 L'+(540+(i-8)*20)+' 860'} stroke="#578A94" strokeWidth="2"/>)}{Array.from({length:40},(_,i)=><circle key={i} cx={(i*173+Math.sin(time*.4+i)*25)%1080} cy={(i*97-time*7+3840)%1920} r={i%3+1} fill={teal}/>)}</svg>
    <div style={{position:'absolute',left:88,right:88,top:95,height:4,background:'#29424E'}}><div style={{height:4,width:(time/TOTAL*100)+'%',background:teal}}/></div>
    <div style={{position:'absolute',left:88,right:88,top:155,fontSize:25,letterSpacing:3,color:teal,fontWeight:700}}>{c.tag}</div>
    <div style={{position:'absolute',left:88,right:88,top:285,fontSize:90,lineHeight:1.04,fontWeight:900,letterSpacing:-3,whiteSpace:'pre-line',opacity:reveal*tail,transform:'translateY('+((1-reveal)*32)+'px)'}}>{c.title}</div>
    <svg width="840" height="730" viewBox="0 0 840 730" style={{position:'absolute',left:120+dx,top:665+dy,opacity:reveal*tail,transform:'scale('+(1+.013*Math.sin(time*.45))+')'}}><Diagram kind={c.kind} t={local}/></svg>
    <div style={{position:'absolute',left:88,right:88,top:1450,fontSize:35,lineHeight:1.35,color:muted,opacity:reveal*tail}}>{c.note}</div>
    <div style={{position:'absolute',left:88,right:88,top:1600,fontSize:21,letterSpacing:1.3,color:teal}}>{narrationFile?'SIGNAL KUT / DIGITAL TRUST':'PRIVATE MOTION PROOF / NO NARRATION'}</div>
    {narrationFile&&<Audio src={staticFile(narrationFile)}/>}
  </AbsoluteFill>;
};
