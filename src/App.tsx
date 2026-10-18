import React from 'react';

export const APP_CONTAINER_TAG = 'main';

export function App(): React.JSX.Element {
  return React.createElement(
    APP_CONTAINER_TAG,
    { className: 'container' },
    React.createElement('h1', null, 'Agent Observability Inspector'),
    React.createElement('p', null, 'Pure Antigravity Edition'),
  );
}

export default App;
