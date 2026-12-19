import {useState} from 'react'
import {useApp} from '../store'
import {Card,Modal} from '../components/ui'
export default function Styles(){
 const {styles,t}=useApp(),[f,setF]=useState('all'),[q,setQ]=useState(''),[open,setOpen]=useState(null)
 const res=styles.filter(s=>(f==='all'||(f==='fade'?s.fade:s.type===f))&&s.n.join(' ').toLowerCase().includes(q.toLowerCase()))
 return <><h1>{t('styles')}</h1><div className="row center">{['all','short','medium','curly','classic','fade'].map(k=><button key={k} className={f===k?'on':''} onClick={()=>setF(k)}>{t(k)}</button>)}<input placeholder={t('search')} value={q} onChange={e=>setQ(e.target.value)}/></div>
 <div className="catalog">{res.map((s,i)=><Card key={s.id} s={s} i={i} onClick={setOpen}/>)}</div>{!res.length&&<p>{t('empty')}</p>}<Modal s={open} close={()=>setOpen(null)}/></>
}
