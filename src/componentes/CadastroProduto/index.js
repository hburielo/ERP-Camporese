import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

const AppContainer = styled.div`
    width: 100%;
    min-height: 100vh;
    background-image: linear-gradient(90deg,#002F52 35%,#326589);
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 40px 20px;
`;

const CadastroCard = styled.div`
    background: white;
    border-radius: 12px;
    padding: 30px;
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
    width: 100%;
    max-width: 450px;
    margin: 20px 0;
`;

const BackButton = styled.button`
    background: transparent;
    border: none;
    color: #667eea;
    font-size: 14px;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 6px 0;
    margin-bottom: 10px;
    transition: color 0.3s ease;

    &:hover {
        color: #764ba2;
    }
`;

const Title = styled.h1`
    color: #333;
    text-align: center;
    margin-bottom: 8px;
    font-size: 24px;
    font-weight: 600;
`;

const Subtitle = styled.p`
    color: #666;
    text-align: center;
    margin-bottom: 25px;
    font-size: 14px;
    line-height: 1.4;
`;

const Form = styled.form`
    display: flex;
    flex-direction: column;
    gap: 16px;
`;

const InputGroup = styled.div`
    display: flex;
    flex-direction: column;
    gap: 6px;
`;

const Label = styled.label`
    color: #555;
    font-size: 13px;
    font-weight: 600;
`;

const Input = styled.input`
    padding: 12px;
    border: 2px solid #e1e5e9;
    border-radius: 8px;
    font-size: 14px;
    transition: all 0.3s ease;

    &:focus {
        outline: none;
        border-color: #667eea;
        box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
    }

    &::placeholder {
        color: #999;
        font-size: 13px;
    }
`;

const Select = styled.select`
    padding: 12px;
    border: 2px solid #e1e5e9;
    border-radius: 8px;
    font-size: 14px;
    transition: all 0.3s ease;
    background: white;

    &:focus {
        outline: none;
        border-color: #667eea;
        box-shadow: 0 0 0 2px rgba(102, 126, 234, 0.1);
    }
`;

const Row = styled.div`
    display: flex;
    gap: 12px;

    @media (max-width: 480px) {
        flex-direction: column;
        gap: 16px;
    }
`;

const Button = styled.button`
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    padding: 14px;
    border-radius: 8px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 8px;

    &:hover:not(:disabled) {
        transform: translateY(-1px);
        box-shadow: 0 6px 15px rgba(102, 126, 234, 0.4);
    }

    &:active {
        transform: translateY(0);
    }

    &:disabled {
        background: #ccc;
        cursor: not-allowed;
        transform: none;
        box-shadow: none;
    }
`;

const ErrorMessage = styled.div`
    background: #fee;
    color: #c33;
    padding: 10px;
    border-radius: 6px;
    border: 1px solid #fcc;
    font-size: 13px;
    text-align: center;
    margin-bottom: 15px;
`;

const SuccessMessage = styled.div`
    background: #efe;
    color: #363;
    padding: 10px;
    border-radius: 6px;
    border: 1px solid #cfc;
    font-size: 13px;
    text-align: center;
    margin-bottom: 15px;
`;

const ColorSuggestion = styled.div`
    font-size: 11px;
    color: #666;
    margin-top: 4px;
    font-style: italic;
`;

