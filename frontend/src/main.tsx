import React from 'react';
import ReactDOM from 'react-dom/client';
import RouterApp from './Router';
import './index.css'; // importante para cargar Tailwind

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterApp />
  </React.StrictMode>,
);