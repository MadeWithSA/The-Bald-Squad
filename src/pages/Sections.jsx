import {useState,useEffect} from 'react'
import {useApp} from '../store'
import {Reveal} from '../components/fx'
const left=()=>{const n=new Date(),e=new Date(n);e.setHours(24,0,0,0);return Math.floor((e-n)/1000)}
export function Promo(){
 const {t}=useApp(),[s,set]=useState(left())
 useEffect(()=>{const id=setInterval(()=>set(left()),1000);return()=>clearInterval(id)},[])
 return <div className="promo"><h2>🏷 {t('promo_t')}</h2><p>{t('promo_end')}</p><div className="clock">{[s/3600|0,(s/60|0)%60,s%60].map((n,i)=><b key={i}>{String(n).padStart(2,'0')}</b>)}</div></div>
}
export function Steps(){
 const {t}=useApp()
 return <Reveal><h2>{t('howT')}</h2><div className="grid wide">{[['✂','s1'],['💈','s2'],['🗓','s3'],['😎','s4']].map(([i,k],n)=><div className="card step" key={k} style={{animationDelay:n*120+'ms'}}><h1>{i}</h1><b>{n+1}. {t(k)}</b></div>)}</div></Reveal>
}
export function Slider(){
 const {reviews,t}=useApp(),[i,set]=useState(0)
 useEffect(()=>{const id=setInterval(()=>set(x=>x+1),4000);return()=>clearInterval(id)},[])
 if(!reviews.length)return null
 const r=reviews[i%reviews.length]
 return <Reveal><h2>{t('rev')}</h2><div className="quote" key={i}><p>“{r.text}”</p><b>{r.name} {'★'.repeat(r.rate)}</b></div></Reveal>
}
export function Faq(){
 const {t}=useApp()
 return <Reveal><h2>{t('faq')}</h2>{[1,2,3].map(n=><details className="faq" key={n}><summary>{t('q'+n)}</summary><p>{t('a'+n)}</p></details>)}</Reveal>
}
