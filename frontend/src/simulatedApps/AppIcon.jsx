import { Landmark, Settings } from 'lucide-react';
import mapsPin from '../assets/maps-pin.png';

function GmailMark({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#C5221F" d="M3 12.3V16.2l10 7.5V11.2L9.88 8.55A4.2 4.2 0 0 0 7.5 8H6C4.34 8 3 9.34 3 11v1.3z"/>
      <path fill="#FBBC04" d="M45 12.3V16.2l-10 7.5V11.2l3.12-2.65A4.2 4.2 0 0 1 40.5 8H42c1.66 0 3 1.34 3 3v1.3z"/>
      <path fill="#4285F4" d="M3 16.2l3.61 1.71L13 23.7V40H6a3 3 0 0 1-3-3V16.2z"/>
      <path fill="#34A853" d="M45 16.2l-5 2.75L35 23.7V40h7a3 3 0 0 0 3-3V16.2z"/>
      <path fill="#EA4335" d="M35 11.2 24 19.45 13 11.2 12 17l1 6.7L24 31.95 35 23.7 36 17z"/>
    </svg>
  );
}

export default function AppIcon({ app, size = 40 }) {
  const base = { width: size, height: size, viewBox: '0 0 48 48', 'aria-hidden': true };
  if (app === 'gmail') return <GmailMark size={size} />;
  if (app === 'telegram') return <svg {...base}><circle cx="24" cy="24" r="23" fill="#2aabee"/><path d="M10 23l28-11-5 25-10-8-6 5 1-9 14-9-17 8z" fill="white"/></svg>;
  if (app === 'browser') return <svg {...base}><circle cx="24" cy="24" r="23" fill="#ea4335"/><path d="M24 24h23A23 23 0 0122 47z" fill="#fbbc04"/><path d="M24 24L12 4a23 23 0 0010 43z" fill="#34a853"/><circle cx="24" cy="24" r="11" fill="#4285f4" stroke="white" strokeWidth="3"/></svg>;
  if (app === 'social') return <svg {...base}><defs><linearGradient id="social-icon" x2="1" y2="0"><stop stopColor="#ffb24b"/><stop offset=".5" stopColor="#e83980"/><stop offset="1" stopColor="#8544ca"/></linearGradient></defs><rect width="48" height="48" rx="13" fill="url(#social-icon)"/><rect x="10" y="10" width="28" height="28" rx="8" fill="none" stroke="white" strokeWidth="3"/><circle cx="24" cy="24" r="7" fill="none" stroke="white" strokeWidth="3"/><circle cx="33" cy="15" r="2" fill="white"/></svg>;
  if (app === 'youtube') return <svg {...base}><rect x="1" y="8" width="46" height="32" rx="10" fill="#ff0033"/><path d="M20 16l14 8-14 8z" fill="white"/></svg>;
  if (app === 'maps') return (
    <img
      src={mapsPin}
      alt=""
      width={size}
      height={size}
      draggable={false}
      style={{ display: 'block' }}
    />
  );
  const Icon = app === 'settings' ? Settings : Landmark;
  return <span style={{width:size,height:size,borderRadius:12,background:app==='settings'?'#697586':'#086a4c',display:'inline-flex',alignItems:'center',justifyContent:'center',color:'white'}}><Icon size={size*.64}/></span>;
}
