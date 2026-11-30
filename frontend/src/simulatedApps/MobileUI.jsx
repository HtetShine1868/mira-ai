import { ArrowLeft, MoreVertical } from 'lucide-react';
import './MobileApps.css';
export function IconButton({ icon: Icon, label, onClick, active, ...props }) {
  return <button type="button" className={`ma-icon ${active ? 'ma-active' : ''}`} aria-label={label} onClick={onClick} {...props}><Icon size={22} strokeWidth={1.8}/></button>;
}
export function Avatar({ children, color='#557ca3', size=42 }) {
  return <span className="ma-avatar" style={{background:color,width:size,height:size}}>{children}</span>;
}
export function TopBar({ title, subtitle, onBack, children, dark=false }) {
  return <header className={`ma-top ${dark?'ma-top-dark':''}`}>{onBack && <IconButton icon={ArrowLeft} label="Back" onClick={onBack}/>}<div className="ma-top-title"><strong>{title}</strong>{subtitle&&<small>{subtitle}</small>}</div>{children || <IconButton icon={MoreVertical} label="More options"/>}</header>;
}
export function BottomNav({ items, value, onChange }) {
  return <nav className="ma-bottom" aria-label="App navigation">{items.map(({id,label,icon:Icon})=><button key={id} type="button" className={value===id?'selected':''} onClick={()=>onChange(id)} aria-current={value===id?'page':undefined}><span><Icon size={22}/></span><small>{label}</small></button>)}</nav>;
}
