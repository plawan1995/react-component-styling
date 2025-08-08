import styled from '@emotion/styled';

const AlertContainer = styled.div`
  border-radius: 10px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  column-gap: 12px;
  background: ${props => props.colorBg};
  width: 100%;
  max-width: 650px;
  font-size: 16px;
  font-weight: 500;
  color: #444444;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
`;

const AlertIcon = styled.img`
  width: 20px;
  height: 20px;
`;

export function Alert({ iconFront, label, colorBg }) {
    return (
        <AlertContainer colorBg={colorBg}>
            <AlertIcon src={iconFront} alt="" />
            {label}
        </AlertContainer>
    );
}
