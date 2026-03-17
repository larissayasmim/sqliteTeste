'use client'

import { useState } from "react";
import styles from "./StylesFormulario.module.css";



export function Formulario (){

  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');

  async function enviar(e: { preventDefault: () => void; }){
    e.preventDefault(); //previnir recarregamento da pagina

    //verifica se nome recebeu valor, se estiver vazio, emite alerta e para todo o processo.
    if(!nome || !telefone) {
      alert('Preencha nome e/ou telefone!')
      return;
    }

    await fetch('/api/clientes', {
      method: 'POST',
      headers:{
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({nome, telefone}),
    });

    alert('Salvo com sucesso!');
    setNome('');
    setTelefone('');
  }
  // console.log(nome, telefone);


  return(
    <div>
      <h2 className={styles.titleForm}>Formulário</h2>
      <form onSubmit={enviar}>
        <div className={styles.divForm}>
          <label htmlFor="">Nome</label>
          <input type="text" name="nome" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome" className={styles.inputForm}/>
          
          <label htmlFor="">Telefone</label>
          <input type="text" name="telefone" placeholder="(xx) x xxxx-xxxx"  value={telefone} onChange={(e) => setTelefone(e.target.value)} className={styles.inputForm}/>
          
          
          <button type="submit" className={styles.btnForm}>Enviar</button>
        </div>
      </form>
    </div>
  )
}