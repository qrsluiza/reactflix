import './FilmeHeader.css'
import { IoAddCircleOutline } from "react-icons/io5";
import { FaPlay } from "react-icons/fa";
import { Link } from 'react-router-dom'

function FilmeHeader({ filme }) {
    return (
        <div className='PaiHeader'>
            <div className='infoFilme'>

                <div className='NomeFilme'>{filme.titulo}</div>

              

                <div className='caracteristicas'>
                <div >{filme.duracao}</div>
                 <div >{filme.ano_lancamento}</div>
                <div>{filme.temporadas}</div>
                    </div>


                <div className='classificacao'>
                    <span className="idade">{filme.faixa_etaria}</span>

                    <div className='sobre'>{filme.genero}</div>
                </div>

             
               
                

                <div className='descricao'>
                    <div className='texto'>
                        {filme.sinopse}
                    </div>

                    <div className="atores-container">{filme.elenco}</div>
                 
                </div>
            </div>
        </div>
    )
}

export default FilmeHeader;
