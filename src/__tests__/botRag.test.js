import { describe, it, expect } from 'vitest';
import { KNOWLEDGE_BASE } from '../bot/knowledgeBase.js';
import { retrieveChunks, previewReply, buildRagPayload, FALLBACK } from '../bot/rag.js';
describe('ST Veggie Bot retrieval',()=>{
 it('has 18 unique notes',()=>{expect(KNOWLEDGE_BASE).toHaveLength(18);expect(new Set(KNOWLEDGE_BASE.map(n=>n.id)).size).toBe(18);});
 it.each([
 ['How much is a bushel of sweet corn?',['pricing-corn']],
 ['What time are you open on Saturday for walk-ups?',['location-hours','order-cutoffs-walkups']],
 ['Where is the driveway at 6 Gator Farm Rd and do you have curbside?',['pickup-logistics']],
 ['What if I forget my 5-gallon bucket at pickup?',['buckets-containers']],
 ['Are your purple hull peas shelled and organic?',['growing-prep']],
 ['Do you deliver or take EBT cards?',['pickup-logistics','payment']],
 ['Can I get a half bucket of green tomatoes?',['custom-mixes-bulk']],
 ['My sister is picking up my order but might be late past 5pm',['late-pickups-holds']],
 ['How should I store sweet corn and ripen tomatoes?',['produce-storage-tips']],
 ['Do you accept food stamps?',['payment']],
 ['Do I keep the bucket or bring my own, and where do I park?',['buckets-containers','pickup-logistics']]
 ])('%s',(query,ids)=>expect(retrieveChunks(query).map(n=>n.id)).toEqual(expect.arrayContaining(ids)));
 it.each(['Do you sell raw milk or farm eggs?','hello','','Can you find a mechanic?','What year is it?','Do you know a local dentist?','How much is each?','Do you sell egg cartons?'])('falls back for %s',query=>expect(previewReply(query)).toEqual({role:'assistant',text:FALLBACK,sources:[]}));
 it('preserves matched sources and never provides unverified accounts',()=>{const p=buildRagPayload('What is your Cash App?');expect(p.systemInstruction).toContain('verification');expect(p.systemInstruction).not.toContain('$kodylody');expect(previewReply('What is your Cash App?').sources).toEqual(p.sources);});
});
