import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Bell, ChevronDown, Globe2, History, Lightbulb, Link2, MessageCircle, Plus, Send, ShieldCheck, TriangleAlert, Zap } from 'lucide-react';
import MiraMascot from '../components/mira/MiraMascot';
import './Landing.css';

const COPY = {
  en: {
    badge: 'Cyber Safety Companion', title: 'Stay Safer Online', with: 'with', name: 'MiraShield AI',
    description: 'An AI-powered companion that helps you detect scams, understand online risks, and get instant guidance — in Myanmar and English.',
    try: 'Try MiraShield AI Free', next: 'Next', back: 'Back',
    navHome: 'Home', navFeatures: 'Features', navHow: 'How It Works', navAbout: 'About',
    scan: 'Scan & Detect', chat: 'Ask Anytime', risk: 'Risk Alerts',
    featureTitle: 'Everything you need for a safer digital life',
    featureLead: 'Simple tools, clear answers, and real-time protection — all in one place.',
    features: [
      ['Scam Detection', 'Quickly check links, messages, and offers for potential scams.'],
      ['AI Chat', 'Ask Mira anything about online safety.'],
      ['Instant Access', 'Use anytime — no app store required.'],
      ['Multi-Language', 'Available in English and Myanmar (မြန်မာ).'],
    ],
    chatTitle: 'Chat with Mira',
    chatLead: 'Ask about a link. Mira answers with the risk, and why.',
    chatYou: 'Is this link safe?',
    chatLink: 'https://usdt-telegram-claim.xyz/verify',
    chatRisk: 'High Risk',
    chatVerdict: 'This link is likely a scam.',
    chatPoints: [
      'Imitates a legitimate Telegram reward.',
      'Asks for your card or wallet details.',
      'Do not enter any personal information.',
    ],
    chatAsk: 'Ask Mira anything...',
    newChat: 'New Chat', navChat: 'Chat', navScan: 'Scan Link', navTips: 'Safety Tips', navHistory: 'History',
    learn: 'Learn More', report: 'Report', when: '10:16 AM',
    howTitle: 'How Mira checks a screen',
    howLead: 'Four steps, from the page you are looking at to a clear answer.',
    howSteps: [
      ['Open the demo', 'Try MiraShield AI Free opens a phone with everyday apps.'],
      ['Scan the screen', 'Mira reads the page that is open, such as mail, chat, or a video.'],
      ['See the result', 'A normal screen stays safe. A scam with proof shows the warning and the reason.'],
      ['Ask a follow-up', 'The chat explains the link or message in English or Myanmar.'],
    ],
    aboutTitle: 'About Mira',
    aboutLead: 'A cyber safety companion for English and Myanmar.',
    aboutBody: 'Mira looks at the screen in front of you and explains online risk in plain language. A warning appears only after a scan finds proof, such as a fake payment page or a prize message. Everything else stays calm. This site introduces Mira. The demo is where you try a scan.',
    langTitle: 'Select Language',
    langLead: 'The page and the demo follow the language you choose.',
    englishNote: 'Use English interface',
    myanmarNote: 'မြန်မာလို သုံးမည်',
  },
  mm: {
    badge: 'အွန်လိုင်းလုံခြုံရေး အဖော်', title: 'အွန်လိုင်းမှာ ပိုလုံခြုံစေဖို့', with: '', name: 'MiraShield AI',
    description: 'လိမ်လည်မှုများကို ရှာဖွေပြီး အွန်လိုင်းအန္တရာယ်များကို နားလည်စေရန် ကူညီပေးမည့် AI အဖော် — မြန်မာနှင့် အင်္ဂလိပ်ဘာသာဖြင့် လမ်းညွှန်ချက်များ ချက်ချင်းရယူပါ။',
    try: 'MiraShield AI ကို အခမဲ့သုံးမည်', next: 'နောက်တစ်ခု', back: 'နောက်သို့',
    navHome: 'ပင်မ', navFeatures: 'လုပ်ဆောင်ချက်', navHow: 'အသုံးပြုပုံ', navAbout: 'အကြောင်း',
    scan: 'စစ်ဆေးရှာဖွေမည်', chat: 'အချိန်မရွေး မေးပါ', risk: 'အန္တရာယ် သတိပေးချက်',
    featureTitle: 'ပိုလုံခြုံတဲ့ ဒစ်ဂျစ်တယ်ဘဝအတွက် လိုအပ်သမျှ',
    featureLead: 'ရိုးရှင်းတဲ့ ကိရိယာ၊ ရှင်းလင်းတဲ့ အဖြေ၊ ချက်ချင်း ကာကွယ်မှု။',
    features: [
      ['လိမ်လည်မှု စစ်ဆေးခြင်း', 'လင့်၊ မက်ဆေ့နှင့် ကမ်းလှမ်းချက်များကို စစ်ဆေးပါ။'],
      ['AI စကားပြော', 'အွန်လိုင်းလုံခြုံရေးကို မီရာကို မေးပါ။'],
      ['ချက်ချင်း အသုံးပြုနိုင်', 'အက်ပ်စတိုး မလိုဘဲ အချိန်မရွေး သုံးနိုင်သည်။'],
      ['ဘာသာစကား နှစ်မျိုး', 'အင်္ဂလိပ်နှင့် မြန်မာဘာသာဖြင့် ရနိုင်သည်။'],
    ],
    chatTitle: 'မီရာနှင့် စကားပြော',
    chatLead: 'လင့်တစ်ခုအကြောင်း မေးပါ။ မီရာက အန္တရာယ်နဲ့ အကြောင်းရင်းကို ပြန်ဖြေသည်။',
    chatYou: 'ဒီလင့် လုံခြုံပါသလား။',
    chatLink: 'https://usdt-telegram-claim.xyz/verify',
    chatRisk: 'အန္တရာယ် မြင့်',
    chatVerdict: 'ဒီလင့်က လိမ်လည်မှု ဖြစ်နိုင်သည်။',
    chatPoints: [
      'Telegram ဆုလာဘ်အစစ်လို အယောင်ဆောင်ထားသည်။',
      'ကတ် သို့မဟုတ် ပိုက်ဆံအိတ် အချက်အလက် တောင်းသည်။',
      'ကိုယ်ရေးအချက်အလက် မထည့်ပါနှင့်။',
    ],
    chatAsk: 'မီရာကို မေးပါ...',
    newChat: 'စကားအသစ်', navChat: 'စကားပြော', navScan: 'လင့်စစ်မည်', navTips: 'လုံခြုံရေး အကြံ', navHistory: 'မှတ်တမ်း',
    learn: 'ပိုမိုလေ့လာမည်', report: 'တိုင်ကြားမည်', when: '10:16 AM',
    howTitle: 'မီရာက မျက်နှာပြင်ကို ဘယ်လိုစစ်သလဲ',
    howLead: 'ဖွင့်ထားတဲ့ စာမျက်နှာကနေ ရှင်းလင်းတဲ့ အဖြေအထိ အဆင့်လေးဆင့်။',
    howSteps: [
      ['နမူနာကို ဖွင့်ပါ', 'မီရာကို အခမဲ့သုံးရင် နေ့စဉ်အက်ပ်တွေပါတဲ့ ဖုန်းပွင့်သည်။'],
      ['မျက်နှာပြင်ကို စစ်ပါ', 'မေးလ်၊ စကားပြော၊ ဗီဒီယိုလို ဖွင့်ထားတဲ့ စာမျက်နှာကို မီရာက ဖတ်သည်။'],
      ['ရလဒ်ကို ကြည့်ပါ', 'ပုံမှန်စာမျက်နှာက လုံခြုံသည်။ သက်သေရှိတဲ့ လိမ်လည်မှုမှသာ သတိပေးချက်နဲ့ အကြောင်းရင်း ပေါ်သည်။'],
      ['ထပ်မေးပါ', 'စကားပြောက လင့် သို့မဟုတ် မက်ဆေ့ကို အင်္ဂလိပ် သို့မဟုတ် မြန်မာလို ရှင်းပြသည်။'],
    ],
    aboutTitle: 'မီရာ အကြောင်း',
    aboutLead: 'အင်္ဂလိပ်နှင့် မြန်မာအတွက် အွန်လိုင်းလုံခြုံရေး အဖော်။',
    aboutBody: 'မီရာက ရှေ့က မျက်နှာပြင်ကို ကြည့်ပြီး အွန်လိုင်းအန္တရာယ်ကို ရိုးရှင်းတဲ့ စကားလုံးနဲ့ ရှင်းပြသည်။ သတိပေးချက်က စစ်ဆေးပြီး သက်သေတွေ့မှသာ ပေါ်သည်။ ကျန်တာတွေက တည်ငြိမ်နေသည်။ ဒီစာမျက်နှာက မိတ်ဆက်ဖြစ်ပြီး နမူနာထဲမှာ စစ်ဆေးမှုကို စမ်းနိုင်သည်။',
    langTitle: 'ဘာသာစကား ရွေးပါ',
    langLead: 'စာမျက်နှာနှင့် နမူနာက ရွေးထားသော ဘာသာစကားအတိုင်း ပြသည်။',
    englishNote: 'Use English interface',
    myanmarNote: 'မြန်မာလို သုံးမည်',
  },
};

