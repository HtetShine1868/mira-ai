import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveMiraPresentation } from './emotions.js';

test('safe scan keeps nodding while chat is open or the inactivity timer expires', () => {
  for (const extra of [{chatOpen:true}, {asleep:true}, {greeting:true}]) {
    assert.equal(resolveMiraPresentation({result:{riskLevel:'Safe',isSafe:true},...extra}).emotion, 'happy');
  }
});
test('warning and alert need proof, then they outrank other states', () => {
  const proof = { indicators: ['The link asks for a password'] };
  for (const riskLevel of ['Medium','Low']) assert.equal(resolveMiraPresentation({result:{riskLevel,...proof},chatOpen:true}).emotion, 'worried');
  for (const riskLevel of ['Critical','High']) assert.equal(resolveMiraPresentation({result:{riskLevel,...proof},greeting:true}).emotion, 'alert');
  assert.equal(resolveMiraPresentation({result:{riskLevel:'Medium'}}).emotion, 'happy');
  assert.equal(resolveMiraPresentation({result:{riskLevel:'Critical'}}).badge, null);
});
test('a scan in progress shows only the safe expression, even if an older risk result is still stored', () => {
  assert.equal(resolveMiraPresentation({isLoading:true,loadingStep:'capture',result:{riskLevel:'Critical'}}).emotion, 'happy');
  assert.equal(resolveMiraPresentation({isLoading:true,loadingStep:'analyze',result:{riskLevel:'Medium'}}).emotion, 'happy');
  assert.equal(resolveMiraPresentation({isLoading:true,loadingStep:'analyze',result:{riskLevel:'Critical'}}).badge, null);
});
test('warning stays hidden when a result has no risk level', () => {
  assert.equal(resolveMiraPresentation({error:true}).emotion, 'happy');
  assert.equal(resolveMiraPresentation({result:{explanation:'something odd'}}).emotion, 'happy');
  assert.equal(resolveMiraPresentation({result:{riskLevel:'Medium'}}).badge, null);
  assert.equal(resolveMiraPresentation({result:{riskLevel:'Medium', explanation:'It asks you to pay through an unknown link.'}}).badge, 'worried');
});
test('risk names tolerate capitalization and surrounding whitespace', () => {
  assert.equal(resolveMiraPresentation({result:{riskLevel:' safe '}}).emotion,'happy');
  assert.equal(resolveMiraPresentation({result:{riskLevel:'HIGH', indicators:['Fake login page']}}).emotion,'alert');
});
test('warning mode is only for a scanned threat, and every other open screen is safe', () => {
  const threat = { riskLevel: 'High', isSafe: false, indicators: ['Fake PayPal link asks for a card'] };
  assert.equal(resolveMiraPresentation({ result: threat }).emotion, 'alert');
  assert.equal(resolveMiraPresentation({ result: threat }).badge, 'alert');
  assert.equal(resolveMiraPresentation({ result: { riskLevel: 'Safe', isSafe: true } }).emotion, 'happy');
  assert.equal(resolveMiraPresentation({}).emotion, 'happy');
  assert.equal(resolveMiraPresentation({}).badge, null);
  assert.equal(resolveMiraPresentation({ result: threat, panelOpen: false }).emotion, 'idle');
  assert.equal(resolveMiraPresentation({ result: threat, panelOpen: false }).badge, null);
});
test('closing the panel returns Mira to idle without forgetting a saved result', () => {
  const result = { riskLevel: 'Medium', indicators: ['Prize link asks for a password'], isSafe: false };
  assert.equal(resolveMiraPresentation({ result, panelOpen: true }).emotion, 'worried');
  assert.equal(resolveMiraPresentation({ result, panelOpen: false }).emotion, 'idle');
  assert.equal(resolveMiraPresentation({ result: { riskLevel: 'Safe', isSafe: true }, panelOpen: false }).emotion, 'idle');
});
