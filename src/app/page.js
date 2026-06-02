"use client"

import Header from "@/components/Header";
import Cards from "@/components/Cards";
import Link from "next/link";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <>
    <Header/>
      <main>
        <section className="hero">
          <h1>Sabor Inesquecível</h1>
          <p>Descubra a harmonia perfeita entre a culinária clássica e a inovação moderna em cada prato.</p>
          <a href="menu.html" className="btn">Ver Cardápio Completo</a>
        </section>

        <section id="secao-destaques">
          <div className="section-header">
            <h2>Pratos em Destaque</h2>
            <Link href="/menu" className="btn btn-secondary">Ver Todos</Link>
          </div>

          <Cards/>
        </section>
      </main>
      <Footer/>
    </>
  );
}
