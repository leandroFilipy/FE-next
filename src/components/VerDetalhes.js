import Image from "next/image";

export default async function VerDetalhes({id}) {
    const resposta = await fetch(`https://api-restaurante-5iqb.onrender.com/api/produtos/${id}`)
    const data = await resposta.json()
    console.log(data)
    return(
        <>
        <div id="info-prato-view">
                {
                    
                        <div className="detail-container">
                            <Image src={data.imagem} alt="Nome do Produto" className="detail-image" height={300} width={400}/>
                            <div className="detail-info">
                                <span className="badge">{data.categoria}</span>
                                <h1 style={{marginTop: "1rem", fontSize: "2.5rem"}}>{data.nome}</h1>
                                <p className="detail-price">R$ {data.preco.toFixed(2).replace(".",",")}</p>
                                <p style={{fontSize: "1.1rem", color: "var(--text-muted)", marginBottom: "2rem"}}>
                                    {data.descricao}
                                </p>
                                <p style={{color: "var(--text-muted)", fontSize: "0.9rem"}}>ID: 123</p>
                                <p style={{color: "var(--primary-color)", marginTop: "10px"}}><i className="fas fa-star"></i> Item em Destaque</p>
                            </div>
                        </div>
                    
                }
        </div>
        </>
    );
}