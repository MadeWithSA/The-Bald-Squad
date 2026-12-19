import {createContext,useContext,useEffect,useRef,useState,useCallback} from 'react'
import H from './data/hairstyles'
import B from './data/barbers'
import T from './data/translations'
import {TELEGRAM_BOT_TOKEN,TELEGRAM_CHAT_ID} from './config'
import {supabase} from './supabase'
const C=createContext()
export const useApp=()=>useContext(C)
export const today=()=>new Date().toLocaleDateString('sv')
const read=(k,init)=>{try{return JSON.parse(localStorage.getItem('gl2_'+k))??init}catch{return init}}
function useLS(k,init){
 const [v,set]=useState(()=>read(k,init))
 useEffect(()=>{try{localStorage.setItem('gl2_'+k,JSON.stringify(v))}catch{}},[k,v])
 return [v,set]
}
async function push(table,a,b){
 const am=new Map(a.map(x=>[String(x.id),JSON.stringify(x)])),bk=new Set(b.map(x=>String(x.id)))
 for(const x of b){const k=String(x.id),s=JSON.stringify(x)
  if(!am.has(k))await supabase.from(table).insert({id:k,data:x})
  else if(am.get(k)!==s)await supabase.from(table).upsert({id:k,data:x})}
 for(const k of am.keys())if(!bk.has(k))await supabase.from(table).delete().eq('id',k)
}
// Как useState, но с синхронизацией в таблицу Supabase (если подключена) и кэшем в localStorage
function useSync(key,table,init,{enabled=true,cache=true}={}){
 const [v,setV]=useState(()=>cache?read(key,init):init),vr=useRef(v);vr.current=v
 useEffect(()=>{if(cache)try{localStorage.setItem('gl2_'+key,JSON.stringify(v))}catch{}},[key,v,cache])
 const load=useCallback(async()=>{
  const {data,error}=await supabase.from(table).select('id,data').order('created_at',{ascending:false})
  if(error||!data)return
  const m=new Map(data.map(r=>[String(r.id),r.data]))
  setV([...init.map(d=>m.get(String(d.id))??d),...data.filter(r=>!init.some(d=>String(d.id)===String(r.id))).map(r=>r.data)])
 },[table])
 useEffect(()=>{
  if(!supabase||!enabled)return
  load()
  const ch=supabase.channel('rt-'+table+key).on('postgres_changes',{event:'*',schema:'public',table},load).subscribe()
  return()=>{supabase.removeChannel(ch)}
 },[enabled,load])
 const set=fn=>{const a=vr.current,b=typeof fn==='function'?fn(a):fn;vr.current=b;setV(b);if(supabase)push(table,a,b)}
 return [v,set]
}
const seed=[{id:1,name:'Азиз',rate:5,text:'Сыну сделали отличный фейд, спасибо!'},{id:2,name:'Dilshod',rate:5,text:'Zo‘r joy, ustalar tajribali.'},{id:3,name:'Alex',rate:4,text:'Great atmosphere and a clean cut.'}]
export function Provider({children}){
 const [auth,setAuth]=useState(false),[slots,setSlots]=useState([])
 const [li,setLi]=useLS('lang',0),[theme,setTheme]=useLS('theme','dark'),[cfg,setCfg]=useLS('cfg',{token:TELEGRAM_BOT_TOKEN,chat:TELEGRAM_CHAT_ID,password:'0000'}),[widget,setWidget]=useLS('widget',false)
 const [styles,setStyles]=useSync('styles2','styles',H),[barbersRaw,setBarbers]=useSync('barbers4','barbers',B)
 const [reviews,setReviews]=useSync('reviews','reviews',supabase?[]:seed),[promoList,setPromoList]=useSync('promoList','promos',supabase?[]:[{id:'LYSYE10',pct:10}])
 const [list,setList]=useSync('bookings','bookings',[],{enabled:auth,cache:!supabase}),[msgs,setMsgs]=useSync('msgs','msgs',[],{enabled:auth,cache:!supabase})
 useEffect(()=>{document.documentElement.dataset.theme=theme},[theme])
 useEffect(()=>{
  if(!supabase)return
  supabase.auth.getSession().then(({data})=>setAuth(!!data.session))
  const {data:s}=supabase.auth.onAuthStateChange((_,ses)=>setAuth(!!ses))
  return()=>s.subscription.unsubscribe()
 },[])
 const refreshSlots=useCallback(async()=>{if(!supabase)return;const {data}=await supabase.rpc('booked_slots');if(data)setSlots(data)},[])
 useEffect(()=>{refreshSlots()},[refreshSlots])
 const addBooking=async r=>{
  if(!supabase){setList(l=>[r,...l]);return 'ok'}
  const {error}=await supabase.from('bookings').insert({id:r.id,data:r})
  refreshSlots()
  return error?(error.code==='23505'?'dup':'err'):'ok'
 }
 const promos=Object.fromEntries(promoList.map(p=>[p.id,p.pct])),setPromos=o=>setPromoList(Object.entries(o).map(([id,pct])=>({id,pct})))
 const barbers=barbersRaw.map(b=>({...b,img:B.find(x=>x.id===b.id)?.img}))
 const t=k=>T[k]?.[li]??k
 const money=n=>n.toLocaleString('ru-RU')+' '+t('sum')
 const revenue=list.filter(x=>x.status==='done').reduce((s,x)=>s+x.total,0)
 return <C.Provider value={{promos,setPromos,reviews,setReviews,msgs,setMsgs,li,setLi,theme,setTheme,styles,setStyles,barbers,setBarbers,list,setList,cfg,setCfg,widget,setWidget,auth,setAuth,t,money,revenue,slots,refreshSlots,addBooking}}>{children}</C.Provider>
}
