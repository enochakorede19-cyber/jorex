export const CONFIG = {
  appName: 'Jorex',
  partnerGroupUrl: import.meta.env.VITE_PARTNER_GROUP_URL || 'https://chat.whatsapp.com/',
  koraPublicKey: import.meta.env.VITE_KORA_PUBLIC_KEY || '',
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL || '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY || '',
  currency: '₦',
}
