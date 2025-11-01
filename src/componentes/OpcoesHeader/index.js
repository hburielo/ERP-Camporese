import styled from 'styled-components'
import { Link } from 'react-router-dom'
const textoOpcao = ['Cadastro','CadastroProduto','Cobrança','Produto','Vendas']


const Opcoes = styled.ul`

    display: flex;
    
`
const OpcaoLista = styled.li`

    min-width: 120px;
    font-size: 16px;
    display: flex;
    justify-content: center;
    text-align: center;
    align-items: center;
    height: 100%;
    cursor: pointer;
    padding: 0 5px;
    

`

function OpcoesHeader(){
    return(
    <Opcoes>
          {textoOpcao.map((texto) => ( 
            <Link to = {`${texto.toLowerCase()}`}><OpcaoLista><p><strong>{texto}</strong></p></OpcaoLista></Link>
            
            ))}</Opcoes>

    )
}

export default OpcoesHeader