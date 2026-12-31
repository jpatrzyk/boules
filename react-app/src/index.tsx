import React from 'react';
import { createRoot } from 'react-dom/client';

import './locale/init';
import * as serviceWorker from './serviceWorker';
import App from './App';
import './index.scss';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

createRoot(rootElement).render(<App />);

serviceWorker.register();
