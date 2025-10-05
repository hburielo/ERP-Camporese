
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
    max-width: 420px;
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

const Row = styled.div`
    display: flex;
    gap: 12px;

    @media (max-width: 480px) {
        flex-direction: column;
        gap: 16px;
    }
`;

const CheckboxGroup = styled.div`
    display: flex;
    align-items: flex-start;
    gap: 10px;
    margin: 8px 0;
`;

const Checkbox = styled.input`
    margin-top: 3px;
    transform: scale(1.1);
`;

const CheckboxLabel = styled.label`
    color: #555;
    font-size: 13px;
    line-height: 1.4;

    a {
        color: #667eea;
        text-decoration: none;
        font-weight: 600;

        &:hover {
            text-decoration: underline;
        }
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

const LoginLink = styled.div`
    text-align: center;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid #e1e5e9;
`;

const LoginText = styled.p`
    color: #666;
    margin-bottom: 12px;
    font-size: 13px;
`;

const LoginButton = styled.button`
    background: transparent;
    color: #667eea;
    border: 2px solid #667eea;
    padding: 10px 20px;
    border-radius: 6px;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    width: 100%;

    &:hover {
        background: #667eea;
        color: white;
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

const PasswordRequirements = styled.div`
    background: #f8f9fa;
    padding: 10px;
    border-radius: 6px;
    border-left: 3px solid #667eea;
    font-size: 11px;
    color: #666;
    margin-top: 4px;

    ul {
        margin: 4px 0;
        padding-left: 16px;
    }

    li {
        list-style: disc;
        margin: 1px 0;
        line-height: 1.3;
    }
`;


function Cadastro() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nome: '',
        sobrenome: '',
        email: '',
        telefone: '',
        senha: '',
        confirmarSenha: ''
    });
    const [aceitaTermos, setAceitaTermos] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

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
        if (!formData.nome || !formData.sobrenome || !formData.email || !formData.senha) {
            setError('Preencha todos os campos obrigatórios.');
            setLoading(false);
            return;
        }

        if (!aceitaTermos) {
            setError('Você deve aceitar os termos e condições.');
            setLoading(false);
            return;
        }

        if (formData.senha !== formData.confirmarSenha) {
            setError('As senhas não coincidem.');
            setLoading(false);
            return;
        }

        if (formData.senha.length < 6) {
            setError('A senha deve ter pelo menos 6 caracteres.');
            setLoading(false);
            return;
        }

        try {
            // Simulação de cadastro
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            setSuccess('Cadastro realizado com sucesso!');
            
            // Redireciona para login após 1.5 segundos
            setTimeout(() => {
                navigate('/');
            }, 1500);
            
        } catch (err) {
            setError('Erro ao realizar cadastro. Tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    const handleBackToLogin = () => {
        navigate('/');
    };

    return (
        <AppContainer>
            <CadastroCard>
                <BackButton onClick={handleBackToLogin}>
                    ← Voltar para Login
                </BackButton>

                <Title>Criar Conta</Title>
                <Subtitle>Preencha seus dados para se cadastrar</Subtitle>
                
                {error && <ErrorMessage>{error}</ErrorMessage>}
                {success && <SuccessMessage>{success}</SuccessMessage>}
                
                <Form onSubmit={handleSubmit}>
                    <Row>
                        <InputGroup style={{flex: 1}}>
                            <Label htmlFor="nome">Nome *</Label>
                            <Input
                                type="text"
                                id="nome"
                                name="nome"
                                placeholder="Seu nome"
                                value={formData.nome}
                                onChange={handleInputChange}
                                required
                            />
                        </InputGroup>

                        <InputGroup style={{flex: 1}}>
                            <Label htmlFor="sobrenome">Sobrenome *</Label>
                            <Input
                                type="text"
                                id="sobrenome"
                                name="sobrenome"
                                placeholder="Seu sobrenome"
                                value={formData.sobrenome}
                                onChange={handleInputChange}
                                required
                            />
                        </InputGroup>
                    </Row>

                    <InputGroup>
                        <Label htmlFor="email">E-mail *</Label>
                        <Input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="seu@email.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                        />
                    </InputGroup>

                    <InputGroup>
                        <Label htmlFor="telefone">Telefone</Label>
                        <Input
                            type="tel"
                            id="telefone"
                            name="telefone"
                            placeholder="(11) 99999-9999"
                            value={formData.telefone}
                            onChange={handleInputChange}
                        />
                    </InputGroup>

                    <InputGroup>
                        <Label htmlFor="senha">Senha *</Label>
                        <Input
                            type="password"
                            id="senha"
                            name="senha"
                            placeholder="Mínimo 6 caracteres"
                            value={formData.senha}
                            onChange={handleInputChange}
                            required
                        />
                        <PasswordRequirements>
                            <strong>Requisitos:</strong>
                            <ul>
                                <li>Mínimo 6 caracteres</li>
                                <li>Letras e números</li>
                            </ul>
                        </PasswordRequirements>
                    </InputGroup>

                    <InputGroup>
                        <Label htmlFor="confirmarSenha">Confirmar Senha *</Label>
                        <Input
                            type="password"
                            id="confirmarSenha"
                            name="confirmarSenha"
                            placeholder="Digite a senha novamente"
                            value={formData.confirmarSenha}
                            onChange={handleInputChange}
                            required
                        />
                    </InputGroup>

                    <CheckboxGroup>
                        <Checkbox
                            type="checkbox"
                            id="termos"
                            checked={aceitaTermos}
                            onChange={(e) => setAceitaTermos(e.target.checked)}
                        />
                        <CheckboxLabel htmlFor="termos">
                            Eu concordo com os <a href="#termos">Termos</a> e <a href="#politica">Política</a> *
                        </CheckboxLabel>
                    </CheckboxGroup>

                    <Button type="submit" disabled={loading}>
                        {loading ? 'Cadastrando...' : 'Criar Conta'}
                    </Button>
                </Form>

                <LoginLink>
                    <LoginText>
                        Já tem uma conta?
                    </LoginText>
                    <LoginButton onClick={handleBackToLogin}>
                        Fazer Login
                    </LoginButton>
                </LoginLink>
            </CadastroCard>
        </AppContainer>
    );
}

export default Cadastro;