function CadastroProduto() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nome: '',
        marca: '',
        quantidadeEstoque: '',
        cor: '',
        preco: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    // Marcas pré-definidas (pode ser carregado de uma API)
    const marcas = [
        'Volkswagen',
        'Ford',
        'Hyundai',
        'Porsche',
        'BMW',
        'Mercedes-Benz',
        'Fiat',
        'Toyota',
        'Chevrolet',
        'Outra'
    ];

    // Sugestões de cores comuns
    const coresSugeridas = [
        'Preto', 'Branco', 'Cinza', 'Prata', 'Azul', 'Vermelho', 
        'Verde', 'Amarelo', 'Laranja', 'Roxo', 'Rosa', 'Marrom'
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        if (error) setError('');
    };

   const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validações
    if (!formData.nome || !formData.marca || !formData.quantidadeEstoque || !formData.preco) {
        setError('Preencha todos os campos obrigatórios.');
        setLoading(false);
        return;
    }

    if (formData.quantidadeEstoque < 0) {
        setError('A quantidade em estoque não pode ser negativa.');
        setLoading(false);
        return;
    }

    if (formData.preco <= 0) {
        setError('O preço deve ser maior que zero.');
        setLoading(false);
        return;
    }

    try {
        
        const response = await fetch('http://localhost:3001/cadastroproduto', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                nome: formData.nome,
                marca: formData.marca,
                estoque: parseInt(formData.quantidadeEstoque),
                cor: formData.cor,
                preco: parseFloat(formData.preco)
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Erro ao cadastrar produto');
        }

        const resultado = await response.json();
        
        console.log('Produto cadastrado com sucesso:', resultado);
        setSuccess('Produto cadastrado com sucesso!');
        
        // Limpa o formulário após o sucesso
        setTimeout(() => {
            setFormData({
                nome: '',
                marca: '',
                quantidadeEstoque: '',
                cor: '',
                preco: ''
            });
            setSuccess('');
        }, 2000);
        
    } catch (err) {
        console.error('Erro no cadastro:', err);
        setError(err.message || 'Erro ao cadastrar produto. Tente novamente.');
    } finally {
        setLoading(false);
    }
};

    const handleBack = () => {
        navigate(-1); // Volta para a página anterior
    };

    return (
        <AppContainer>
            <CadastroCard>
                <BackButton onClick={handleBack}>
                    ← Voltar
                </BackButton>

                <Title>Cadastrar Produto</Title>
                <Subtitle>Preencha as informações do novo produto</Subtitle>
                
                {error && <ErrorMessage>{error}</ErrorMessage>}
                {success && <SuccessMessage>{success}</SuccessMessage>}
                
                <Form onSubmit={handleSubmit}>
                    <InputGroup>
                        <Label htmlFor="nome">Nome do Produto *</Label>
                        <Input
                            type="text"
                            id="nome"
                            name="nome"
                            placeholder="Digite o nome do produto"
                            value={formData.nome}
                            onChange={handleInputChange}
                            required
                        />
                    </InputGroup>

                    <InputGroup>
                        <Label htmlFor="marca">Marca *</Label>
                        <Select
                            id="marca"
                            name="marca"
                            value={formData.marca}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="">Selecione uma marca</option>
                            {marcas.map(marca => (
                                <option key={marca} value={marca}>
                                    {marca}
                                </option>
                            ))}
                        </Select>
                    </InputGroup>

                    <Row>
                        <InputGroup style={{flex: 1}}>
                            <Label htmlFor="quantidadeEstoque">Quantidade em Estoque *</Label>
                            <Input
                                type="number"
                                id="quantidadeEstoque"
                                name="quantidadeEstoque"
                                placeholder="0"
                                min="0"
                                value={formData.quantidadeEstoque}
                                onChange={handleInputChange}
                                required
                            />
                        </InputGroup>

                        <InputGroup style={{flex: 1}}>
                            <Label htmlFor="preco">Preço (R$) *</Label>
                            <Input
                                type="number"
                                id="preco"
                                name="preco"
                                placeholder="0.00"
                                step="0.01"
                                min="0.01"
                                value={formData.preco}
                                onChange={handleInputChange}
                                required
                            />
                        </InputGroup>
                    </Row>

                    <InputGroup>
                        <Label htmlFor="cor">Cor</Label>
                        <Input
                            type="text"
                            id="cor"
                            name="cor"
                            placeholder="Ex: Preto, Azul Marinho, Vermelho"
                            value={formData.cor}
                            onChange={handleInputChange}
                        />
                        <ColorSuggestion>
                            Sugestões: {coresSugeridas.join(', ')}
                        </ColorSuggestion>
                    </InputGroup>

                    <Button type="submit" disabled={loading}>
                        {loading ? 'Cadastrando...' : 'Cadastrar Produto'}
                    </Button>
                </Form>
            </CadastroCard>
        </AppContainer>
    );
}

export default CadastroProduto;