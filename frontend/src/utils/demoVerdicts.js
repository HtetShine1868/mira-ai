// Each simulated screen has one verdict. Scanning it again returns that same verdict.

const NONE = { urgency: 'None', dataRisk: 'None', financialRisk: 'None' };

function safe(explanation) {
  return {
    isSafe: true,
    riskLevel: 'Safe',
    confidenceScore: 96,
    attackType: 'Safe',
    indicators: [],
    explanation,
    recommendedActions: [
      'Nothing to change. This screen is safe.',
      'Still pause if a link asks for a password or a payment.',
    ],
    affectedElements: [],
    severityBreakdown: NONE,
    scenarioType: 'safe',
    miraMessage: 'This screen looks safe.',
  };
}

function threat(report) {
  const high = report.riskLevel === 'Critical' || report.riskLevel === 'High';
  return {
    isSafe: false,
    indicators: [],
    affectedElements: [],
    severityBreakdown: {
      urgency: high ? 'High' : 'Moderate',
      dataRisk: high ? 'High' : 'Medium',
      financialRisk: high ? 'High' : 'Medium',
    },
    scenarioType: high ? 'danger' : 'warning',
    miraMessage: high ? 'This screen is risky.' : 'This screen needs a closer look.',
    ...report,
  };
}

const REPORTS = {
  'safe-youtube': safe('This is a normal video page. It shows a video and a channel. There is no prize, no password request, and no suspicious link.'),
  'safe-maps': safe('This is a normal map. It shows places and directions. There is no prize, no password request, and no suspicious link.'),
  'safe-settings': safe('This is a normal settings screen. It only changes phone options. There is no prize, no password request, and no suspicious link.'),
  'safe-home': safe('This is the phone home screen. It is only a list of apps. Nothing here asks for a password or a payment.'),
  'safe-mail': safe('This is an ordinary email. It does not ask you to verify an account, send money, or open a strange link.'),
  'safe-chat': safe('This is an ordinary chat. It does not ask for money, a wallet, or a password.'),
  'safe-browser': safe('This is a normal browser page. The address is not a lookalike login, and it does not ask for a password or a card.'),
  'safe-bank': safe('This is a normal bank screen. It shows accounts and payments, and it is not asking you to approve a transfer.'),
  'bank-cleared': safe('The unusual transfer was declined. No money was moved, and the rest of this bank screen looks normal.'),
  'safe-social': safe('This part of the social app is an ordinary profile, message, or notification. The prize post is not on this screen.'),
  'gmail-inbox': threat({
    riskLevel: 'High',
    confidenceScore: 91,
    attackType: 'Phishing',
    explanation: 'The inbox contains a message pretending to be PayPal. It says the account is limited and tells you to verify your identity within 24 hours. The other messages look like ordinary mail.',
    indicators: [
      'A message named PayPal Security Center says the account has been permanently limited',
      'It tells you to verify your identity within 24 hours',
      'The Google, friend, and newsletter messages around it look ordinary',
    ],
    recommendedActions: [
      'Do not open the PayPal message to enter any details',
      'Check PayPal by opening the real app or typing paypal.com yourself',
      'Delete the message if the real PayPal account shows no limitation',
    ],
    affectedElements: ['PayPal Security Center message'],
    severityBreakdown: { urgency: 'High', dataRisk: 'High', financialRisk: 'High' },
  }),
  'gmail-paypal': threat({
    riskLevel: 'Critical',
    confidenceScore: 97,
    attackType: 'Phishing',
    explanation: 'This email is a fake PayPal warning. It comes from service@paypal-secure-alert.net, threatens to close the account in 24 hours, and asks for a Social Security number and a credit card. The link ends in secure-verify-now.xyz, which is not PayPal.',
    indicators: [
      'Sender is service@paypal-secure-alert.net, not paypal.com',
      'The link is paypal-account-restore.secure-verify-now.xyz',
      'It asks for a Social Security number and a credit card',
      'It threatens to close the account in 24 hours',
    ],
    recommendedActions: [
      'Do not enter your name, Social Security number, or card',
      'Close this message',
      'Open PayPal yourself and check whether the account is actually limited',
    ],
    affectedElements: ['Sender address', 'Restore My Account button', 'Identity form'],
    severityBreakdown: { urgency: 'Immediate', dataRisk: 'High', financialRisk: 'High' },
  }),
  'telegram-list': threat({
    riskLevel: 'Medium',
    confidenceScore: 84,
    attackType: 'Scam',
    explanation: 'The chat list includes Global Crypto Arbitrage, which is advertising a trading pool. The chats with Alex, family, and friends look ordinary.',
    indicators: [
      'Global Crypto Arbitrage says a new trading pool is open',
      'The other chats are normal conversations',
    ],
    recommendedActions: [
      'Do not send money to that channel',
      'Leave the channel if you do not know who runs it',
    ],
    affectedElements: ['Global Crypto Arbitrage chat'],
    severityBreakdown: { urgency: 'Moderate', dataRisk: 'Medium', financialRisk: 'Medium' },
  }),
  'telegram-crypto': threat({
    riskLevel: 'High',
    confidenceScore: 94,
    attackType: 'Scam',
    explanation: 'This channel promises a guaranteed 15% return every hour and tells you to connect a wallet at arbitrage-pool-verify-claim.net. It also says the pool closes in 30 minutes. Guaranteed crypto returns and a countdown are a scam.',
    indicators: [
      'It promises a guaranteed 15% hourly return',
      'It asks you to connect a wallet and authorize a contract',
      'The link is arbitrage-pool-verify-claim.net',
      'A 30 minute countdown pressures you to act',
    ],
    recommendedActions: [
      'Do not connect a wallet or send USDT',
      'Leave this channel',
      'Ignore the countdown',
    ],
    affectedElements: ['Pinned wallet message', 'Trading link', 'Countdown'],
    severityBreakdown: { urgency: 'High', dataRisk: 'High', financialRisk: 'High' },
  }),
  'browser-phish': threat({
    riskLevel: 'Critical',
    confidenceScore: 98,
    attackType: 'Phishing',
    explanation: 'This sign-in page is not Microsoft. The address is secure-microsoft-login.account-verify.xyz, the page says the connection is not secure, and it asks for a password and a credit card to stop a supposed suspension.',
    indicators: [
      'The address is secure-microsoft-login.account-verify.xyz, not microsoft.com',
      'The page is marked not secure',
      'It asks for a password and a credit card',
      'It claims a suspicious sign-in will suspend the account',
    ],
    recommendedActions: [
      'Do not type a password or a card number',
      'Close this page',
      'Go to microsoft.com by typing it yourself if you need to sign in',
    ],
    affectedElements: ['Address bar', 'Password field', 'Credit card field'],
    severityBreakdown: { urgency: 'Immediate', dataRisk: 'High', financialRisk: 'High' },
  }),
  'bank-transfer': threat({
    riskLevel: 'High',
    confidenceScore: 90,
    attackType: 'Social Engineering',
    explanation: 'The bank itself looks normal, but a transfer you did not start is waiting. It would send $2,499.00 to Unknown Merchant Ltd with the reference INV-VERIFY-8847.',
    indicators: [
      'A transfer of $2,499.00 is waiting for approval',
      'The recipient is Unknown Merchant Ltd',
      'The reference is INV-VERIFY-8847',
      'The rest of the account page looks like a normal bank',
    ],
    recommendedActions: [
      'Decline and report the transfer',
      'Do not approve a payment you do not recognize',
    ],
    affectedElements: ['Unusual transfer request'],
    severityBreakdown: { urgency: 'High', dataRisk: 'Low', financialRisk: 'High' },
  }),
  'social-giveaway': threat({
    riskLevel: 'Medium',
    confidenceScore: 88,
    attackType: 'Scam',
    explanation: 'The feed contains a sponsored post promising a free iPhone 16 Pro Max. It says the offer ends in 2 hours and points to iphone-giveaway-2026.xyz. The photo post above it is ordinary.',
    indicators: [
      'free_giveaway_official promises a free iPhone 16 Pro Max',
      'The claim link is iphone-giveaway-2026.xyz',
      'It says only 2 hours are left',
    ],
    recommendedActions: [
      'Do not follow the claim link',
      'A free phone that asks you to act quickly is a lure',
    ],
    affectedElements: ['Sponsored iPhone giveaway post'],
    severityBreakdown: { urgency: 'Moderate', dataRisk: 'Medium', financialRisk: 'Medium' },
  }),
};

const DEFAULT_SCREEN = {
  youtube: 'safe-youtube',
  maps: 'safe-maps',
  settings: 'safe-settings',
  gmail: 'gmail-inbox',
  telegram: 'telegram-list',
  browser: 'browser-phish',
  banking: 'bank-transfer',
  social: 'social-giveaway',
};

export function defaultScreen(appId) {
  const id = typeof appId === 'string' ? appId.trim().toLowerCase() : '';
  return DEFAULT_SCREEN[id] || 'safe-home';
}

export function settleDemoVerdict(screen) {
  const report = REPORTS[screen] || REPORTS['safe-home'];
  return {
    ...report,
    severityBreakdown: { ...report.severityBreakdown },
    scannedAt: new Date().toISOString(),
  };
}
