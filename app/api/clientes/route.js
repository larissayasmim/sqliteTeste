export const runtime = 'nodejs';

import { supabase } from '@/lib/supabase';

export async function POST(req) {
  const { nome, telefone } = await req.json();

  try {
    const { error } = await supabase
      .from('clientes')
      .insert([{ nome, telefone }]);

    if (error) throw error;

    return new Response(JSON.stringify({ sucesso: true }), {
      status: 200,
    });

  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ erro: err.message }), {
      status: 500,
    });
  }
}