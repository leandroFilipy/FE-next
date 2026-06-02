"use client"

export default function Botao({id}){

    return(
        <>
        <button className="btn btn-secondary" 
                            onClick={(event)=>
                              window.location.href=`/detalhes/${id}`}>
                                Ver Mais
                            </button>
        </>
    );
}