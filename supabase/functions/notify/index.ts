// Отправка в Telegram с сервера: токен бота хранится в секретах Supabase, а не в коде сайта
const cors={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type'}
Deno.serve(async req=>{
  if(req.method==='OPTIONS')return new Response('ok',{headers:cors})
  const {text}=await req.json()
  const r=await fetch(`https://api.telegram.org/bot${Deno.env.get('TELEGRAM_BOT_TOKEN')}/sendMessage`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({chat_id:Deno.env.get('TELEGRAM_CHAT_ID'),text:String(text).slice(0,1000)})})
  return new Response(JSON.stringify({ok:r.ok}),{status:r.ok?200:502,headers:{...cors,'Content-Type':'application/json'}})
})
