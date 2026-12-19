import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useApp,today} from '../store'
import {Reveal,send} from '../components/fx'
import {Pic} from '../components/ui'
import {Faq} from './Sections'
import {CONTACT} from '../config'
export function Prices(){
 const {styles,li,t,money}=useApp()
 return <><h1>{t('price_')}</h1><Reveal>{styles.map(s=><Link className="line" key={s.id} to={'/booking?s='+s.id}><span>{s.n[li]}</span><i/><span>{s.min} {t('min')} · {money(s.price)}</span></Link>)}</Reveal></>
}
export function Gallery(){
 const {styles,li,t}=useApp()
 return <><h1>{t('gallery')}</h1><div className="catalog">{styles.map((s,i)=><figure className="card zoom" style={{animationDelay:i*60+'ms'}} key={s.id}><img className="pic" src={s.img} alt={s.n[li]}/><figcaption>{s.n[li]}</figcaption></figure>)}</div></>
}
export function About(){
 const {t,barbers,li}=useApp()
 return <><h1>{t('about')}</h1><p className="lead">{t('story')}</p>
 <div className="grid wide">{['w1','w2','w3','w4'].map((k,n)=><Reveal key={k} className="card"><h1>{['✂','🧼','🗓','☕'][n]}</h1><b>{t(k)}</b></Reveal>)}</div>
 <h2>{t('tl')}</h2><div className="timeline">{['2018','2020','2022','2024'].map(y=><Reveal key={y} className="tl"><b>{y}</b><span>{t('y'+y)}</span></Reveal>)}</div>
 <h2>{t('barbers')}</h2><div className="team">{barbers.map(b=><Link to={'/booking?b='+b.id} className="person" key={b.id}><Pic src={b.img} label={b.n[li][0]}/><b>{b.n[li]}</b><span>{b.role[li]}</span></Link>)}</div><Faq/></>
}
export function Contacts(){
 const {t,cfg,setMsgs}=useApp(),[name,setName]=useState(''),[text,setText]=useState(''),[res,setRes]=useState('')
 return <form className="form" onSubmit={async e=>{e.preventDefault();const ok=await send(cfg,`💬 ${name}: ${text}`);setMsgs(l=>[{id:Date.now(),name,text,date:today()},...l]);setRes(ok?'ok':'fail');if(ok)setText('')}}><h1>{t('contacts')}</h1><div className="grid wide"><div className="card">📍 {CONTACT.address}</div><div className="card">📞 {CONTACT.phone}</div><div className="card">🕘 {t('hours')}</div></div><input required placeholder={t('name')} value={name} onChange={e=>setName(e.target.value)}/><textarea required rows="5" placeholder={t('msg')} value={text} onChange={e=>setText(e.target.value)}/><button className="btn">{t('send')}</button>{res&&<p>{t(res)}</p>}</form>
}
export function Reviews(){
 const {t,reviews,setReviews,cfg}=useApp(),[f,setF]=useState({name:'',rate:5,text:''})
 const avg=reviews.length?(reviews.reduce((s,r)=>s+r.rate,0)/reviews.length).toFixed(1):'—'
 return <><h1>{t('rev')} ★ {avg}</h1><div className="grid wide">{reviews.map(r=><Reveal key={r.id} className="card"><b>{r.name} {'★'.repeat(r.rate)}</b><p>{r.text}</p></Reveal>)}</div>
 <form className="form" onSubmit={e=>{e.preventDefault();setReviews(l=>[{id:Date.now(),...f,rate:+f.rate},...l]);send(cfg,`⭐ ${f.rate}/5 ${f.name}: ${f.text}`);setF({name:'',rate:5,text:''})}}><h2>{t('leave')}</h2><input required placeholder={t('name')} value={f.name} onChange={e=>setF({...f,name:e.target.value})}/><select aria-label={t('rate')} value={f.rate} onChange={e=>setF({...f,rate:e.target.value})}>{[5,4,3,2,1].map(n=><option key={n}>{n}</option>)}</select><textarea required placeholder={t('text')} value={f.text} onChange={e=>setF({...f,text:e.target.value})}/><button className="btn">{t('send')}</button></form></>
}
