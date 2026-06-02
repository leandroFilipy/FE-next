"use client"


import Header from "@/components/Header";
import VerTodos from "@/components/VerTodos";
import Footer from "@/components/Footer";

export default function VerTodosProdutos(){

    return(
        <>
         <Header/>
           <main>
    <section className="section-header">
      <h2>Nosso Cardápio</h2>
    </section>

    <div id="catalogo-wrapper">
      
      <div className="bloco-grupo-pratos" style={{marginBottom: "3rem"}}>

        <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #333", paddingBottom: "m", marginBottom: "2rem"}}>
          <h2>Entradas <span style={{fontSize: "1rem", color: "#888", fontWeight: "normal"  }}> - 2 itens</span></h2>
          <select className="seletor-ordem" style={{padding: "0.5rem", borderRadius: "4px", border: "1px solid #444", backgroundColor: "#222", color: "#fff"}}>
            <option value="asc">Menor Preço</option>
            <option value="desc">Maior Preço</option>
          </select>
        </div>

        <VerTodos/>

      </div>

    </div>
  </main>
  <Footer/>
        </>
    );
}