import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useApp} from '../store'
import {Pic} from '../components/ui'
import {Reveal} from '../components/fx'
export default function Barbers(){
 const {barbers,li,t,money}=useApp(),[f,setF]=useState('all')
 const res=barbers.filter(b=>f!=='freeNow'||b.status==='free').sort((a,b)=>f==='byPrice'?a.price-b.price:f==='byExp'?b.years-a.years:a.id-b.id)
 return <><h1>{t('barbers')}</h1><div className="row center">{['all','freeNow','byPrice','byExp'].map(k=><button key={k} className={f===k?'on':''} onClick={()=>setF(k)}>{t(k)}</button>)}</div>
 {res.map((b,i)=><Reveal key={b.id} className={'pro'+(i%2?' flip':'')}>
  <div className="shot"><Pic src={b.img} label={b.n[li][0]}/><i>{String(b.id).padStart(2,'0')}</i></div>
  <div className="info"><em className={b.status}>● {t(b.status)}</em><h2>{b.n[li]}</h2><p className="role">{b.role[li]}</p>
   <div className="facts"><span><b>{b.years}</b>{t('years')}</span><span><b>★ {b.rate}</b></span><span><b>{money(b.price)}</b></span></div>
   <p>{b.spec}</p><p>{t('today')}: {b.status==='off'?'—':b.hours}</p><Link className="btn" to={'/booking?b='+b.id}>{t('book')}</Link></div></Reveal>)}</>
}
