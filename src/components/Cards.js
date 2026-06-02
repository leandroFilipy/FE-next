"use client"
import react from "react";
import {useState, useEffect} from "react"
import Botao from "./Botao";
import Image from "next/image";

export default function Cards() {
    const [produtos, setProdutos] = useState([])
    useEffect(()=> {
    fetch("https://api-restaurante-5iqb.onrender.com/api/produtos")
    .then(res => res.json())
    .then(data => {
        const destaques = data.filter(p => p.destacado === true);
        const seis = destaques.slice(0, 6);
        const menorPraMaior = seis.sort((a, b) => a.preco - b.preco);
        setProdutos(menorPraMaior);
    });
}, []);
    
    return(
        <>
        <div id="destaques-showcase" className="grid">
                {
                produtos.map((produto)=>(
                    <div key={produto.id} className="card" onClick={() => window.location.href = `/detalhes/${produto.id}`}
                     style={{cursor: "pointer"}}>
                    <Image src={produto.imagem} alt="Nome do Produto" className="card-image" width={400} height={300}/>
                    <div className="card-body">
                        <span className="card-category text-muted">{produto.categoria}</span>
                        <h3 className="card-title">{produto.nome}o</h3>
                        <p className="card-desc">{produto.descricao}</p>
                        <div className="card-footer">
                            <span className="price">R$ {produto.preco.toFixed(2).replace(".", ",")}</span>
                             
                             <Botao id={produto.id}/>
                        </div>
                    </div>
                </div>
                ))
                }
        </div>
        </>
    );
}
