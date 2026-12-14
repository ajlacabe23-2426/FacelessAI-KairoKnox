import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {FluidDocumentary} from './episodes/FluidDocumentary';
import {type FluidEpisode,type FluidBeat,getDuration,validateFluid} from './episodes/episodePlans';
import {evidence,verdicts} from './episodes/promptEvidence';

const beat=(id:string,headline:string,caption:string,mode:FluidBeat['mode'],rows:FluidBeat['rows'],last=false):FluidBeat=>({
  id,eyebrow:'AI MASTERCLASS / EVIDENCE LAB',headline,caption,mode,rows,duration:last?780:810,
  footnote:'SYNTHETIC LOG / ILLUSTRATIVE ANSWERS / ACTUAL LOCAL VALIDATOR'
});
const plan:FluidEpisode={
  id:'PromptEngineeringFluid60',title:'Prompt AI like an engineer — evidence lab',series:'AI MASTERCLASS / DEEP DIVE',
  accent:'#78DBD0',secondary:'#D5BAFF',secondaryAccent:'#9CCFFF',fps:60,width:1080,height:1920,overlap:30,
  scenes:[
    beat('hook','CONFIDENCE\nIS NOT PROOF.','A confident answer can still invent a cause. What would count as success?', 'compare',[{label:'LOOKS RIGHT',value:'NOT ENOUGH'},{label:'MATCHES SOURCE',value:'CHECKABLE'}]),
    beat('log','START WITH\nTHE RECORD.','These three fictional events are all we know. No identity or location is recorded.','code',evidence.map((e,i)=>({label:String(i+1).padStart(2,'0'),value:e.time+' '+e.outcome.toUpperCase()}))),
    beat('unknown','WHAT IS\nMISSING?','The entries do not establish whether the events share a source or who initiated the successful login.','audit',[{label:'IDENTITY',value:'UNKNOWN'},{label:'LOCATION',value:'UNKNOWN'},{label:'RELATION',value:'UNKNOWN'}]),
    beat('weak','A VAGUE\nQUESTION.','“Tell me what happened.” There is no output contract and no required evidence.','prompt',[{label:'01',value:'Tell me what happened.'},{label:'02',value:'[No evidence rule]'}]),
    beat('bad','CHECK THE\nATTRIBUTION.','An illustrative answer asserts an intruder logged in. The local validator rejects that attribution.','audit',[{label:'09:04',value:'SUCCESS'},{label:'ACTOR',value:'INTRUDER?'},{label:'VALIDATOR',value:verdicts[0]==='UNSUPPORTED ATTRIBUTION'?'UNSUPPORTED':verdicts[0]}]),
    beat('contract','DEFINE THE\nCONTRACT.','Specify the source, the task and what must be reported as unknown.','network',[{label:'SOURCE',value:'LOG ONLY'},{label:'TASK',value:'OBSERVE'},{label:'LIMIT',value:'NO GUESSING'}]),
    beat('rewrite','REWRITE\nTHE TASK.','List events with timestamps. Report missing evidence. Do not classify an intrusion without supporting records.','prompt',[{label:'01',value:'Use only the log.'},{label:'02',value:'Cite timestamps.'},{label:'03',value:'Mark unknowns.'}]),
    beat('trace','TRACE EVERY\nOBSERVATION.','Compare the structured illustrative claims against the actual fixture.','audit',evidence.map((e,i)=>({label:e.time,value:verdicts[i+1]}))),
    beat('format','GIVE IT\nSTRUCTURE.','Structured output makes inspection easier. It cannot establish the truth by itself.','code',[{label:'01',value:'observations: [...]'},{label:'02',value:'unknowns: [...]'},{label:'03',value:'checks: [...]'}]),
    beat('missing','ONE MINUTE\nCAN MATTER.','A claim about 09:03 cannot be matched to the supplied record.','compare',[{label:'CLAIM',value:'09:03 SUCCESS'},{label:'RECORD',value:'NO EVENT'},{label:'VERDICT',value:verdicts[4]}]),
    beat('test','RUN THE\nSAME CHECK.','The validator matches timestamp and outcome, and refuses actor attribution absent from the data.','code',[{label:'01',value:'match(time, outcome)'},{label:'02',value:'reject attribution'},{label:'03',value:'return verdict'}]),
    beat('compare','COMPARE\nTHE ANSWERS.','Keep the log and acceptance criteria fixed. These are authored examples, not measured model performance.','compare',[{label:'EXAMPLE A',value:'UNSUPPORTED'},{label:'EXAMPLE B',value:'3 MATCHES'},{label:'METHOD',value:'SAME CHECK'}]),
    beat('limits','THE LIMIT\nOF PROMPTS.','Even a carefully written prompt cannot make an untrustworthy input reliable or grant permissions.','policy',[{label:'EVIDENCE',value:'VERIFY'},{label:'ACCESS',value:'ENFORCE'},{label:'OUTPUT',value:'REVIEW'}]),
    beat('loop','BUILD THE\nFEEDBACK LOOP.','Specify, inspect, test and revise. Change one element at a time.','network',[{label:'SPECIFY',value:'INPUT'},{label:'INSPECT',value:'OUTPUT'},{label:'REVISE',value:'TEST'}]),
    beat('close','MAKE IT\nCHECKABLE.','The useful prompt is the one whose result you can evaluate.','checklist',[{label:'SOURCE',value:'KNOWN'},{label:'LIMITS',value:'EXPLICIT'},{label:'RESULT',value:'TESTABLE'}],true)
  ]
};
validateFluid(plan);
if(getDuration(plan)!==11700)throw new Error('Deep dive duration mismatch');
const Root:React.FC=()=> <Composition id="PromptEngineeringDeepDive60" component={FluidDocumentary} width={1080} height={1920} fps={60} durationInFrames={getDuration(plan)} defaultProps={{episode:plan,narrationFile:''}}/>;
registerRoot(Root);
