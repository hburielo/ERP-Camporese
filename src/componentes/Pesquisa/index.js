import Input from  '../Input'
import styled from 'styled-components'
import { useEffect, useState } from 'react'
import { getProdutos } from '../../servicos/produto'



const PesquisaContainer = styled.section`

background-image: linear-gradient(90deg, #002F52 35%, #326589 165%);
color: #FFF;
text-align: center;
padding: 85px 0;
height: 270px;
width: 100%;

`

const Titulo = styled.h2`

color: #FFF;
font-size: 36px;
text-align: center;
width: 100%;

`
const Resultado = styled.div`
   display: flex;
  flex-direction: column; 
  align-items: flex-start;
  justify-content: center;
  background-color: #fff;
  color: #333;
  padding: 15px 20px;
  margin: 10px auto;
  border-radius: 12px;
  width: 300px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  transition: transform 0.2s ease;

  &:hover {
    transform: scale(1.02);
    cursor: pointer;
  }

  p {
    margin: 4px 0;  /* espaçamento entre as linhas */
    font-size: 16px;
  }

  p:first-child {
    font-weight: bold;
    color: #002F52;
  }

`

function Pesquisa(){

    const [produtosPesquisados, setProdutosPesquisados] = useState([])
    const [produtos, setProduto] = useState([])

    useEffect(() => {
        fetchProdutos()
    }, [])

    async function fetchProdutos(){
        try{
        const produtosAPI = await getProdutos()
        setProduto(produtosAPI)
        }catch(error){
            console.log("Erro ao buscar produtos:", error)
        }
    }

    function handlePesquisa(evento){
       const textoDigitado = evento.target.value.toLowerCase()

    if (textoDigitado.trim() === "") {
        setProdutosPesquisados([]) // limpa a lista se não tiver nada digitado
        return
    }

    const resultadoPesquisa = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(textoDigitado)
    )
    setProdutosPesquisados(resultadoPesquisa)
    
    }

    return(
        <PesquisaContainer>
            <Titulo>Buscador de Itens</Titulo>
            <Input
                placeholder="Digite o nome do item"
                onChange={handlePesquisa}
            />

            {produtosPesquisados.map( produto => (
                <Resultado >
                    <p>Produto: {produto.nome}</p>
                    <br></br>
                    <p>Estoque: {produto.estoque}</p>
                </Resultado>

            ))}
           
        </PesquisaContainer>


    )
}

export default Pesquisa