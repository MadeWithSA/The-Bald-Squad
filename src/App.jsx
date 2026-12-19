import {useState,useEffect,useCallback} from 'react'
import {flushSync} from 'react-dom'
import {Routes,Route,NavLink,Link,useLocation} from 'react-router-dom'
import {useApp} from './store'
import {CONTACT} from './config'
import {Widget} from './components/ui'
import Home from './pages/Home'
import Styles from './pages/Styles'
import Barbers from './pages/Barbers'
import Booking from './pages/Booking'
import {Prices,Gallery,About,Contacts,Reviews} from './pages/More'
import Preloader from './components/Preloader'
import logo from './assets/logo.png'
import Admin from './pages/Admin'
export default function App(){
 const {t,li,setLi,theme,setTheme,widget,setWidget}=useApp(),{pathname}=useLocation()
 useEffect(()=>{document.querySelectorAll('main,header nav,footer').forEach(e=>{e.classList.remove('lf');void e.offsetWidth;e.classList.add('lf')})},[li])
 const [loading,setLoading]=useState(true),done=useCallback(()=>setLoading(false),[])
 const flip=e=>{const next=theme==='dark'?'light':'dark',r=document.documentElement,apply=()=>{r.dataset.theme=next;setTheme(next)}
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){r.classList.add('tt');apply();setTimeout(()=>r.classList.remove('tt'),900);return}
  const b=e.currentTarget.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))
  document.startViewTransition(()=>flushSync(apply)).ready.then(()=>r.animate({clipPath:[`circle(0 at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:900,easing:'ease-in-out',pseudoElement:'::view-transition-new(root)'}))}
 const nav=(to,k)=><NavLink to={to} end={to==='/'}>{t(k)}</NavLink>
 return <>{loading&&<Preloader onFinish={done}/>}
 <header><nav>{nav('/','home')}{nav('/styles','styles')}{nav('/barbers','barbers')}{nav('/booking','book')}<a className="tel" href={'tel:'+CONTACT.phone.replace(/\s/g,'')}>📞 {CONTACT.phone}</a></nav>
  <Link to="/" className="logo-img"><img src={logo} alt={t('brand')}/></Link>
  <nav>{nav('/prices','price_')}{nav('/gallery','gallery')}{nav('/about','about')}{nav('/contacts','contacts')}
   <span className="tools"><span className="langs">{['RU','UZ','EN'].map((l,i)=><button key={l} className={i===li?'on':''} onClick={()=>setLi(i)}>{l}</button>)}</span>
   <button key={theme} className="spin" onClick={flip} aria-label="theme">{theme==='dark'?'☀':'☾'}</button></span></nav></header>
 <Widget/>
 <main key={pathname} className="page"><Routes><Route path="/" element={<Home/>}/><Route path="/styles" element={<Styles/>}/><Route path="/barbers" element={<Barbers/>}/><Route path="/booking" element={<Booking/>}/><Route path="/prices" element={<Prices/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/about" element={<About/>}/><Route path="/contacts" element={<Contacts/>}/><Route path="/reviews" element={<Reviews/>}/><Route path="/admin" element={<Admin/>}/><Route path="*" element={<Home/>}/></Routes></main>
 <footer><Link to="/reviews">★★★★★ 4.9 · 320 {t('reviews')}</Link><Link className="btn" to="/booking">ЗАПИСАТЬСЯ • YOZILISH • BOOK NOW</Link>
  <div className="flinks">{nav('/prices','price_')}{nav('/gallery','gallery')}{nav('/about','about')}{nav('/contacts','contacts')}{nav('/reviews','rev')}</div>
  <div className="flinks"><a href="https://instagram.com">Instagram</a><a href="https://t.me">Telegram</a><a href="tel:+998900000000">+998 90 000 00 00</a></div>
  <div className="flinks"><NavLink to="/admin">🔒 {t('admin')}</NavLink><label><input type="checkbox" checked={widget} onChange={e=>setWidget(e.target.checked)}/> Admin Dashboard</label></div></footer>
 <div className="bottom">{nav('/','home')}{nav('/styles','styles')}{nav('/booking','book')}{nav('/barbers','barbers')}</div></>
}
