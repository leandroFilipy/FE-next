

import Header from "@/components/Header";
import Image from "next/image";
import VerDetalhes from "@/components/VerDetalhes";
import Footer from "@/components/Footer";

export default async function Detalhes({params}){
    const { id } = await params;
    return(
        <>
            <Header/>
        
            <main>
                <VerDetalhes id={id}/>

                <div style={{marginTop: "2rem", marginBottom: "2rem"}}>
                <a href="menu.html" className="btn btn-secondary"><i className="fas fa-arrow-left"></i> Voltar ao Cardápio</a>
                </div>

            
                <section id="sugestoes-sec" style={{marginTop: "4rem"}}>
                <h2 style={{marginBottom: "1.5rem", fontSize: "2rem"}}>Mais produtos desta categoria</h2>
                <div id="sugestoes-grid" className="grid">
                    
                    <div className="card">
                    <Image src="https://placehold.co/300x200?text=Sem+Imagem" alt="Nome do Produto" className="card-image" width={400} height={300}/>
                    <div className="card-body">
                        <span className="card-category text-muted">Categoria Atual</span>
                        <h3 className="card-title">Nome do Produto Sugerido Mocado</h3>
                        <p className="card-desc">Descrição breve do produto aparecerá aqui...</p>
                        <div className="card-footer">
                        <span className="price">R$ 0,00</span>
                        
                        </div>
                    </div>
                    </div>
                </div>
                </section>

            </main>
            <Footer/>
        </>
    );
}