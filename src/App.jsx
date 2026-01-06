import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
        <Button type="primary" />
        <Button type="secondary" />
      </div>
      <hr />
      <div className="alert-components-section">
        {/* Render ตัว Alert 4 แบบ */}
        <Alert iconLocation='src\assets\frown.png' color='#F9C8C8' text='error' iconColor='#E53935'/>
        <Alert iconLocation='src\assets\alert-triangle.png' color='#F9D9C8' text='warning' iconColor='#F57C00'/>
        <Alert iconLocation='src\assets\alert-circle.png' color='#F9EBC8' text='info' iconColor='#FB8C00'/>
        <Alert iconLocation='src\assets\check-circle.png' color='#E0FADF' text='success' iconColor='#2E7D32'/>
      </div>
    </div>
  );
}

export default App;
