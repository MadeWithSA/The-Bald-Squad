import {createClient} from '@supabase/supabase-js'
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_ANON_KEY
// Без ключей сайт работает как раньше: данные хранятся в браузере (localStorage)
export const supabase=url&&key?createClient(url,key):null
