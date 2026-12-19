import {supabase} from '../supabase'
import {useEffect,useRef,useState} from 'react'
export function Reveal({children,className=''}){
 const r=useRef(),[on,setOn]=useState(false)
 useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){setOn(true);o.disconnect()}});o.observe(r.current);return()=>o.disconnect()},[])
 return <section ref={r} className={'reveal '+(on?'show ':'')+className}>{children}</section>
}
export function Count({to}){
 const [n,set]=useState(0)
 useEffect(()=>{let i=0;const id=setInterval(()=>{i++;set(Math.round(to*i/30));if(i>=30)clearInterval(id)},35);return()=>clearInterval(id)},[to])
 return <>{n.toLocaleString('ru-RU')}</>
}
export async function send(cfg,text){
 if(supabase){try{const {error}=await supabase.functions.invoke('notify',{body:{text}});if(!error)return true}catch{}}
 if(!cfg.token)return false
 try{return(await fetch(`https://api.telegram.org/bot${cfg.token}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:cfg.chat,text})})).ok}catch{return false}
}
