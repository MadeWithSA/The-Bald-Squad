# Подключение Supabase
1. Создайте проект на supabase.com.
2. Authentication → Users → Add user: email админа и пароль (от 6 символов; Supabase не принимает «0000»). Затем Authentication → Providers → Email → выключите «Allow new users to sign up».
3. В `supabase/schema.sql` замените `admin@gruppa-lysyh.uz` на email из шага 2 и выполните файл в SQL Editor.
4. Скопируйте `.env.example` в `.env` и впишите Project URL и anon key (Project Settings → API). Затем `npm install` и `npm run dev`.
5. Telegram без раскрытия токена: `supabase functions deploy notify`, затем `supabase secrets set TELEGRAM_BOT_TOKEN=... TELEGRAM_CHAT_ID=...`. После этого токен можно удалить из `src/config.js`.
Без `.env` сайт работает как раньше, данные хранятся в браузере (вход salom / 0000).
