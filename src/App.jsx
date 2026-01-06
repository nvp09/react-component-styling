import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <main className="page">
      <section className="panel">
        <header className="panel__header">
          <h2>Buttons</h2>
        </header>
        {/* Render ตัว Button 2 แบบ */}
        <div className="table">
          <div className="table__row">
            <span className="table__label">Primary</span>
            <Button variant="primary">Large</Button>
          </div>
          <div className="table__row">
            <span className="table__label">Secondary</span>
            <Button variant="secondary">Large</Button>
          </div>
          <div className="table__row">
            <span className="table__label">Error</span>
            <Button variant="error">Large</Button>
          </div>
          <div className="table__row">
            <span className="table__label">Success</span>
            <Button variant="success">Large</Button>
          </div>
        </div>
      </section>

      <section className="panel">
        <header className="panel__header">
          <h2>Alert Component</h2>
        </header>
        {/* Render ตัว Alert 4 แบบ */}
        <div className="stack">
          <Alert type="error" text="This is error alert box" />
          <Alert type="warning" text="This is warning alert box" />
          <Alert type="info" text="This is info alert box" />
          <Alert type="success" text="This is success alert box" />
        </div>
      </section>
    </main>
  );
}

export default App; 