const LAST = 5;
const PAGES = [
  ['navHome', 0],
  ['navFeatures', 1],
  ['navHow', 2],
  ['navAbout', 3],
];

function BrandMark({ size = 28 }) {
  return <span className="landing-brand-mark" aria-hidden="true"><span className="landing-brand-mascot"><MiraMascot emotion="happy" size={size} /></span></span>;
}

export default function Home() {
  const navigate = useNavigate();
  const [lang, setLang] = useState('en');
  const [step, setStep] = useState(0);
  const c = COPY[lang];
  const start = () => navigate(`/demo?lang=${lang}`);

  return <main className={`landing-page ${lang === 'mm' ? 'landing-myanmar' : ''}`}>
    <div className="landing-shell">
      <header className="landing-header">
        <button className="landing-brand" type="button" onClick={() => setStep(0)}><BrandMark /><span>MiraShield AI</span></button>
        <nav className="landing-desktop-nav" aria-label="Pages">
          {PAGES.map(([key, index]) => <button key={key} type="button" className={step === index ? 'current' : ''} onClick={() => setStep(index)}>{c[key]}</button>)}
        </nav>
        <div className="landing-header-actions">
          <label className="landing-language"><Globe2 size={16} /><span className="sr-only">Choose language</span><select aria-label="Choose language" value={lang} onChange={(e) => setLang(e.target.value)}><option value="en">EN</option><option value="mm">MM</option></select><ChevronDown size={14} /></label>
        </div>
      </header>

      {step === 0 && <section className="landing-hero" aria-labelledby="landing-title">
        <div className="landing-copy">
          <div className="landing-eyebrow"><ShieldCheck size={17} fill="#8c52ed" strokeWidth={1.8} />{c.badge}</div>
          <h1 id="landing-title">{c.title}<br /><span className="landing-with">{c.with} </span><span className="landing-name">{c.name}</span></h1>
          <p className="landing-description">{c.description}</p>
        </div>
        <div className="landing-visual" role="img" aria-label="Happy Mira mascot with Scan and Detect, Ask Anytime, and Risk Alerts">
          <div className="landing-ambient-glow" />
          <div className="landing-orbit landing-orbit-back" />
          <div className="landing-orbit landing-orbit-front" />
          <div className="landing-mascot"><MiraMascot emotion="happy" size={410} /></div>
          <span className="landing-spark landing-spark-one" /><span className="landing-spark landing-spark-two" />
          <div className="landing-feature-pill landing-feature-scan"><ShieldCheck size={33} fill="#4e8cf6" color="#b9d4ff" /><span>{c.scan}</span></div>
          <div className="landing-feature-pill landing-feature-chat"><MessageCircle size={27} fill="#9bddff" color="#a6c7fa" /><span>{c.chat}</span></div>
          <div className="landing-feature-pill landing-feature-risk"><TriangleAlert size={27} fill="#ff9c84" color="#ffc2aa" /><span>{c.risk}</span></div>
        </div>
        <div className="landing-cta">
          <button type="button" className="landing-button landing-primary" onClick={start}>{c.try}<ArrowRight size={21} /></button>
        </div>
      </section>}

      {step === 1 && <section className="screen feature-screen" aria-labelledby="feature-title">
        <h2 id="feature-title">{c.featureTitle}</h2>
        <p className="story-lead">{c.featureLead}</p>
        <div className="feature-grid">
          {c.features.map(([title, text], i) => {
            const Icon = [ShieldCheck, MessageCircle, Zap, Globe2][i];
            return <article key={title}><span><Icon size={20} /></span><h3>{title}</h3><p>{text}</p></article>;
          })}
        </div>
      </section>}

      {step === 2 && <section className="screen how-screen" aria-labelledby="how-title">
        <h2 id="how-title">{c.howTitle}</h2>
        <p className="story-lead">{c.howLead}</p>
        <ol className="how-list">
          {c.howSteps.map(([title, text], i) => <li key={title}><span>{i + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}
        </ol>
      </section>}

      {step === 3 && <section className="screen about-screen" aria-labelledby="about-title">
        <h2 id="about-title">{c.aboutTitle}</h2>
        <p className="story-lead">{c.aboutLead}</p>
        <p className="about-copy">{c.aboutBody}</p>
        <button type="button" className="landing-button landing-primary section-action" onClick={start}>{c.try}<ArrowRight size={18} /></button>
      </section>}

      {step === 4 && <section className="screen chat-screen" aria-label={c.chatTitle}>
        <div className="chat-frame">
          <aside>
            <div className="chat-brand"><BrandMark size={22} /><b>MiraShield AI</b></div>
            <div className="chat-new"><Plus size={15} />{c.newChat}</div>
            <div className="chat-nav current"><MessageCircle size={15} />{c.navChat}</div>
            <div className="chat-nav"><Link2 size={15} />{c.navScan}</div>
            <div className="chat-nav"><Lightbulb size={15} />{c.navTips}</div>
            <div className="chat-nav"><History size={15} />{c.navHistory}</div>
            <label className="chat-lang"><Globe2 size={14} /><select aria-label="Choose language" value={lang} onChange={(e) => setLang(e.target.value)}><option value="en">English</option><option value="mm">မြန်မာ</option></select><ChevronDown size={12} /></label>
          </aside>
          <div className="chat-main">
            <header>{c.chatTitle}<Bell size={16} /></header>
            <div className="chat-user"><span>{c.chatYou}</span><small>{c.chatLink}</small></div>
            <time className="chat-stamp">{c.when}</time>
            <div className="chat-risk">
              <div className="chat-risk-title"><span className="chat-mini"><MiraMascot emotion="happy" size={26} /></span><TriangleAlert size={15} />{c.chatRisk}</div>
              <p>{c.chatVerdict}</p>
              <ul>{c.chatPoints.map((point) => <li key={point}>{point}</li>)}</ul>
              <div className="chat-risk-actions"><span>{c.learn}</span><span>{c.report}</span></div>
            </div>
            <time className="chat-stamp chat-stamp-left">{c.when}</time>
            <div className="chat-ask"><span>{c.chatAsk}</span><span className="chat-send" aria-hidden="true"><Send size={14} /></span></div>
          </div>
        </div>
      </section>}

      {step === 5 && <section className="screen lang-panel" aria-labelledby="lang-title">
        <h2 id="lang-title">{c.langTitle}</h2>
        <p className="story-lead">{c.langLead}</p>
        <div className="lang-choices">
          <button type="button" className={lang === 'en' ? 'lang-option selected' : 'lang-option'} onClick={() => setLang('en')}><b>English</b><small>{c.englishNote}</small><i /></button>
          <button type="button" className={lang === 'mm' ? 'lang-option selected' : 'lang-option'} onClick={() => setLang('mm')}><b>မြန်မာ</b><small>{c.myanmarNote}</small><i /></button>
        </div>
      </section>}

      <footer className="step-bar">
        <button type="button" className="landing-button landing-secondary" onClick={() => setStep((n) => Math.max(0, n - 1))} disabled={step === 0}><ArrowLeft size={16} />{c.back}</button>
        <div className="step-dots" aria-label={`Page ${step + 1} of ${LAST + 1}`}>
          {Array.from({ length: LAST + 1 }, (_, i) => <button key={i} type="button" className={i === step ? 'current' : ''} aria-label={`Go to page ${i + 1}`} onClick={() => setStep(i)} />)}
        </div>
        {step < LAST
          ? <button type="button" className="landing-button landing-primary" onClick={() => setStep((n) => n + 1)}>{c.next}<ArrowRight size={16} /></button>
          : <button type="button" className="landing-button landing-primary" onClick={start}>{c.try}<ArrowRight size={16} /></button>}
      </footer>
    </div>
  </main>;
}
