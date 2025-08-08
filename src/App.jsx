import "./App.css";
import { Alert } from "./components/Alert";
import { Button } from "./components/Button";

function App() {
  const color = {
    primary: "#074EE8",
    secondary: "#07A4E8",
    error: "#F9C8C8",
    warning: "#F9D9C8",
    info: "#F9EBC8",
    success: "#CEF7CD",
  };

  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <div>
          <Button label="Primary Button" colorBg={color.primary} />
        </div>
        <div>
          <Button label="Secondary Button" colorBg={color.secondary} />
        </div>
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert
          label={"This is error alert box"}
          colorBg={color.error}
          iconFront={"/icons/frown.svg"}
        />
        <Alert
          label={"This is warning alert box"}
          colorBg={color.warning}
          iconFront={"/icons/alert-triangle.svg"}
        />
        <Alert
          label={"This is info alert box"}
          colorBg={color.info}
          iconFront={"/icons/alert-circle.svg"}
        />
        <Alert
          label={"This is success alert box"}
          colorBg={color.success}
          iconFront={"/icons/check-circle.svg"}
        />
      </div>
    </div>
  );
}

export default App;
