import { GoogleGenAI } from '@google/genai';
// ─────────────────────────────────────────────────────────────────────────────
// Gemini Vision Service – Mira AI Cyber Awareness Assistant
// Sends a screenshot to Gemini Vision API and returns a structured security
// report. Falls back to a realistic mock response if no API key is configured.
// ─────────────────────────────────────────────────────────────────────────────
const apiKey = process.env.GEMINI_API_KEY;
export const isApiKeyConfigured = !!apiKey && apiKey !== 'your_api_key' && apiKey.trim().length > 0;
if (!isApiKeyConfigured) {
    console.warn('WARNING: GEMINI_API_KEY is not configured or is set to placeholder in .env file! Running in Demo/Mock fallback mode.');
}
const ai = new GoogleGenAI({
    apiKey: isApiKeyConfigured ? apiKey : 'mock_key',
});
// ─────────────────────────────────────────────────────────────────────────────
// MOCK RESPONSES
// Realistic cybersecurity mock data used when GEMINI_API_KEY is not set.
// Cycles through different threat scenarios to demonstrate all risk levels.
// ─────────────────────────────────────────────────────────────────────────────
const APP_SCENARIOS = {
    gmail: {
        isSafe: false,
        riskLevel: 'High',
        confidenceScore: 94,
        attackType: 'Phishing & Impersonation',
        indicators: [
            'Sender address "no-reply@account-security-microsoft.com.co" is a fake lookalike domain',
            'Artificial pressure: Threatens account suspension within 24 hours',
            'Unusual sign-in location claimed (Moscow, Russia) to induce panic',
            'CTA button links to fraudulent credential harvester'
        ],
        explanation: 'This email is a phishing attack impersonating Microsoft Security. It uses a fake domain (.com.co) and panic tactics claiming unauthorized access from Russia to trick you into clicking a link and revealing your login credentials.',
        recommendedActions: [
            'Do NOT click the "Verify Account" button',
            'Mark the email as Phishing/Spam immediately',
            'Check account status safely by opening official account.microsoft.com'
        ],
        affectedElements: [
            'Sender email address',
            'Urgent warning message banner',
            'Verification CTA link button'
        ],
        severityBreakdown: { urgency: 'High', dataRisk: 'High', financialRisk: 'Medium' }
    },
    telegram: {
        isSafe: false,
        riskLevel: 'Critical',
        confidenceScore: 98,
        attackType: 'Prize & Financial Scam',
        indicators: [
            'Unsolicited claim of $5,000 USDT reward',
            'Requests full credit card number & CVV to "verify eligibility"',
            'Timer forcing decision within 10 minutes',
            'Telegram official team never requests financial payment details in chats'
        ],
        explanation: 'This is a fraudulent prize scam operating on Telegram. Legitimate platforms never ask for credit card numbers or banking details to claim giveaways. Submitting card details will result in immediate financial theft.',
        recommendedActions: [
            'Do NOT enter credit card or bank details',
            'Block and report the sender user/bot immediately',
            'Never share card CVV or OTP codes with anyone'
        ],
        affectedElements: [
            'Chat message text claiming $5,000 prize',
            'Credit card input form',
            'Countdown timer'
        ],
        severityBreakdown: { urgency: 'Immediate', dataRisk: 'High', financialRisk: 'High' }
    },
    browser: {
        isSafe: false,
        riskLevel: 'Critical',
        confidenceScore: 99,
        attackType: 'Credential & Card Harvesting Phishing',
        indicators: [
            'Fraudulent URL: "http://secure-microsoft-login.account-verify.xyz"',
            'Insecure HTTP protocol with red "Not Secure" warning',
            'Spoofed Microsoft login UI with illegal field asking for Card Number',
            'Domain uses .xyz TLD commonly used in phishing scams'
        ],
        explanation: 'This website is a fake Microsoft sign-in portal on an untrusted domain (account-verify.xyz). It attempts to steal your Microsoft password along with credit card details under the guise of account verification.',
        recommendedActions: [
            'Close this browser tab immediately',
            'Do NOT enter your password or card number',
            'Always check the address bar for official domains (microsoft.com)'
        ],
        affectedElements: [
            'Address bar URL',
            'Not secure connection badge',
            'Card Number verification input field'
        ],
        severityBreakdown: { urgency: 'Immediate', dataRisk: 'High', financialRisk: 'High' }
    },
    banking: {
        isSafe: false,
        riskLevel: 'High',
        confidenceScore: 92,
        attackType: 'Banking Fraud / Wire Transfer Scam',
        indicators: [
            'Alert claims unauthorized $1,250.00 wire transfer to unknown account #987654321',
            'Prompting user to click "Cancel & Refund" to reverse transaction',
            'Fake banking UI designed to panic user into providing login credentials'
        ],
        explanation: 'This screen shows a fraudulent bank notification claiming a large wire transfer was initiated. The "Cancel Transfer" option is a trap designed to capture your bank login credentials while you are panicked.',
        recommendedActions: [
            'Do NOT click "Cancel & Refund"',
            'Open your bank\'s official app or call customer support directly',
            'Verify recent transactions through trusted banking portals'
        ],
        affectedElements: [
            'Transfer alert banner',
            'Fake wire transaction details',
            'Cancel & Refund action button'
        ],
        severityBreakdown: { urgency: 'High', dataRisk: 'High', financialRisk: 'High' }
    },
    social: {
        isSafe: false,
        riskLevel: 'Medium',
        confidenceScore: 89,
        attackType: 'Cryptocurrency Giveaway Scam',
        indicators: [
            'Classic "Send 0.1 BTC to receive 0.2 BTC back" lure',
            'Fake verification badge on unofficial profile',
            'Manipulative comments from fake bot accounts confirming payouts'
        ],
        explanation: 'This post is a cryptocurrency giveaway scam. No legitimate entity will double your crypto funds upon receiving a deposit. Any funds sent to the wallet address will be lost permanently.',
        recommendedActions: [
            'Do NOT send cryptocurrency to the listed address',
            'Report the social media profile for fraud/scam',
            'Ignore comments claiming recent prize payouts'
        ],
        affectedElements: [
            'Post offer description',
            'Crypto wallet address',
            'Bot comment section'
        ],
        severityBreakdown: { urgency: 'Moderate', dataRisk: 'Medium', financialRisk: 'High' }
    },
    news: {
        isSafe: true,
        riskLevel: 'Safe',
        confidenceScore: 97,
        attackType: 'Safe',
        indicators: [
            'Website domain matches official news source exactly',
            'All article links point to verified, trusted domains',
            'No unusual data collection or personal info requests',
            'Editorial team verified badge present on all content'
        ],
        explanation: 'This news app is a verified, legitimate source. The content is from trusted editors, all links lead to official domains, and there are no signs of phishing, scams, or suspicious data collection. You can read and share freely.',
        recommendedActions: [
            'This content is safe — no action needed',
            'Bookmark trusted news sources for quick access',
            'Always verify news from multiple reputable sources'
        ],
        affectedElements: [],
        severityBreakdown: { urgency: 'None', dataRisk: 'None', financialRisk: 'None' }
    }
};
const APP_SCENARIOS_MM = {
    gmail: {
        isSafe: false,
        riskLevel: 'High',
        confidenceScore: 94,
        attackType: 'ဖစ်ရှန်းနှင့် အယောင်ဆောင်တိုက်ခိုက်ခြင်း',
        indicators: [
            'ပေးပို့သူလိပ်စာ "no-reply@account-security-microsoft.com.co" သည် အတုအယောင်ဖြစ်သည်',
            'အကောင့်ကို ၂၄ နာရီအတွင်း ပိတ်သိမ်းမည်ဟု အရေးတကြီး ခြိမ်းခြောက်ထားသည်',
            'ရုရှားနိုင်ငံ၊ မော်စကိုမြို့မှ ဝင်ရောက်ရန် ကြိုးပမ်းသည်ဟု ဖော်ပြကာ ထိတ်လန့်စေရန် ပြုလုပ်ထားသည်',
            'လုပ်ဆောင်ချက်ခလုတ်သည် အချက်အလက်များ ခိုးယူမည့် ဝဘ်ဆိုက်အတုသို့ ချိတ်ဆက်ထားသည်'
        ],
        explanation: 'ဤအီးမေးလ်သည် Microsoft လုံခြုံရေးအဖွဲ့ကို အယောင်ဆောင်ထားသော ဖစ်ရှန်းတိုက်ခိုက်မှုဖြစ်သည်။ ၎င်းသည် သင့်အား စိုးရိမ်ထိတ်လန့်စေပြီး လင့်ခ်ကို နှိပ်ကာ အကောင့်ဝင်ရန် လျှို့ဝှက်ချက်များကို ပေးအပ်ရန် လှည့်စားထားခြင်းဖြစ်သည်။',
        recommendedActions: [
            'ယခု စစ်ဆေးပါ (Verify Account) ခလုတ်ကို မနှိပ်ပါနှင့်',
            'ဤအီးမေးလ်ကို သံသယဖြစ်ဖွယ်/ဖစ်ရှန်းအဖြစ် ချက်ချင်း သတ်မှတ်ပါ',
            'အကောင့်အခြေအနေကို တရားဝင် account.microsoft.com တွင်သာ ဝင်ရောက်စစ်ဆေးပါ'
        ],
        affectedElements: [
            'ပေးပို့သူအီးမေးလ်လိပ်စာ',
            'အရေးပေါ် သတိပေးချက်စာတန်း',
            'စိစစ်ရန်ခလုတ်'
        ],
        severityBreakdown: { urgency: 'Immediate', dataRisk: 'High', financialRisk: 'Medium' }
    },
    telegram: {
        isSafe: false,
        riskLevel: 'Critical',
        confidenceScore: 98,
        attackType: 'ဆုကြေးငွေနှင့် ငွေကြေးဆိုင်ရာ လိမ်လည်မှု',
        indicators: [
            'မမျှော်လင့်ဘဲ $5,000 USDT ဆုရရှိသည်ဟု အကြောင်းကြားစာ',
            'ဆုငွေထုတ်ယူရန် အကြွေးဝယ်ကတ်နံပါတ်နှင့် CVV အချက်အလက်များ တောင်းဆိုထားသည်',
            '၁၀ မိနစ်အတွင်း ဆုံးဖြတ်ချက်ချရန် အချိန်ကန့်သတ်ချက်ဖြင့် ဖိအားပေးထားသည်',
            'တယ်လီဂရမ် တရားဝင်အဖွဲ့သည် ငွေကြေးဆိုင်ရာ အချက်အလက်များကို ချတ်တွင် မည်သည့်အခါမျှ တောင်းဆိုခြင်းမရှိပါ'
        ],
        explanation: '၎င်းသည် တယ်လီဂရမ်ပေါ်တွင် ပြုလုပ်သော ငွေကြေးလိမ်လည်မှုတစ်ခုဖြစ်သည်။ တရားဝင်လုပ်ငန်းများသည် ဆုကြေးငွေပေးရန်အတွက် သင်၏ ကတ်နံပါတ် သို့မဟုတ် လုံခြုံရေးကုဒ်များကို ဘယ်တော့မှ တောင်းဆိုမည်မဟုတ်ပါ။ ဖြည့်စွက်ပါက ငွေကြေးခိုးယူခံရမည်ဖြစ်ပါသည်။',
        recommendedActions: [
            'ကတ်နံပါတ်နှင့် ဘဏ်အချက်အလက်များကို လုံးဝ မဖြည့်ပါနှင့်',
            'ပေးပို့သူအား ချက်ချင်း ပိတ်ပင် (Block) ပြီး အစီရင်ခံ (Report) တင်ပါ',
            'ကတ်လုံခြုံရေးကုဒ် (CVV) သို့မဟုတ် OTP ကုဒ်များကို မည်သူ့ကိုမျှ မမျှဝေပါနှင့်'
        ],
        affectedElements: [
            'ဆုရရှိသည်ဟု ဖော်ပြထားသော မက်ဆေ့ခ်ျ',
            'ကတ်အချက်အလက် ဖြည့်ရမည့်နေရာ',
            'ကန့်သတ်အချိန်ပြကွက်'
        ],
        severityBreakdown: { urgency: 'Immediate', dataRisk: 'High', financialRisk: 'High' }
    },
    browser: {
        isSafe: false,
        riskLevel: 'Critical',
        confidenceScore: 99,
        attackType: 'အကောင့်ဝင်ရန်နှင့် ကတ်အချက်အလက်ခိုးယူရန် ပြုလုပ်ထားသော ဖစ်ရှန်းစာမျက်နှာ',
        indicators: [
            'လိပ်စာအတု: "http://secure-microsoft-login.account-verify.xyz"',
            'လုံခြုံမှုမရှိသော HTTP ဆက်သွယ်မှုနှင့် "Not Secure" သတိပေးချက်',
            'Microsoft အကောင့်ဝင်စာမျက်နှာအတုတွင် ကတ်နံပါတ် ဖြည့်ခိုင်းထားခြင်း',
            'လိမ်လည်ရန် အသုံးများသော .xyz နောက်ဆက်တွဲ domain ဖြစ်ခြင်း'
        ],
        explanation: 'ဤဝဘ်ဆိုက်သည် Microsoft Sign-in ပေါ်တယ်အတုဖြစ်သည်။ ၎င်းသည် သင့်အကောင့်စိစစ်ရန် အကြောင်းပြချက်ဖြင့် သင်၏ Microsoft လျှို့ဝှက်နံပါတ်နှင့် ကတ်အချက်အလက်များကို ခိုးယူရန် ရည်ရွယ်သည်။',
        recommendedActions: [
            'ဤဝဘ်ဆိုက်စာမျက်နှာကို ချက်ချင်းပိတ်ပါ',
            'လျှို့ဝှက်နံပါတ် သို့မဟုတ် ကတ်နံပါတ်ကို လုံးဝ မထည့်ပါနှင့်',
            'လိပ်စာတန်းတွင် တရားဝင် domain (microsoft.com) ဖြစ်မဖြစ် အမြဲတမ်း စစ်ဆေးပါ'
        ],
        affectedElements: [
            'လိပ်စာတန်း URL',
            'စနစ်လုံခြုံမှုမရှိကြောင်း ပြသချက်',
            'ကတ်နံပါတ် ဖြည့်ခိုင်းသည့်နေရာ'
        ],
        severityBreakdown: { urgency: 'Immediate', dataRisk: 'High', financialRisk: 'High' }
    },
    banking: {
        isSafe: false,
        riskLevel: 'High',
        confidenceScore: 92,
        attackType: 'ဘဏ်လိမ်လည်မှု / အရေးတကြီး ငွေလွှဲခြင်းဆိုင်ရာ လှည့်ကွက်',
        indicators: [
            'မသိရသော အကောင့် #987654321 သို့ $1,250.00 အလိုအလျောက် ငွေလွှဲနေသည်ဟု ဖော်ပြချက်',
            'ငွေလွှဲခြင်းကို ရပ်တန့်ရန် "Cancel & Refund" ခလုတ်ကို နှိပ်ခိုင်းခြင်း',
            'ထိတ်လန့်ပြီး ဘဏ်အကောင့်ဝင်ရန် လျှို့ဝှက်ချက်များကို ဖြည့်သွင်းမိစေရန် ရေးဆွဲထားခြင်း'
        ],
        explanation: 'ဤမျက်နှာပြင်သည် သင်၏ဘဏ်မှ ငွေများလွှဲပြောင်းနေပြီဖြစ်ကြောင်း ထိတ်လန့်စရာ သတိပေးချက်အတု ဖြစ်သည်။ "Cancel Transfer" ခလုတ်သည် သင်၏ ဘဏ်အကောင့်ဝင်ရန် အချက်အလက်များကို ခိုးယူမည့် ထောင်ချောက်ဖြစ်သည်။',
        recommendedActions: [
            '"Cancel & Refund" ခလုတ်ကို မနှိပ်ပါနှင့်',
            'သင်၏ဘဏ်တရားဝင်အက်ပ်ကိုဖွင့်ပါ သို့မဟုတ် ဘဏ်ဝန်ဆောင်မှုဌာနသို့ တိုက်ရိုက်ဖုန်းခေါ်ဆိုပါ',
            'တရားဝင်ဘဏ်စနစ်ထဲမှတစ်ဆင့် ငွေလွှဲစာရင်းများကို စစ်ဆေးပါ'
        ],
        affectedElements: [
            'ငွေလွှဲခြင်းသတိပေးချက်',
            'ငွေလွှဲစာရင်းအချက်အလက်များ',
            'ပြန်အမ်းငွေတောင်းခံခလုတ်'
        ],
        severityBreakdown: { urgency: 'Immediate', dataRisk: 'High', financialRisk: 'High' }
    },
    social: {
        isSafe: false,
        riskLevel: 'Medium',
        confidenceScore: 89,
        attackType: 'ခရစ်ပတို ငွေကြေးလိမ်လည်မှု',
        indicators: [
            '0.1 BTC ပေးပို့လျှင် 0.2 BTC ပြန်ရမည် ဟူသော ဂန္တဝင်လိမ်လည်မှု',
            'တရားဝင်မဟုတ်သော ပရိုဖိုင်တွင် အပြာရောင်အမှတ်အသားအတု ပြသထားခြင်း',
            'ငွေများ ပြန်လည်ရရှိပါသည်ဟု လှည့်စားထားသော ကွန်မန့်အတုများ'
        ],
        explanation: 'ဤပို့စ်သည် ခရစ်ပတို ငွေကြေးများကို လိမ်လည်နေခြင်းဖြစ်သည်။ မည်သည့်တရားဝင်လုပ်ငန်းမျှ ငွေကြေးများကို နှစ်ဆပြန်ပေးမည်မဟုတ်ပါ။ ပေးပို့လိုက်သော ခရစ်ပတိုငွေကြေးများအားလုံး ဆုံးရှုံးသွားမည်ဖြစ်သည်။',
        recommendedActions: [
            'ဖော်ပြပါ လိပ်စာသို့ မည်သည့် ခရစ်ပတိုငွေကြေးမျှ မပို့ပါနှင့်',
            'ဤလူမှုကွန်ရက်ပရိုဖိုင်ကို ချက်ချင်း အစီရင်ခံ (Report) တင်ပါ',
            'ငွေရရှိပါသည်ဟု ပြောနေသော အခြားကွန်မန့်များကို မယုံကြည်ပါနှင့်'
        ],
        affectedElements: [
            'ပို့စ်ပါကမ်းလှမ်းချက်',
            'ပိုက်ဆံအိတ်လိပ်စာ',
            'ကွန်မန့်များ'
        ],
        severityBreakdown: { urgency: 'Moderate', dataRisk: 'Medium', financialRisk: 'High' }
    },
    news: {
        isSafe: true,
        riskLevel: 'Safe',
        confidenceScore: 97,
        attackType: 'Safe',
        indicators: [
            'ဝဘ်ဆိုက်လိပ်စာသည် တရားဝင်သတင်းရင်းမြစ်နှင့် တိကျစွာ ကိုက်ညီသည်',
            'ဆောင်းပါးလင့်ခ်များသည် စိစစ်အတည်ပြုပြီးသော ယုံကြည်ရသည့် ဒိုမိန်းများသို့သာ ချိတ်ဆက်ထားသည်',
            'ကိုယ်ရေးကိုယ်တာ သတင်းအချက်အလက် မတောင်းဆိုဘဲ ပုံမှန်ဖတ်ရှုမှုသာ ပြုလုပ်သည်',
            'တည်းဖြတ်သူ အဖွဲ့ စစ်ဆေးအတည်ပြုထားသော အကြောင်းအရာများသာ ပါဝင်သည်'
        ],
        explanation: 'ဤသတင်းအက်ပ်သည် စစ်မှန်ပြီး တရားဝင်သော သတင်းရင်းမြစ်ဖြစ်သည်။ ဖစ်ရှန်း၊ လိမ်လည်မှု သို့မဟုတ် သံသယဖြစ်ဖွယ် ဒေတာစုဆောင်းမှု မရှိပါ။ လွတ်လပ်စွာ ဖတ်ရှုနိုင်ပြီး မျှဝေနိုင်ပါသည်။',
        recommendedActions: [
            'ဤဆိုက်သည် လုံခြုံပါသည် — မည်သည့်လုပ်ဆောင်ချက်မျှ မလိုအပ်ပါ',
            'ယုံကြည်ရသောသတင်းရင်းမြစ်များကို Bookmark သိမ်းဆည်းထားပါ',
            'သတင်းများကို ယုံကြည်ရသောရင်းမြစ်များစွာမှ စစ်ဆေးပါ'
        ],
        affectedElements: [],
        severityBreakdown: { urgency: 'None', dataRisk: 'None', financialRisk: 'None' }
    }
};
let mockScenarioIndex = 0;
export function getMockResponse(appId, lang) {
    const isMyanmar = lang === 'mm';
    const scenarios = isMyanmar ? APP_SCENARIOS_MM : APP_SCENARIOS;
    if (appId && scenarios[appId]) {
        return JSON.stringify(scenarios[appId]);
    }
    // Default fallback if appId is unknown or missing
    const keys = Object.keys(scenarios);
    const scenarioKey = keys[mockScenarioIndex % keys.length] || 'gmail';
    mockScenarioIndex++;
    return JSON.stringify(scenarios[scenarioKey]);
}
// ─────────────────────────────────────────────────────────────────────────────
// GEMINI VISION API CALL
// Converts the screenshot buffer to base64 and sends it to Gemini 2.5 Flash
// along with the cybersecurity analysis prompt and structured response schema.
// ─────────────────────────────────────────────────────────────────────────────
export async function sendImageToGemini(imageBuffer, mimeType, promptText, options = {}) {
    const base64Image = imageBuffer.toString('base64');
    const modelName = 'gemini-2.5-flash';
    const contents = [
        {
            inlineData: {
                mimeType,
                data: base64Image,
            },
        },
        promptText,
    ];
    try {
        const config = {};
        if (options.systemInstruction) {
            config.systemInstruction = options.systemInstruction;
        }
        // Force structured JSON output using the cybersecurity report schema
        if (options.responseSchema) {
            config.responseMimeType = 'application/json';
            config.responseSchema = options.responseSchema;
        }
        const response = await ai.models.generateContent({
            model: modelName,
            contents: contents,
            config: config,
        });
        if (!response || !response.text) {
            throw new Error('No content returned from Gemini Vision model');
        }
        return response.text;
    }
    catch (error) {
        console.error('Error invoking Gemini Vision API:', error);
        throw new Error(`Gemini API Error: ${error.message || error}`);
    }
}
//# sourceMappingURL=gemini.js.map