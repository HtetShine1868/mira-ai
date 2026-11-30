import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeAnalysisResult } from './validateResult.js';
import { resolveMiraPresentation } from '../components/mira/emotions.js';

test('report and mascot agree for every risk level, even with conflicting flags', () => {
  for (const [riskLevel, emotion, scenarioType] of [
    ['Safe','happy','safe'], ['Low','worried','warning'], ['Medium','worried','warning'],
    ['High','alert','danger'], ['Critical','alert','danger'],
  ]) {
    for (const isSafe of [true, false, undefined]) {
      const result = normalizeAnalysisResult({data:{riskLevel,isSafe,scenarioType:'incorrect',indicators:riskLevel==='Safe'?[]:['Suspicious sign-in link'],explanation:riskLevel==='Safe'?'':'The page asks for a password on a lookalike site.'}});
      assert.equal(result.isSafe, riskLevel === 'Safe');
      assert.equal(result.scenarioType, scenarioType);
      const presentation = resolveMiraPresentation({result,chatOpen:true,asleep:true,greeting:true});
      assert.equal(presentation.emotion, emotion);
      assert.equal(presentation.badge, riskLevel === 'Safe' ? null : scenarioType === 'danger' ? 'alert' : 'worried');
    }
  }
});
test('canonicalizes risk labels for both report styling and mascot', () => {
  const result = normalizeAnalysisResult({riskLevel:' SAFE ',isSafe:false});
  assert.equal(result.riskLevel,'Safe');
  assert.equal(result.isSafe,true);
  assert.equal(resolveMiraPresentation({result}).emotion,'happy');
});
test('explicit boolean-only verdicts stay consistent', () => {
  for (const isSafe of [true,false]) {
    const result = normalizeAnalysisResult({isSafe});
    assert.equal(result.isSafe,isSafe);
    assert.equal(resolveMiraPresentation({result}).emotion,'happy');
  }
});
test('missing, invalid, or failed analysis never silently becomes Safe', () => {
  for (const data of [{},{data:[]},{success:false,data:{riskLevel:'Safe'}},{riskLevel:'unknown'},null]) {
    assert.throws(()=>normalizeAnalysisResult(data),{code:'API_INVALID_RESPONSE'});
  }
});
