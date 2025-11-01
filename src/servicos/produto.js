import axios from "axios";

const ProdutoAPI = axios.create({baseURL:"http://localhost:8000"})

async function getProdutos(){
    const response  = await ProdutoAPI.get('/produto')

    return response.data
}


export{
    getProdutos
}