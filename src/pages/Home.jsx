import {useState} from 'react'
import {Link} from 'react-router-dom'
import {useApp} from '../store'
import {Card,Modal,Pic} from '../components/ui'
import {Reveal,Count} from '../components/fx'
import {Promo,Steps,Slider,Faq} from './Sections'
const pos=i=>i<5?{'--r':1,'--c':i+1}:i<8?{'--r':i-3,'--c':5}:i<13?{'--r':5,'--c':13-i}:{'--r':17-i,'--c':1}
export default function Home(){
 const {styles,barbers,t,li}=useApp(),[open,setOpen]=useState(null)
 return <><div className="banner"><div className="pole"/><div><h1 className="big">{t('brand')}</h1><p>{t('story')}</p><Link className="btn pulse" to="/booking">{t('book')}</Link></div><div className="pole"/></div>
 <div className="marquee"><div>{(styles.map(s=>s.n[li]).join(' ✂ ')+' ✂ ').repeat(2)}</div></div>
 <Reveal><h2>{t('kids')}</h2><div className="ring">{styles.slice(0,16).map((s,i)=><Card key={s.id} s={s} i={i} pos={pos(i)} onClick={setOpen}/>)}
  <div className="hero"><Pic src="/img/hero.jpg" label="✂"/><Link className="btn" to="/booking">ЗАПИСАТЬСЯ • YOZILISH • BOOK NOW</Link></div></div></Reveal>
 <Promo/><Steps/>
 <Reveal><h2>{t('why')}</h2><div className="grid wide">{[[2018,'EST.','w1'],[barbers.length,'✂','w2'],[styles.length,'★','w3']].map(([n,i,k])=><div className="card" key={k}><h1>{i} <Count to={n}/></h1><p>{t(k)}</p></div>)}</div></Reveal>
 <Reveal><h2>{t('barbers')}</h2><div className="team">{barbers.map(b=><Link to={'/booking?b='+b.id} className="person" key={b.id}><Pic src={b.img} label={b.n[li][0]}/><b>{b.n[li]}</b><span>★ {b.rate}</span></Link>)}</div></Reveal>
 <Slider/><Faq/><Modal s={open} close={()=>setOpen(null)}/></>
}
