import "./App.css";
/** @jsxImportSource @emotion/react */
import { Button } from "./components/Button";
import { css } from "@emotion/react";
import { Alert } from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section"
      css ={css`
      display: flex;
      flex-direction: column;
      gap: 30px;
      `}>
        {/* Render ตัว Button 2 แบบ */}
        <Button 
        color = "#074EE8"
        text = "Primary"/>
        <Button 
        color = "#07A4E8 "
        text = "Secondary"/>
        <Button 
        color = "#DE5753 "
        text = "Error"/>
        <Button 
        color = "#26B795"
        text = "Success"/>
      </div>
      <hr />
      <div className="alert-components-section"
      css ={css`
        display: flex;
        flex-direction: column;
        gap: 30px;
        `}>
        {/* Render ตัว Alert 4 แบบ */}
        <Alert 
        text = "This is error alert box"
        color = "#F9C8C8"
        image = "/image/1.frown.svg"
        />
        <Alert 
        text = "This is error alert box"
        color = "#F9D8C8"
        image = "/image/2.alert-triangle.svg"
        />
        <Alert 
        text = "This is error alert box"
        color = "#F9EBC8"
        image = "/image/3.alert-circle.svg"
        />
        <Alert 
        text = "This is error alert box"
        color = "#CDF7CD"
        image = "/image/4.check-circle.svg"
        />
      </div>
    </div>
  );
}

export default App;
