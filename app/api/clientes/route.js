export const runtime = 'nodejs';

import db from '@/lib/db';

export async function POST(req) {

  const { nome, telefone } = await req.json();
  console.log("Recebido:", nome, telefone);

  try {
    db.prepare(
      `INSERT INTO clientes (nome, telefone) VALUES (?, ?)`
    ).run(nome, telefone);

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