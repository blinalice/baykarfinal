import React from 'react';
import '@fontsource/montserrat/cyrillic-400.css';
import '@fontsource/montserrat/latin-400.css';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { makeStore } from './app/store.js';
import { loadState, persistStore } from './app/persistence.js';
import App from './App.jsx';
import './styles.css';

const store = makeStore(loadState());
persistStore(store);

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}><App /></Provider>
  </React.StrictMode>,
);
