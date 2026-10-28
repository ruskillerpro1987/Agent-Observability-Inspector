import React from 'react';
import { SessionPane } from './components/session/SessionPane';
import { SessionSidebar } from './components/sidebar/SessionSidebar';
import './App.css';

export function App(): React.JSX.Element {
  return (
    <main className="container">
      <h1>Agent Observability Inspector</h1>
      <p>Pure Antigravity Edition</p>
      <div className="layout">
        <SessionSidebar />
        <SessionPane />
      </div>
    </main>
  );
}

export default App;
