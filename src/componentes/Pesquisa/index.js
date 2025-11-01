import Input from '../Input'
import styled from 'styled-components'
import { useEffect, useState } from 'react'

const PesquisaContainer = styled.section`
    background-image: linear-gradient(90deg, #002F52 35%, #326589 165%);
    color: #FFF;
    text-align: center;
    padding: 85px 0;
    height: auto;
    min-height: 270px;
    width: 100%;
`

const Titulo = styled.h2`
    color: #FFF;
    font-size: 36px;
    text-align: center;
    width: 100%;
    margin-bottom: 20px;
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
        margin: 4px 0;
        font-size: 16px;
    }

    .nome {
        font-weight: bold;
        color: #002F52;
        font-size: 18px;
    }

    .info {
        color: #666;
        font-size: 14px;
    }
`

const ListaResultados = styled.div`
    max-height: 400px;
    overflow-y: auto;
    margin-top: 20px;
`

const CacheIndicator = styled.span`
    display: inline-block;
    margin-left: 10px;
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 12px;
    background-color: ${props => props.fromCache ? '#4CAF50' : '#FF9800'};
    color: white;
    font-weight: bold;
`

function Pesquisa() {
    const [produtosPesquisados, setProdutosPesquisados] = useState([])
    const [carregando, setCarregando] = useState(false)
    const [erro, setErro] = useState('')
    const [textoDigitado, setTextoDigitado] = useState('')
    const [fromCache, setFromCache] = useState(false)

    // Função para buscar produtos na API
    async function buscarProdutosPorNome(nome) {
        try {
            setCarregando(true)
            setErro('')
            
            console.log(' Buscando produtos por:', nome)
            
            const response = await fetch(`http://localhost:3001/produto?nome=${nome}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                }
            })

            console.log(' Status da resposta:', response.status)

            if (!response.ok) {
                throw new Error(`Erro na busca: ${response.status}`)
            }

            const data = await response.json()
            console.log(' Produtos encontrados:', data.data)
            
            // Verifica se veio do cache
            setFromCache(data.fromCache || false)
            
            const produtos = Array.isArray(data.data) ? data.data : [data.data]
            setProdutosPesquisados(produtos)  

        } catch (error) {
            console.error(' Erro na busca:', error)
            setErro('Erro ao buscar produtos. Tente novamente.')
            setProdutosPesquisados([])
            setFromCache(false)
        } finally {
            setCarregando(false)
        }
    }

    // Hook useEffect com debounce
    useEffect(() => {
        // Se o campo estiver vazio, limpa os resultados
        if (textoDigitado.trim() === "") {
            setProdutosPesquisados([])
            setErro('')
            setFromCache(false)
            return
        }

        // Só busca se tiver 2 ou mais caracteres
        if (textoDigitado.trim().length < 2) {
            return
        }

        // Debounce: aguarda 500ms após parar de digitar
        console.log(' Aguardando usuário parar de digitar...')
        const timeoutId = setTimeout(() => {
            console.log(' Executando busca após debounce')
            buscarProdutosPorNome(textoDigitado.trim())
        }, 500) // 500ms de espera

        // Cleanup: cancela o timeout anterior se o usuário continuar digitando
        return () => {
            console.log(' Cancelando busca anterior')
            clearTimeout(timeoutId)
        }
    }, [textoDigitado]) // Executa sempre que textoDigitado mudar

    function handlePesquisa(evento) {
        setTextoDigitado(evento.target.value)
    }

    return (
        <PesquisaContainer>
            <Titulo>Buscador de Itens</Titulo>
            <Input
                placeholder="Digite o nome do item (mín. 2 caracteres)"
                onChange={handlePesquisa}
                value={textoDigitado}
                disabled={carregando}
            />

            {carregando && <p style={{color: '#FFF'}}>🔄 Buscando produtos...</p>}
            
            {erro && (
                <p style={{color: '#FF6B6B', marginTop: '10px'}}>
                     {erro}
                </p>
            )}

            <ListaResultados>
                {produtosPesquisados.map(produto => (
                    <Resultado key={produto.nome}>
                        <p className="nome">{produto.nome}</p>
                        <p className="info">Marca: {produto.marca}</p>
                        <p className="info">Estoque: {produto.estoque}</p>
                        <p className="info">Cor: {produto.cor || 'Não informada'}</p>
                        <p className="info">Preço: R$ {produto.preco?.toFixed(2) || '0,00'}</p>
                    </Resultado>
                ))}
            </ListaResultados>

            {!carregando && !erro && produtosPesquisados.length === 0 && textoDigitado.trim() !== '' && (
                <p style={{color: '#FFF', marginTop: '20px'}}>
                     Nenhum produto encontrado
                </p>
            )}

            {!carregando && !erro && textoDigitado.trim() === '' && (
                <p style={{color: '#FFF', marginTop: '20px'}}>
                     Digite o nome de um produto para buscar
                </p>
            )}

            {!carregando && !erro && produtosPesquisados.length > 0 && (
                <p style={{color: '#FFF', marginTop: '10px', fontSize: '14px'}}>
                     {produtosPesquisados.length} produto(s) encontrado(s)
                    {fromCache && <CacheIndicator fromCache={true}> CACHE</CacheIndicator>}
                    {!fromCache && <CacheIndicator fromCache={false}> BANCO</CacheIndicator>}
                </p>
            )}
        </PesquisaContainer>
    )
}

export default Pesquisa