
import LoginPage from '../componentes/Login';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const AppContainer = styled.div `
    width: 100vw;
    height: 100vh;
    background-image: linear-gradient(90deg,#002F52 35%,#326589);


`


function Home() {

  const navigate = useNavigate();

  const handleRegisterClick = () => {
    // Navega para a página de cadastro
    // Você pode criar uma rota '/cadastro' depois
    navigate('/cadastro');
    
    // Por enquanto, vamos navegar para /produto como exemplo
    // navigate('/produto');
  };

  return (
    <AppContainer>
    <LoginPage  onRegisterClick={handleRegisterClick}/>
    </AppContainer>
  );
}

export default Home;
