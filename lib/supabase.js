import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hfinwomvlzumoonwqhkl.supabase.co';
const supabaseKey = 'sb_publishable_Vuf6nHyvyQ9I5xm34Gz9HA_FsjQQKDe';

export const supabase = createClient(supabaseUrl, supabaseKey);