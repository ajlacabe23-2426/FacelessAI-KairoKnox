import assert from 'node:assert/strict';
import {evidence, validateClaim, verdicts} from '../src/episodes/promptEvidence.ts';
assert.equal(evidence.length,3);
assert.deepEqual(verdicts,['UNSUPPORTED ATTRIBUTION','SUPPORTED','SUPPORTED','SUPPORTED','NO MATCH']);
assert.equal(validateClaim({time:'09:04',outcome:'failed'}),'NO MATCH');
assert.equal(validateClaim({time:'09:04',outcome:'succeeded',attribution:'owner'}),'UNSUPPORTED ATTRIBUTION');
console.log('Seven evidence assertions passed; illustrative fixtures only.');
