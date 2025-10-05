import styled from 'styled-components';
import logo from '../../imagens/hcs_icon.png'


const LogoContainer = styled.div`

  display: flex;
  font-size: 30px;

`
const LogoImage = styled.img`

  margin: 10px;


`
function Logo(){
    return(
         <LogoContainer>
            <LogoImage 
            src= {logo} alt='ícone do ERP'
            />

           
            <p><strong>C.</strong>web</p>
          </LogoContainer>
    )

    
};

export default Logo;