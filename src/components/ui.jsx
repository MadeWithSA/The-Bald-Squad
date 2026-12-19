import {useState,useEffect} from 'react'
import {useNavigate,Link} from 'react-router-dom'
import {useApp} from '../store'
export function Pic({src,label}){
 const [bad,setBad]=useState(false)
 useEffect(()=>setBad(false),[src])
 return bad?<div className="pic ph">{label}</div>:<img className="pic" src={src} alt={String(label)} onError={()=>setBad(true)}/>
}
export function Card({s,onClick,i=0,pos}){
 const {li}=useApp()
 return <button className="card" style={{animationDelay:i*45+'ms',...pos}} onClick={()=>onClick(s)}><b className="num">{s.id}</b><Pic src={s.img} label="✂"/><span>{s.n[li]}</span></button>
}
export function Modal({s,close}){
 const {li,t,money}=useApp(),go=useNavigate()
 useEffect(()=>{const f=e=>e.key==='Escape'&&close();addEventListener('keydown',f);return()=>removeEventListener('keydown',f)},[close])
 if(!s)return null
 return <div className="overlay" onClick={close}><div className="modal" role="dialog" onClick={e=>e.stopPropagation()}>
  <button onClick={close} aria-label="close">✕</button><Pic src={s.img} label="✂"/><h2>{s.n[li]}</h2><p>{s.desc[li]}</p><p>{money(s.price)} · {s.min} {t('min')}</p>
  <button className="btn" onClick={()=>go('/booking?s='+s.id)}>{t('choose')}</button></div></div>
}
export function Widget(){
 const {t,widget,auth,list,barbers,revenue,money}=useApp()
 if(!widget)return null
 return <aside className="widget"><b>Admin Dashboard</b>{auth?<>
  <p>{t('records')}: {list.length} | {t('barbers')}: {barbers.length}<br/>{t('revenue')}: {money(revenue)}</p>
  <Link to="/admin?tab=edit">{t('edit')} / Edit Styles</Link><Link to="/admin?tab=bookings">{t('clients')}</Link></>:<Link to="/admin">{t('enter')}</Link>}</aside>
}
