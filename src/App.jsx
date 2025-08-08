import "./App.css";
import styled from '@emotion/styled';
import { Alert } from "./components/Alert";
import { Button } from "./components/Button";

const SectionContainer = styled.div`
  padding: 20px;
`;

const SectionTitle = styled.h2`
  color: #3b82f6;
  margin-bottom: 10px;
  font-weight: bold;
`;

const SectionDivider = styled.hr`
  border: 1px solid #e5e7eb;
  margin-bottom: 20px;
`;

const ButtonRow = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const ButtonLabel = styled.span`
  min-width: 80px;
  font-weight: 500;
`;

const ButtonContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const AlertContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

function App() {
  const buttonColors = {
    primary: "#3b82f6",
    secondary: "#06b6d4",
    error: "#ef4444",
    success: "#10b981",
  };

  const alertColors = {
    error: "#fef2f2",
    warning: "#fffbeb",
    info: "#eff6ff",
    success: "#f0fdf4",
  };

  // Render ตัว Button 4 แบบ
  const renderButtons = () => {
    const buttons = [];

    if (true) {
      buttons.push(
        <ButtonRow key="primary">
          <ButtonLabel>Primary</ButtonLabel>
          <Button label="Large" colorBg={buttonColors.primary} />
        </ButtonRow>
      );
    }

    if (true) {
      buttons.push(
        <ButtonRow key="secondary">
          <ButtonLabel>Secondary</ButtonLabel>
          <Button label="Large" colorBg={buttonColors.secondary} />
        </ButtonRow>
      );
    }

    // if (true) {
    //   buttons.push(
    //     <ButtonRow key="error">
    //       <ButtonLabel>Error</ButtonLabel>
    //       <Button label="Large" colorBg={buttonColors.error} />
    //     </ButtonRow>
    //   );
    // }

    // if (true) {
    //   buttons.push(
    //     <ButtonRow key="success">
    //       <ButtonLabel>Success</ButtonLabel>
    //       <Button label="Large" colorBg={buttonColors.success} />
    //     </ButtonRow>
    //   );
    // }

    return buttons;
  };

  return (
    <div className="App">
      <div className="button-components-section">
        <SectionContainer>
          <SectionTitle>Buttons</SectionTitle>
          <SectionDivider />

          <ButtonContainer>
            {renderButtons()}
          </ButtonContainer>
        </SectionContainer>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <SectionContainer>
          <SectionTitle>Alert Component</SectionTitle>
          <SectionDivider />

          <AlertContainer>
            <Alert
              label={"This is error alert box"}
              colorBg={alertColors.error}
              iconFront={"/icons/frown.svg"}
            />
            <Alert
              label={"This is warning alert box"}
              colorBg={alertColors.warning}
              iconFront={"/icons/alert-triangle.svg"}
            />
            <Alert
              label={"This is info alert box"}
              colorBg={alertColors.info}
              iconFront={"/icons/alert-circle.svg"}
            />
            <Alert
              label={"This is success alert box"}
              colorBg={alertColors.success}
              iconFront={"/icons/check-circle.svg"}
            />
          </AlertContainer>
        </SectionContainer>
      </div>
    </div>
  );
}

export default App;
