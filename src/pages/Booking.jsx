import {useState,useEffect} from 'react'
import {send} from '../components/fx'
import {useSearchParams} from 'react-router-dom'
import {useApp,today} from '../store'
import {Pic} from '../components/ui'
import {PROMOS} from '../config'
export default function Booking(){
 const {styles,barbers,list,setList,cfg,li,t,money,promos,addBooking,slots:bookedSlots,refreshSlots}=useApp(),[p]=useSearchParams()
 const init={s:+p.get('s')||0,b:+p.get('b')||0,date:today(),time:'',name:'',phone:'+998',pay:'cash',promo:''}
 const [f,setF]=useState(init),[err,setErr]=useState(''),[ticket,setTicket]=useState(null),[busy,setBusy]=useState(false)
 const set=(k,v)=>setF(o=>({...o,[k]:v,...(k==='b'||k==='date'?{time:''}:{})}))
 useEffect(()=>{refreshSlots()},[])
 const services=[...styles,{id:17,n:['Королевское бритьё','Qirollik soqol olish','Royal shave'],price:100000}]
 const s=services.find(x=>x.id===f.s),b=barbers.find(x=>x.id===f.b)
 const off=x=>x.status==='off'&&f.date===today()
 const taken=time=>list.some(x=>x.barber===f.b&&x.date===f.date&&x.time===time&&x.status!=='cancel')||bookedSlots.some(x=>String(x.barber)===String(f.b)&&x.date===f.date&&x.time===time)
 const now=new Date().toTimeString().slice(0,5)
 let slots=[]
 if(b&&!off(b)){const [a,z]=b.hours.split('–').map(h=>parseInt(h));for(let h=a;h<z;h++){const v=String(h).padStart(2,'0')+':00';if(!taken(v)&&(f.date>today()||v>now))slots.push(v)}}
 const total=s?Math.round(s.price*(1-(promos[f.promo.trim().toUpperCase()]||0)/100)):0
 async function submit(){
  const phone=f.phone.replace(/[\s()-]/g,'')
  if(!s||!b||off(b)||!f.time||!f.name.trim()||!/^\+998\d{9}$/.test(phone))return setErr(t('fill'))
  if(taken(f.time))return setErr(t('taken'))
  setErr('');setBusy(true)
  const r={id:'GL-'+Date.now().toString().slice(-6),style:s.id,service:s.n[0],barber:b.id,barberName:b.n[0],date:f.date,time:f.time,name:f.name.trim(),phone,pay:f.pay,total,status:'wait'}
  const st=await addBooking(r)
  if(st!=='ok'){setBusy(false);return setErr(t(st==='dup'?'taken':'fail'))}
  const ok=await send(cfg,`✂️ ${r.id}\n${r.service} — ${r.barberName}\n${r.date} ${r.time}\n${r.name}, ${r.phone}\n${r.pay}: ${r.total} сум`)
  setBusy(false);setTicket({...r,ok})
 }
 if(ticket)return <div className="ticket"><h1>{t('ticket')}</h1><h2>{ticket.id}</h2><p>{s?.n[li]} · {b?.n[li]}<br/>{ticket.date} {ticket.time}<br/>{money(ticket.total)}</p><p>{t(ticket.ok?'sent':'notSent')}</p><button className="btn" onClick={()=>{setTicket(null);setF(init)}}>{t('again')}</button></div>
 return <div className="form"><h1>{t('book')}</h1>
  <h3>1. {t('service')}</h3><select value={f.s} onChange={e=>set('s',+e.target.value)}><option value="0">—</option>{services.map(x=><option key={x.id} value={x.id}>{x.n[li]} — {money(x.price)}</option>)}</select>
  <h3>2. {t('master')}</h3><div className="grid">{barbers.map(x=><button key={x.id} disabled={off(x)} className={'card'+(f.b===x.id?' on':'')} onClick={()=>set('b',x.id)}><Pic src={x.img} label={x.n[li][0]}/><span>{x.n[li]}</span><em className={x.status}>{t(x.status)}</em></button>)}</div>
  <h3>3. {t('when')}</h3><input type="date" min={today()} value={f.date} onChange={e=>set('date',e.target.value)}/><div className="row">{slots.map(v=><button key={v} className={f.time===v?'on':''} onClick={()=>set('time',v)}>{v}</button>)}</div>
  <h3>4. {t('you')}</h3><input placeholder={t('name')} value={f.name} onChange={e=>set('name',e.target.value)}/><input type="tel" aria-label={t('phone')} value={f.phone} onChange={e=>set('phone',e.target.value)}/>
  <h3>5. {t('pay')}</h3><div className="row">{['cash','card','Click','Payme'].map(k=><button key={k} className={f.pay===k?'on':''} onClick={()=>set('pay',k)}>{t(k)}</button>)}</div>
  <h3>6. {t('promo')}</h3><input value={f.promo} onChange={e=>set('promo',e.target.value)} placeholder="LYSYE10"/>
  <h2>{t('total')}: {money(total)}</h2>{err&&<p role="alert">{err}</p>}<button className="btn" disabled={busy} onClick={submit}>{t('book')}</button></div>
}
