import test from 'node:test';
import assert from 'node:assert/strict';
import { defaultScreen, settleDemoVerdict } from './demoVerdicts.js';

test('the same screen returns the same verdict on every scan', () => {
  for (const screen of ['safe-youtube', 'safe-maps', 'safe-settings', 'gmail-inbox', 'browser-phish', 'social-giveaway']) {
    const first = settleDemoVerdict(screen);
    const second = settleDemoVerdict(screen);
    assert.equal(second.riskLevel, first.riskLevel);
    assert.equal(second.attackType, first.attackType);
    assert.equal(second.confidenceScore, first.confidenceScore);
    assert.equal(second.explanation, first.explanation);
  }
});

test('only a screen that contains a scam is a warning, and every other screen is safe', () => {
  const threats = ['gmail-inbox', 'gmail-paypal', 'telegram-list', 'telegram-crypto', 'browser-phish', 'bank-transfer', 'social-giveaway'];
  const safeScreens = ['safe-youtube', 'safe-maps', 'safe-settings', 'safe-home', 'safe-mail', 'safe-chat', 'safe-browser', 'safe-bank', 'bank-cleared', 'safe-social'];
  for (const screen of threats) {
    const result = settleDemoVerdict(screen);
    assert.equal(result.isSafe, false, screen);
    assert.notEqual(result.riskLevel, 'Safe', screen);
  }
  for (const screen of safeScreens) {
    const result = settleDemoVerdict(screen);
    assert.equal(result.isSafe, true, screen);
    assert.equal(result.riskLevel, 'Safe', screen);
    assert.equal(result.attackType, 'Safe', screen);
  }
});

test('each risky screen describes the threat that is actually on it', () => {
  assert.match(settleDemoVerdict('gmail-paypal').explanation, /paypal-secure-alert\.net/);
  assert.equal(settleDemoVerdict('gmail-paypal').riskLevel, 'Critical');
  assert.match(settleDemoVerdict('browser-phish').explanation, /account-verify\.xyz/);
  assert.match(settleDemoVerdict('telegram-crypto').explanation, /15%/);
  assert.match(settleDemoVerdict('bank-transfer').explanation, /2,499/);
  assert.match(settleDemoVerdict('social-giveaway').explanation, /iPhone/);
  assert.equal(settleDemoVerdict('safe-mail').isSafe, true);
  assert.equal(settleDemoVerdict('safe-browser').isSafe, true);
});

test('an app falls back to the screen it opens on', () => {
  assert.equal(defaultScreen('youtube'), 'safe-youtube');
  assert.equal(defaultScreen('gmail'), 'gmail-inbox');
  assert.equal(defaultScreen(null), 'safe-home');
});
