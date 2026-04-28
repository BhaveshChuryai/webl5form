import React from 'react';
import FormComponent from './FormComponent';
import './App.css';

function App() {
  return (
    <div className="app">
      {/* Ambient background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <header className="app-header">
        <div className="badge">Experiment 5</div>
        <h1 className="app-title">React Form<br /><span>Component</span></h1>
        <p className="app-subtitle">Controlled Components · State Management · Validation</p>
      </header>

      <main className="app-main">
        <FormComponent />
      </main>

      <footer className="app-footer">
        <p>Built with <span className="accent">React 18</span> · useState · Controlled Components</p>
      </footer>
    </div>
  );
}

export default App;
