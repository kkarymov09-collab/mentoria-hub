// Клиент Supabase — путь апгрейда с localStorage на реальную БД.
//
// Сейчас приложение работает на localStorage (см. src/context/AppContext.tsx),
// чтобы демо запускалось без бэкенда. Чтобы перейти на Supabase:
//   1. Создай проект на supabase.com, выполни supabase/schema.sql
//   2. Заполни .env.local (см. .env.local.example)
//   3. Перепиши методы AppContext на вызовы этого клиента
//
// Клиент создаётся лениво и только если заданы переменные окружения.

import { createClient, SupabaseClient } from '@supabase/supabase-js';

let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (client) return client;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null; // не настроено — работаем на localStorage
  client = createClient(url, key);
  return client;
}

export const isSupabaseEnabled = () =>
  !!process.env.NEXT_PUBLIC_SUPABASE_URL && !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
