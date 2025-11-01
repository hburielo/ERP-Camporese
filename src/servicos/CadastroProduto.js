import axios from "axios";

const CadastroProdutoAPI = axios.create({baseURL:"http://localhost:8000"});

async function insereProduto() {
    const response = await CadastroProdutoAPI.get('/cadastroproduto')
    
    return response.data
}

export{
    insereProduto
}